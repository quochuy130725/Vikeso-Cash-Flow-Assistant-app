/**
 * Mock User Feedback Data for VikeSo Landing Page
 * Prioritizes PRO subscribers (5 users) alongside authentic Mock users (7 users).
 * Total: 12 realistic reviews from Vietnamese small business owners.
 */

import { UserFeedback } from '../types';

export const INITIAL_FEEDBACKS: UserFeedback[] = [
  // Nhóm hội viên PRO (5 đánh giá)
  {
    id: 'fb-pro-001',
    authorName: 'Nguyễn Thị Hiền Mai',
    storeName: 'Cửa hàng tạp hóa Hiền Mai',
    businessType: 'Hộ kinh doanh bán lẻ',
    plan: 'pro',
    rating: 5,
    tag: 'Chụp hóa đơn',
    highlight: 'Hóa đơn viết tay chữ hơi ẩu chụp vẫn ra đúng tiền',
    content:
      'Sáng nào bên giao sỉ cũng đưa cả xấp giấy than mờ mờ, trước tôi toàn cộng bằng máy tính bỏ túi hay sót dòng. Giờ chụp cái một là app tự điền vào sổ, tối đỡ phải ngồi soi lại từng tờ.',
    date: '25/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-pro-002',
    authorName: 'Nguyễn Hoàng Bảo',
    storeName: 'Quán Cà Phê Gốc Phố',
    businessType: 'Dịch vụ ăn uống (F&B)',
    plan: 'pro',
    rating: 5,
    tag: 'Chống trùng bill POS',
    highlight: 'Không bị cộng đúp tiền quẹt thẻ với phiếu tổng kết ca',
    content:
      'Quán mình hay dính vụ nhân viên chụp bill lẻ ban ngày rồi tối lại chụp tờ tổng kết POS khiến doanh thu bị nhảy gấp đôi. Dùng VikeSo nó tự gộp phần POS lại, 10h tối nhắn tin qua Telegram báo lời lỗ rất gọn.',
    date: '24/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-pro-003',
    authorName: 'Lê Thị Tuyết Trinh',
    storeName: 'Tạp Hóa & Tiêu Dùng Tuyết Trinh',
    businessType: 'Hộ kinh doanh bán lẻ',
    plan: 'pro',
    rating: 5,
    tag: 'Nhập lùi ngày',
    highlight: 'Quên nhập bill hôm qua hôm nay chụp bù vẫn đúng ngày',
    content:
      'Mấy hôm cuối tuần đông khách tôi hay nhét hóa đơn vô ngăn kéo, thứ hai mới lôi ra chụp. Chọn lại đúng ngày trên phiếu là sổ tháng tự khớp, không bị dồn cục hết sang tiền hôm nay.',
    date: '22/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-pro-004',
    authorName: 'Trần Quốc Huy',
    storeName: 'Tiệm Kem Đá & Trà Trái Cây',
    businessType: 'Dịch vụ ăn uống (F&B)',
    plan: 'pro',
    rating: 4,
    tag: 'Quét không giới hạn',
    highlight: '99k/tháng quét thoải mái, hai ca nhân viên dùng chung tiện',
    content:
      'Quán mình nhập đá, sữa, trái cây liên tục nên gói Free 30 tờ không đủ, lên PRO quét thoải mái hơn hẳn. Có điều mấy tờ bill nhà cung cấp bị rách góc thỉnh thoảng mình vẫn phải sửa tay lại số tiền một xíu.',
    date: '20/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-pro-005',
    authorName: 'Bùi Thành Hải',
    storeName: 'Cơm Tấm Sài Gòn 39',
    businessType: 'Dịch vụ ăn uống (F&B)',
    plan: 'pro',
    rating: 5,
    tag: 'Dễ sử dụng',
    highlight: 'Mình hơn 50 tuổi bấm vài nút là quen, không rối mắt',
    content:
      'Trước cháu nhà mình cài cho mấy phần mềm bán hàng nhưng nhiều chữ quá tôi lười bấm. Bên này chỉ có chụp hình rồi bấm lưu giống gửi ảnh Zalo nên quen rất nhanh.',
    date: '18/11/2026',
    isVerified: true,
  },

  // Nhóm người dùng gói cơ bản (7 đánh giá)
  {
    id: 'fb-free-006',
    authorName: 'Mai Công Hùng',
    storeName: 'Phở Bò Gia Truyền Bát Đàn',
    businessType: 'Dịch vụ ăn uống (F&B)',
    plan: 'free',
    rating: 5,
    tag: 'Chụp hóa đơn',
    highlight: 'Đi chợ 4h sáng chụp luôn tại sạp đỡ mất phiếu',
    content:
      'Sáng sớm đi lấy thịt bò, rau thơm toàn phiếu ghi tay vội. Chụp ngay lúc trả tiền rồi bỏ đó, trưa về mở app ra đã có sẵn khoản chi.',
    date: '17/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-free-007',
    authorName: 'Hoàng Minh Nghĩa',
    storeName: 'Shop Thời Trang May May',
    businessType: 'Hộ kinh doanh thời trang',
    plan: 'free',
    rating: 4,
    tag: 'Phân loại Thu - Chi',
    highlight: 'Tách riêng tiền nhập hàng với tiền ship COD khá ổn',
    content:
      'Bản miễn phí 30 bill/tháng vừa đủ cho shop nhỏ tự gom chi phí nhập mẫu. Mong sau này app thêm mục xuất riêng mẫu file Excel theo từng tuần để gửi bạn kế toán đỡ mất công lọc lại.',
    date: '15/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-free-008',
    authorName: 'Tạ Phương Yến',
    storeName: 'Quán Cà Phê Muối Chú Long',
    businessType: 'Dịch vụ ăn uống (F&B)',
    plan: 'free',
    rating: 5,
    tag: 'Sổ thu chi',
    highlight: 'Không còn cảnh quyển sổ quầy pha chế bị dính nước',
    content:
      'Quầy pha chế hay ướt nước đá, hồi trước cuốn sổ thu chi nhàu nát suốt. Giờ chụp lưu thẳng trên điện thoại sạch sẽ hơn nhiều.',
    date: '14/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-free-009',
    authorName: 'Cao Mỹ Nga',
    storeName: 'Nhà Thuốc Tây An Khang',
    businessType: 'Dược phẩm & y tế tư nhân',
    plan: 'free',
    rating: 5,
    tag: 'Quản lý dòng tiền',
    highlight: 'Tách bạch được tiền mặt tại quầy và tiền chuyển khoản',
    content:
      'Khách bây giờ quét mã ngân hàng nhiều hơn trả tiền mặt. Nhờ tách rõ hai cột tiền mặt và chuyển khoản nên tối đối chiếu két sắt không bị lộn.',
    date: '12/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-free-010',
    authorName: 'Đặng Văn Long',
    storeName: 'Tiệm Nail & Eyelash Quỳnh Anh',
    businessType: 'Chăm sóc sắc đẹp & Spa',
    plan: 'free',
    rating: 5,
    tag: 'Dễ sử dụng',
    highlight: 'Ghi tiền mua sơn, đồ dùng tiệm hằng ngày gọn nhẹ',
    content:
      'Tiệm nhỏ hai vợ chồng tự làm nên không muốn mua máy tính tiền tốn kém. Dùng trên điện thoại thấy vừa túi tiền mà dễ xem lại chi phí cuối tháng.',
    date: '10/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-free-011',
    authorName: 'Bùi Văn Kiên',
    storeName: 'Bún Bò Huế O Phượng',
    businessType: 'Dịch vụ ăn uống (F&B)',
    plan: 'free',
    rating: 5,
    tag: 'Tiết kiệm thời gian',
    highlight: 'Dọn quán xong cộng sổ mất khoảng 5 phút là nghỉ sớm',
    content:
      'Bán cả ngày đứng bếp mệt rồi mà tối còn ngồi cộng sổ thì ngán lắm. Dùng quen thấy rút ngắn được khối thời gian buổi tối.',
    date: '08/11/2026',
    isVerified: true,
  },
  {
    id: 'fb-free-012',
    authorName: 'Võ Như Oanh',
    storeName: 'Bách Hóa Mini Xanh',
    businessType: 'Hộ kinh doanh bán lẻ',
    plan: 'free',
    rating: 5,
    tag: 'Gói miễn phí',
    highlight: 'Dùng thử bản miễn phí 30 bill thấy hợp mới tính nâng cấp',
    content:
      'Điểm thích nhất là đăng ký dùng miễn phí bình thường, không bắt gắn thẻ ngân hàng trước. Tiệm mới mở đang dùng tạm gói này khá ổn.',
    date: '05/11/2026',
    isVerified: true,
  },
];

const LOCAL_STORAGE_KEY = 'vikeso_user_feedbacks';

export function getStoredFeedbacks(): UserFeedback[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const custom: UserFeedback[] = JSON.parse(raw);
      if (Array.isArray(custom) && custom.length > 0) {
        return [...custom, ...INITIAL_FEEDBACKS];
      }
    }
  } catch {
    // Ignore localStorage parse errors
  }
  return INITIAL_FEEDBACKS;
}

export function saveNewFeedback(newFb: UserFeedback): UserFeedback[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    const existing: UserFeedback[] = raw ? JSON.parse(raw) : [];
    const updated = [newFb, ...existing];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return [...updated, ...INITIAL_FEEDBACKS];
  } catch {
    return [newFb, ...INITIAL_FEEDBACKS];
  }
}
