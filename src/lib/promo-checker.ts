import type { OrderItem, KMCheckResult } from "./types";

function startsWithAny(code: string, prefixes: string[]) {
  if (!code) return false;
  return prefixes.some((p) => code.startsWith(p));
}

export function checkPromotions(orders: OrderItem[]): KMCheckResult[] {
  // 1. Group by Ngay_Ct + So_Ct + Ma_Dt (Same order)
  const groups: Record<string, OrderItem[]> = {};
  for (const o of orders) {
    if (!o.So_Ct || !o.Ma_Dt) continue;
    // We only process item lines, ignore header lines if they don't have Ma_Vt
    if (!o.Ma_Vt) continue;
    const key = `${o.Ngay_Ct}_${o.So_Ct}_${o.Ma_Dt}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(o);
  }

  const results: KMCheckResult[] = [];

  for (const key of Object.keys(groups)) {
    const items = groups[key];
    const first = items[0];

    // Variables for limits
    let slLoXo = 0;
    let slNhom1 = 0;
    let slNhom2 = 0;
    let slDemChan = 0;
    let slGa5Mon = 0;
    let slRuotGoi = 0;
    let slDemRule7 = 0;
    
    // Variables for gifts
    let actVimatt = 0;
    let actVoGoiCI = 0;
    let actGaChunChan = 0;
    let actRuotGoi = 0;

    const errors: string[] = [];

    for (const item of items) {
      const code = item.Ma_Vt?.trim() || "";
      const isGift = (item.Gia || 0) <= 1000;
      const qty = item.So_Luong || 0;
      const desc = (item.DienGiai || "").toUpperCase();

      if (isGift) {
        // Quà: Vimatt
        if (code === "920206045065") actVimatt += qty;
        // Quà: Vỏ gối CI
        else if (code.startsWith("9625") && code.includes("045065") && desc.includes("CI")) {
          actVoGoiCI += qty;
        }
        // Quà: Ga chun chần (87)
        else if (code.startsWith("87") && code.includes("160200") && (desc.includes("TM") || desc.includes("TMD"))) {
          actGaChunChan += qty;
        }
        // Quà: Ruột gối các loại
        else if (code.startsWith("920206")) actRuotGoi += qty;
        
      } else {
        // Hàng bán (Giá > 1000)
        if (startsWithAny(code, ["80", "81"])) slLoXo += qty;
        else if (startsWithAny(code, [
          "6010", "6704", "6104", "6001", "6701", "6101", "6901", "7808", "7810", 
          "13105", "13101", "13001", "7800", "13104", "13004", "13035", "13135", "13024", "13124", 
          "6508", "6608", "7700", "7900"
        ])) {
          slNhom1 += qty;
        } 
        else if (startsWithAny(code, ["6008", "6706", "6106", "6003", "6703", "6103"])) {
          slNhom2 += qty;
        }
        
        // Đếm Đệm chần cho Combo
        if (startsWithAny(code, [
          "6506", "6606", "6503", "6603", "6504", "6604", "6501", "6601", "6801", 
          "13235", "13335", "13224", "13324", "6508", "6608", "7700", "7900"
        ])) {
          slDemChan += qty;
        }

        // Đếm Ga 5 món
        if (code.startsWith("91")) slGa5Mon += qty;

        // Đếm Rule 7 (Mua >= 10 đệm tặng Vimatt tương đương)
        if (startsWithAny(code, [
          "6506", "6606", "6503", "6603", "6504", "6604", "6501", "6601", "6801", 
          "13235", "13335", "13224", "13324"
        ])) {
          slDemRule7 += qty;
        }

        // Đếm ruột gối bán
        if (code.startsWith("920206")) slRuotGoi += qty;

        // Kiểm tra lỗi tính tiền quà tặng (Quà tặng bị xuất với giá > 1000)
        if (code === "920206045065" || (code.startsWith("9625") && code.includes("045065") && desc.includes("CI"))) {
          errors.push(`Phát hiện món quà tặng (${code}) bị tính tiền (Giá > 1000)!`);
        }
      }
    }

    let expectedVimatt = (slLoXo * 2) + slNhom1 + Math.floor(slNhom2 / 2);
    let maxCombos = Math.min(slDemChan, slGa5Mon);
    
    // Áp dụng Rule 7
    if (slDemRule7 >= 10) {
      expectedVimatt += slDemRule7;
    }

    // Mỗi 1 ga chun chần tốn 3 combo, mỗi cặp vỏ gối CI tốn 1 combo
    let usedCombos = (actGaChunChan * 3) + Math.floor(actVoGoiCI / 2);
    let remainingCombos = maxCombos - usedCombos;

    if (remainingCombos > 0) {
       // Combo dư có thể quy đổi ra Vimatt (1 combo = 2 Vimatt)
       expectedVimatt += remainingCombos * 2;
    } else if (remainingCombos < 0) {
       errors.push(`Vượt Quota Combo! Tối đa: ${maxCombos}, Đã dùng: ${usedCombos} (Quy đổi)`);
    }

    // Rule 6: Mua ruột gối >= 200 tặng 10%
    if (slRuotGoi >= 200) {
       let quotaRuotGoi = Math.floor(slRuotGoi / 10);
       if (actRuotGoi > quotaRuotGoi) {
          errors.push(`Vượt Quota Ruột Gối! Tối đa: ${quotaRuotGoi}, Thực tế: ${actRuotGoi}`);
       }
    }

    if (actVimatt > expectedVimatt) {
       errors.push(`Dư quà Vimatt! Cho phép tối đa: ${expectedVimatt}, Thực tế: ${actVimatt}`);
    }

    // Nếu có lỗi, hoặc là một đơn có áp dụng khuyến mại (để báo cáo hợp lệ)
    const totalGifts = actVimatt + actVoGoiCI + actGaChunChan + actRuotGoi;
    if (errors.length > 0 || totalGifts > 0) {
       results.push({
         hoaDon: first.So_Ct,
         maKH: first.Ma_Dt,
         tenKH: first.Ten_Dt,
         status: errors.length > 0 ? 'ERROR' : 'OK',
         details: errors,
         expectedVimatt,
         actualVimatt: actVimatt
       });
    }
  }

  return results;
}
