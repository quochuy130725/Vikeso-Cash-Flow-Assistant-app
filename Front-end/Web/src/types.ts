export type PortalType = 'owner' | 'admin' | 'staff';

// =============================================================================
// PHÂN QUYỀN VAI TRÒ NGƯỜI DÙNG TRONG HỆ THỐNG
// - OWNER: Chủ hộ kinh doanh cá thể, quản lý sổ quỹ thu chi, nhân viên, cửa hàng
// - ADMIN: Quản trị viên cấp cao, quản lý hệ thống, phê duyệt chi nhánh 2+
// - STAFF: Nhân viên thu ngân/phụ bán, chỉ được quét biên lai và nhập hóa đơn
// =============================================================================
export type UserRole = 'OWNER' | 'ADMIN' | 'STAFF';
export type RegisterRole = 'OWNER' | 'ADMIN';

export type OwnerTab =
  | 'so-thu-chi-dong-tien'
  | 'bao-cao-xuat-du-lieu'
  | 'quan-ly-danh-muc'
  | 'quan-ly-nhan-vien'
  | 'bao-cao-tu-dong-telegram'
  | 'cai-dat-cua-hang';

export type AdminTab =
  | 'tong-quan-van-hanh'
  | 'bao-cao-tai-chinh-doanh-thu'
  | 'duyet-cua-hang-moi'
  | 'cau-hinh-telegram-bot'
  | 'cai-dat-he-thong';

export interface Transaction {
  id: string;
  time: string;
  dateLabel: string;
  rawDate?: string;
  accountingDate?: string;
  isAfter22h?: boolean;
  title: string;
  category: string;
  parentCategory?: string;
  subCategory?: string;
  details: string;
  amount: number;
  type: 'in' | 'out' | 'merged';
  method: string;
  paymentMethod?: 'CASH' | 'TRANSFER' | 'POS' | 'TIEN_MAT' | 'CHUYEN_KHOAN' | 'THE_POS';
  paymentMethodLabel?: string;
  methodIcon: string;
  methodColor?: string;
  status: 'reconciled' | 'merged' | 'pending';
  statusText: string;
  subBillCount?: number;
  isStrikethrough?: boolean;
  refCode?: string;
  createdBy?: string;
  createdByName?: string;
  createdByRole?: 'OWNER' | 'STAFF' | string;
  shopId?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role?: 'STAFF' | 'OWNER';
  shopId?: string;
  shopName?: string;
  status?: 'ACTIVE' | 'LOCKED';
  isActive: boolean;
  todayScans?: number;
  receiptCountToday?: number;
  lastLogin?: string;
  createdAt: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  type: 'THU' | 'CHI';
  transactionType?: 'THU' | 'CHI';
  parentId: string | null;
  parentName?: string;
  icon?: string;
  color?: string;
  isDefault?: boolean;
  isSystemDefault?: boolean;
}

export interface ShopBranch {
  id: string;
  _id?: string;
  ownerId?: string;
  ownerName?: string;
  ownerEmail?: string;
  shopName: string;
  businessType: string;
  taxCode?: string;
  legalOwnerName?: string;
  ownerCccd?: string;
  address: string;
  registeredAddress?: string;
  invoiceAddress?: string;
  phone?: string;
  isPrimary?: boolean;
  documentUrls?: string[];
  verificationDocs?: string[];
  licenseImageUrls?: string[];
  cccdFrontUrl?: string;
  cccdBackUrl?: string;
  status: 'ACTIVE' | 'PENDING_APPROVAL' | 'REJECTED';
  approvalStatus?: 'APPROVED' | 'PENDING' | 'REJECTED';
  rejectionReason?: string;
  submittedAt?: string;
  createdAt?: string;
}

export type ShopApprovalStatus = 'APPROVED' | 'PENDING' | 'REJECTED';

export interface Shop {
  _id: string;
  id?: string;
  ownerId: string;
  shopName: string;
  businessType: string;
  taxCode?: string;
  legalOwnerName?: string;
  ownerCccd?: string;
  address: string;
  registeredAddress?: string;
  invoiceAddress?: string;
  phone: string;
  isPrimary: boolean;
  approvalStatus: ShopApprovalStatus;
  rejectionReason?: string;
  licenseImageUrls?: string[];
  cccdFrontUrl?: string;
  cccdBackUrl?: string;
  verificationDocs?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface BusinessHousehold {
  id: string;
  ownerName: string;
  phone: string;
  storeName: string;
  businessType: string;
  joinDate: string;
  plan: 'pro' | 'free';
  telegramStatus: 'active' | 'waiting' | 'error';
  proExpiresAt?: string;
  proExpiresAtRaw?: string;
  role?: 'ADMIN' | 'OWNER' | 'STAFF';
  totalScans?: number;
  monthScans?: number;
  activeDays30d?: number;
  lastActiveDaysAgo?: number;
  lastActiveLabel?: string;
  retentionTier?: 'high' | 'steady' | 'occasional' | 'dormant';
}

export interface DailyUsageStat {
  date: string;
  fullDate: string;
  weekdayLabel: string;
  scanCount: number;
  retainedUsers: number;
  aiSuccessRate: number;
}

export interface AdminUsageSummary {
  totalMonthScans: number;
  totalCumulativeScans: number;
  todayScans: number;
  avgScansPerActiveHousehold: number;
  aiSuccessRate: number;
  dauCount: number;
  wauCount: number;
  mauCount: number;
  totalOwners: number;
  d7RetentionRate: number;
  d30RetentionRate: number;
  tiers: {
    high: number;
    steady: number;
    occasional: number;
    dormant: number;
  };
  daily14d: DailyUsageStat[];
}

export interface SubscriptionPayment {
  id?: string;
  userId?: string;
  userEmail?: string;
  invoiceId: string;
  storeName: string;
  storeLocation: string;
  avatarInitials: string;
  avatarColor: string;
  planDescription: string;
  amount: number;
  paymentMethod: string;
  timestamp: string;
  status: 'success' | 'pending';
  rawStatus?: 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED';
}

export interface UserFeedback {
  id: string;
  authorName: string;
  storeName: string;
  businessType: string;
  plan: 'pro' | 'free';
  rating: number; // 1 to 5
  tag: string;
  highlight: string;
  content: string;
  date: string;
  isVerified?: boolean;
}
