export interface OrderItem {
  Ngay_Ct: string;
  So_Ct: string;
  DienGiai: string;
  Ma_Vt: string;
  Ma_Kho: string;
  So_Luong: number;
  Gia: number;
  Tien_Nt2: number;
  Tien: number;
  Ma_Dt: string;
  Ten_Dt: string;
  Ma_Vm: string;
  He_So8: number;
  UserName: string;
  Ma_Nh_Dt: string;
  Ma_Ct: string;
}

export interface KMCheckResult {
  hoaDon: string;
  maKH: string;
  tenKH: string;
  status: 'OK' | 'ERROR';
  details: string[];
  expectedVimatt: number;
  actualVimatt: number;
}
