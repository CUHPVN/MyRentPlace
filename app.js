// --- DARK MODE LOGIC (Sync body.dark-mode & [data-theme="dark"]) ---
function applyThemeState(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const btn = document.getElementById('dark-mode-btn');
    if (btn) {
        btn.innerHTML = isDark
            ? '<i class="fa-solid fa-sun" style="color:#fbbf24;"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    }
}

const initialTheme = localStorage.getItem('theme');
if (initialTheme === 'dark') {
    applyThemeState(true);
}

function toggleDarkMode() {
    const nextIsDark = !document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
    applyThemeState(nextIsDark);
}

// --- DỮ LIỆU GIẢ LẬP (MOCK DATA) ---
function sortVerifiedFirst(rooms) {
    const verifiedParties = ["Hội Sinh viên Hà Nội", "Đoàn Thanh niên", "Công an Phường"];
    return rooms.sort((a, b) => {
        const aVer = verifiedParties.includes(a.verifiedBy) ? 1 : 0;
        const bVer = verifiedParties.includes(b.verifiedBy) ? 1 : 0;
        return bVer - aVer;
    });
}

const mockRooms = [
    {
        id: 1, price: "1,800,000đ", title: "Phòng trọ tiện nghi tại Triều Khúc",
        distance: "1.5km từ PTIT", img: "./assets/rooms/room1.jpg",
        rating: 4.1, address: "Triều Khúc, Thanh Xuân",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "02/09/2026",
        lat: 20.9825, lng: 105.796,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 2, price: "2,200,000đ", title: "Phòng trọ tiện nghi tại Mỗ Lao",
        distance: "1.2km từ PTIT", img: "./assets/rooms/room2.jpg",
        rating: 4.2, address: "Mỗ Lao, Hà Đông",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "03/09/2026",
        lat: 20.982, lng: 105.782,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 3, price: "1,500,000đ", title: "Phòng trọ tiện nghi tại Yên Xá",
        distance: "1.8km từ PTIT", img: "./assets/rooms/room3.jpg",
        rating: 4.3, address: "Yên Xá, Tân Triều",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "04/09/2026",
        lat: 20.971, lng: 105.787,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 4, price: "2,500,000đ", title: "Phòng trọ tiện nghi tại Văn Quán",
        distance: "1km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2023/01/27/z4064025757084-0d37877ed5b25c44a86f2a31961b5db1_1674785595.jpg",
        rating: 4.4, address: "Văn Quán, Hà Đông",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "05/09/2026",
        lat: 20.978, lng: 105.788,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 5, price: "3,500,000đ", title: "Phòng trọ tiện nghi tại Xa La",
        distance: "2km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2025/09/11/z2417097471739-94417cf2c4411d1813a5a252db7ecf63_1757552647.jpg",
        rating: 4.5, address: "Xa La, Hà Đông",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "06/09/2026",
        lat: 20.966, lng: 105.785,
        verifiedBy: "Công an Phường"
    },
    {
        id: 6, price: "3,000,000đ", title: "Phòng trọ tiện nghi tại Phùng Khoang",
        distance: "2.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/05/08/img-1686376285438-1686376338007-1686376461-1752667937_1778203612.jpg",
        rating: 4.6, address: "Phùng Khoang, Nam Từ Liêm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "07/09/2026",
        lat: 20.989, lng: 105.792,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 7, price: "2,800,000đ", title: "Phòng trọ tiện nghi tại Thượng Đình",
        distance: "3.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/01/20/a8078bfe0b45841bdd54_1768895116.jpg",
        rating: 4.7, address: "Thượng Đình, Thanh Xuân",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "08/09/2026",
        lat: 20.998, lng: 105.811,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 8, price: "2,500,000đ", title: "Phòng trọ tiện nghi tại Khương Trung",
        distance: "4km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2024/01/11/img-3721_1704961254.jpg",
        rating: 4.8, address: "Khương Trung, Thanh Xuân",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "09/09/2026",
        lat: 20.999, lng: 105.817,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 9, price: "2,000,000đ", title: "Phòng trọ tiện nghi tại Thanh Xuân Bắc",
        distance: "3km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2022/04/11/745415c1-4959-42b8-9351-1a366d4b4fa5_1649660883.jpg",
        rating: 4.9, address: "Thanh Xuân Bắc, Thanh Xuân",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "10/09/2026",
        lat: 20.992, lng: 105.8,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 10, price: "2,800,000đ", title: "Phòng trọ tiện nghi tại Chùa Láng",
        distance: "6km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/12/img-5884_1789232253.jpg",
        rating: 4.0, address: "Chùa Láng, Đống Đa",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "11/09/2026",
        lat: 21.022, lng: 105.802,
        verifiedBy: "Công an Phường"
    },
    {
        id: 11, price: "3,200,000đ", title: "Phòng trọ tiện nghi tại Thái Hà",
        distance: "5.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-7388_1788369585.jpg",
        rating: 4.1, address: "Thái Hà, Đống Đa",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "12/09/2026",
        lat: 21.011, lng: 105.82,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 12, price: "4,000,000đ", title: "Phòng trọ tiện nghi tại Xã Đàn",
        distance: "6.2km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/01/20/3199528758321042634-1_1768895115.jpg",
        rating: 4.2, address: "Xã Đàn, Đống Đa",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "13/09/2026",
        lat: 21.016, lng: 105.833,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 13, price: "3,500,000đ", title: "Phòng trọ tiện nghi tại Cát Linh",
        distance: "7km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/05/16/phong-nho-2_1778909334.jpg",
        rating: 4.3, address: "Cát Linh, Đống Đa",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "14/09/2026",
        lat: 21.028, lng: 105.829,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 14, price: "3,200,000đ", title: "Phòng trọ tiện nghi tại Dịch Vọng Hậu",
        distance: "7.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2022/07/03/f6480ee4-11fc-453b-882b-25f03a2bd77e_1656803279.jpg",
        rating: 4.4, address: "Dịch Vọng Hậu, Cầu Giấy",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "15/09/2026",
        lat: 21.037, lng: 105.79,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 15, price: "2,600,000đ", title: "Phòng trọ tiện nghi tại Nghĩa Tân",
        distance: "8.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-7894_1788369623.jpg",
        rating: 4.5, address: "Nghĩa Tân, Cầu Giấy",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "16/09/2026",
        lat: 21.043, lng: 105.795,
        verifiedBy: "Công an Phường"
    },
    {
        id: 16, price: "3,800,000đ", title: "Phòng trọ tiện nghi tại Yên Hòa",
        distance: "6.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-6803_1788369345.png",
        rating: 4.6, address: "Yên Hòa, Cầu Giấy",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "17/09/2026",
        lat: 21.019, lng: 105.796,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 17, price: "2,900,000đ", title: "Phòng trọ tiện nghi tại Quan Hoa",
        distance: "7.2km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-3565_1788369389.jpg",
        rating: 4.7, address: "Quan Hoa, Cầu Giấy",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "18/09/2026",
        lat: 21.033, lng: 105.8,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 18, price: "2,000,000đ", title: "Phòng trọ tiện nghi tại Tạ Quang Bửu",
        distance: "8km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2024/07/26/z5663647114739-bfcd830558f41c99effc8241092fd28b_1721959648.jpg",
        rating: 4.8, address: "Tạ Quang Bửu, Hai Bà Trưng",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "19/09/2026",
        lat: 21.004, lng: 105.845,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 19, price: "3,500,000đ", title: "Phòng trọ tiện nghi tại Minh Khai",
        distance: "9km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2023/07/24/a7317c29e87d3b23626c_1690185101.jpg",
        rating: 4.9, address: "Minh Khai, Hai Bà Trưng",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "20/09/2026",
        lat: 20.998, lng: 105.855,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 20, price: "4,200,000đ", title: "Phòng trọ tiện nghi tại Lò Đúc",
        distance: "9.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2025/05/26/z6619476817604-c7ab73cf36cc2d6d612f70b40b4b2427_1748251357.jpg",
        rating: 4.0, address: "Lò Đúc, Hai Bà Trưng",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "21/09/2026",
        lat: 21.015, lng: 105.855,
        verifiedBy: "Công an Phường"
    },
    {
        id: 21, price: "5,500,000đ", title: "Phòng trọ tiện nghi tại Phố Cổ",
        distance: "10km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2021/05/21/hinhthuephong_1621589084.jpg",
        rating: 4.1, address: "Phố Cổ, Hoàn Kiếm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "22/09/2026",
        lat: 21.031, lng: 105.851,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 22, price: "4,800,000đ", title: "Phòng trọ tiện nghi tại Tràng Thi",
        distance: "9.8km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2018/12/16/a299bbf1-300a-4d4b-94ab-a755cc5cf1cc_1544978447.jpg",
        rating: 4.2, address: "Tràng Thi, Hoàn Kiếm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "23/09/2026",
        lat: 21.026, lng: 105.849,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 23, price: "4,500,000đ", title: "Phòng trọ tiện nghi tại Xuân La",
        distance: "9km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/01/img-6800_1788232472.png",
        rating: 4.3, address: "Xuân La, Tây Hồ",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "24/09/2026",
        lat: 21.056, lng: 105.806,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 24, price: "6,000,000đ", title: "Phòng trọ tiện nghi tại Quảng An",
        distance: "11km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/08/24/1000001357_1787549774.jpg",
        rating: 4.4, address: "Quảng An, Tây Hồ",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "25/09/2026",
        lat: 21.066, lng: 105.822,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 25, price: "3,000,000đ", title: "Phòng trọ tiện nghi tại Đội Cấn",
        distance: "8.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2023/04/01/img-20191031-144547_1680365561.jpg",
        rating: 4.5, address: "Đội Cấn, Ba Đình",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "26/09/2026",
        lat: 21.035, lng: 105.817,
        verifiedBy: "Công an Phường"
    },
    {
        id: 26, price: "3,600,000đ", title: "Phòng trọ tiện nghi tại Kim Mã",
        distance: "8.8km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2025/09/11/nha-xe_1757552645.jpg",
        rating: 4.6, address: "Kim Mã, Ba Đình",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "27/09/2026",
        lat: 21.03, lng: 105.82,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 27, price: "1,700,000đ", title: "Phòng trọ tiện nghi tại Giải Phóng",
        distance: "7km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-6803_1788369433.png",
        rating: 4.7, address: "Giải Phóng, Hoàng Mai",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "28/09/2026",
        lat: 20.985, lng: 105.841,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 28, price: "2,100,000đ", title: "Phòng trọ tiện nghi tại Lĩnh Nam",
        distance: "8.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-3414_1788369296.jpg",
        rating: 4.8, address: "Lĩnh Nam, Hoàng Mai",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "01/09/2026",
        lat: 20.976, lng: 105.867,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 29, price: "2,400,000đ", title: "Phòng trọ tiện nghi tại Ngọc Lâm",
        distance: "12km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2022/07/03/1af022b3-1701-4eae-9135-0c56a334a015_1656803279.jpg",
        rating: 4.9, address: "Ngọc Lâm, Long Biên",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "02/09/2026",
        lat: 21.046, lng: 105.875,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 30, price: "3,500,000đ", title: "Phòng trọ tiện nghi tại Aeon Mall",
        distance: "13km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2022/07/03/1b8acfac-f2ef-40c1-962a-d3343d29aca6_1656803278.jpg",
        rating: 4.0, address: "Aeon Mall, Long Biên",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "03/09/2026",
        lat: 21.027, lng: 105.897,
        verifiedBy: "Công an Phường"
    },
    {
        id: 31, price: "3,200,000đ", title: "Phòng trọ tiện nghi tại Tây Mỗ",
        distance: "8.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/01/20/3199528758321042634_1768895116.jpg",
        rating: 4.1, address: "Tây Mỗ, Nam Từ Liêm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "04/09/2026",
        lat: 21.003, lng: 105.748,
        verifiedBy: "Đoàn Thanh niên"
    },
    {
        id: 32, price: "2,800,000đ", title: "Phòng trọ tiện nghi tại Mỹ Đình",
        distance: "9.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/01/img-6803_1788232468.png",
        rating: 4.2, address: "Mỹ Đình, Nam Từ Liêm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "05/09/2026",
        lat: 21.031, lng: 105.768,
        verifiedBy: "Hội Sinh viên Hà Nội"
    },
    {
        id: 33, price: "1,800,000đ", title: "Phòng trọ tiện nghi tại Phú Đô",
        distance: "6.5km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/12/img-8979_1789221728.jpg",
        rating: 4.3, address: "Phú Đô, Nam Từ Liêm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "06/09/2026",
        lat: 21.011, lng: 105.768,
        verifiedBy: "Ban Quản lý khu phố"
    },
    {
        id: 34, price: "2,500,000đ", title: "Phòng trọ tiện nghi tại Đa Tốn",
        distance: "15km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2026/09/03/img-3436_1788369388.jpg",
        rating: 4.4, address: "Đa Tốn, Gia Lâm",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "07/09/2026",
        lat: 20.999, lng: 105.932,
        verifiedBy: "Cộng đồng My Rentplace"
    },
    {
        id: 35, price: "1,500,000đ", title: "Phòng trọ tiện nghi tại Đông Anh",
        distance: "18km từ PTIT", img: "https://pt123.cdn.static123.com/images/thumbs/450x300/fit/2025/02/12/z5042073625157-7573a3bf74bcf86bbae7156a4c3b1e0a_1739335003.jpg",
        rating: 4.5, address: "Đông Anh, Hà Nội",
        elec: "3,500đ", water: "100k", internet: "Miễn phí", verifiedDate: "08/09/2026",
        lat: 21.14, lng: 105.845,
        verifiedBy: "Công an Phường"
    }
];

const mockScams = [
    {
        phone: "0987.654.111",
        stk: "19035829104811 (Techcombank)",
        fb: "fb.com/phongtro.giare.hadong.99",
        info: "Bắt chuyển khoản cọc trước khi xem nhà. Bị report bởi 15 sinh viên.",
        type: "LỪA CỌC"
    },
    {
        phone: "0912.345.222",
        stk: "0011004291822 (Vietcombank)",
        fb: "fb.com/moigioi.thanhxuan.hot",
        info: "Tự xưng chủ nhà nhưng là cò mồi thu phí dẫn đường cắt cổ.",
        type: "CÒ MỒI DỎM"
    },
    {
        phone: "0345.678.333",
        stk: "998877661233 (MB Bank)",
        fb: "fb.com/chutro.trieukhuc.re",
        info: "Đăng ảnh ảo, nhà thực tế lụp xụp, đòi cọc 3 tháng.",
        type: "TREO ĐẦU DÊ"
    },
    {
        phone: "0977.111.444",
        stk: "21510002837444 (BIDV)",
        fb: "fb.com/chungcumini.ptit.fake",
        info: "Lừa ký hợp đồng với điều khoản vô lý, phạt tiền không rõ ràng.",
        type: "HỢP ĐỒNG ẢO"
    },
    {
        phone: "0888.999.555",
        stk: "102938475555 (VPBank)",
        fb: "fb.com/nhatro.phungkhoang.555",
        info: "Quỵt tiền cọc của sinh viên khi trả phòng.",
        type: "QUỴT CỌC"
    }
];

const botNames = ["Hoàng Long", "Trần Mai", "Nguyễn Tuấn", "Lê Hương", "Vũ Huy"];
const botComments = [
    "Đã đến xem thực tế, phòng y chang video, anh chủ nhà rất hiền.",
    "Bảng giá điện nước rõ ràng, mình đã ký hợp đồng năm ngoái, không bị thu thêm phí ảo.",
    "Hội sinh viên đã tick xanh nên yên tâm chuyển cọc. Mình đang ở đây rất thích.",
    "Khu này an ninh tốt, gần điểm buýt tiện đi học.",
    "Mọi thứ ổn, chỉ có điều wifi buổi tối hơi yếu một chút."
];

let map;
let markersArray = [];
let currentRooms = [];
let savedRooms = JSON.parse(localStorage.getItem('savedRooms') || '[]');
let sentRequests = JSON.parse(localStorage.getItem('sentRequests') || '[]');
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
let requestingRoomId = null;

// --- LANDING PAGE INTERACTIONS (Sticky Header, Reveals, Count-up, FAQ, Final CTA) ---
function initLandingEffects() {
    const header = document.getElementById('site-header');
    if (header) {
        let lastScrolled = null;
        const updateHeaderScroll = () => {
            const isScrolled = window.scrollY > 12;
            if (isScrolled !== lastScrolled) {
                lastScrolled = isScrolled;
                header.classList.toggle('scrolled', isScrolled);
            }
        };
        window.addEventListener('scroll', updateHeaderScroll, { passive: true });
        updateHeaderScroll();
    }

    // Scroll reveal observer
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });
        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // Stat count-up animation
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const runCountUp = (el) => {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 900;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCountUp(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statNumbers.forEach(el => statsObserver.observe(el));
    }
}

function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    if (!item) return;
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';

    // Close siblings for clean single-open accordion
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
            openItem.classList.remove('open');
            const trigger = openItem.querySelector('.faq-trigger');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
    });

    btn.setAttribute('aria-expanded', String(!isExpanded));
    item.classList.toggle('open', !isExpanded);
}

function handleFinalCtaSubmit(event) {
    event.preventDefault();
    const emailInput = document.getElementById('final-cta-email');
    const budgetSelect = document.getElementById('final-cta-budget');
    const successBox = document.getElementById('final-cta-success');
    const successText = document.getElementById('final-cta-success-text');
    if (!emailInput || !successBox || !successText) return;

    const email = emailInput.value.trim();
    const budget = budgetSelect ? budgetSelect.value : 'Dưới 2.5 Triệu';
    if (!email) return;

    successText.textContent = `Đã đăng ký! Thông báo phòng Tick Xanh (${budget}) sẽ được gửi tới ${email}.`;
    successBox.classList.remove('hidden');
    emailInput.value = '';
}

function scrollToAndFilter(type) {
    const target = document.getElementById('kham-pha-phong-tro');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    handleFilter(type);
}

function scrollToAndHeatmap() {
    const target = document.getElementById('kham-pha-phong-tro');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!heatmapOn) toggleHeatmap();
}

function openLegalModal(topic) {
    const titleEl = document.getElementById('legal-modal-title');
    const bodyEl = document.getElementById('legal-modal-body');
    const contentMap = {
        privacy: {
            title: '<i class="fa-solid fa-user-shield" style="color:var(--primary);"></i> Chính sách bảo mật',
            body: '<p>My Rentplace chỉ sử dụng thông tin đăng nhập Google/SĐT để lưu danh sách phòng yêu thích, lịch sử liên hệ và bảo vệ giao dịch cọc Escrow. Dữ liệu sinh viên không bao giờ được chia sẻ cho bên môi giới thứ ba.</p>'
        },
        terms: {
            title: '<i class="fa-solid fa-scale-balanced" style="color:var(--primary);"></i> Điều khoản sử dụng',
            body: '<p>Nền tảng nghiêm cấm hành vi đăng ảnh ảo, tăng giá điện nước sai cam kết hoặc đòi phí dẫn phòng. Tài khoản vi phạm sẽ bị khóa vĩnh viễn và đưa vào Danh sách đen công khai.</p>'
        },
        escrow: {
            title: '<i class="fa-solid fa-building-lock" style="color:var(--primary);"></i> Quy chế Cọc Trung Gian (Escrow)',
            body: '<p>1. Sinh viên chuyển tiền cọc vào ví bảo lãnh của My Rentplace.<br>2. Số tiền được đóng băng cho tới ngày nhận phòng.<br>3. Chỉ khi sinh viên xác nhận phòng đúng như video Tick Xanh, tiền mới giải ngân cho chủ trọ.</p>'
        },
        verify: {
            title: '<i class="fa-solid fa-circle-check" style="color:var(--success);"></i> Hướng dẫn kiểm định Tick Xanh',
            body: '<p>Mỗi phòng Tick Xanh trải qua 3 bước: (1) Đối chiếu CCCD &amp; giấy tờ chủ nhà, (2) Sinh viên tình nguyện quay video liền mạch thực tế, (3) Xác nhận bảng giá điện, nước, internet cố định.</p>'
        },
        'social-fb': {
            title: '<i class="fa-brands fa-facebook" style="color:#1877F2;"></i> Cộng đồng Facebook My Rentplace',
            body: '<p>Kết nối cùng hơn 1,200 tân sinh viên PTIT tại fanpage chính thức: <strong>My Rentplace — Trọ Sạch PTIT</strong> để cập nhật cảnh báo lừa đảo mỗi ngày.</p>'
        },
        'social-tt': {
            title: '<i class="fa-brands fa-tiktok" style="color:var(--accent);"></i> Kênh TikTok Review Phòng Thật',
            body: '<p>Theo dõi series video walk-through 60 giây soi từng ngõ ngách phòng trọ quanh Triều Khúc, Mỗ Lao, Văn Quán trên kênh <strong>@My Rentplace.ptit</strong>.</p>'
        },
        'social-yt': {
            title: '<i class="fa-brands fa-youtube" style="color:var(--danger);"></i> Kênh YouTube Cẩm Nang Tân Sinh Viên',
            body: '<p>Xem hướng dẫn soi hợp đồng thuê nhà, kiểm tra công tơ điện và kinh nghiệm tìm trọ không mất tiền oan cùng Hội Sinh Viên PTIT.</p>'
        }
    };
    const item = contentMap[topic] || contentMap.privacy;
    if (titleEl) titleEl.innerHTML = item.title;
    if (bodyEl) bodyEl.innerHTML = item.body;
    const modal = document.getElementById('legal-modal');
    if (modal) modal.classList.remove('hidden');
}

// --- GOOGLE IDENTITY SERVICES (ĐĂNG NHẬP THẬT) ---
window.onload = function () {
    initLandingEffects();
    renderHomeList();
    initMap();
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        applyThemeState(true);
    }

    const GOOGLE_CLIENT_ID = "212798554667-taq34omvlal7l0dkmmen80m7aog9brh6.apps.googleusercontent.com";
    if (typeof google !== 'undefined') {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleCredentialResponse
        });
    } else {
        const wrapper = document.getElementById("google-btn-wrapper");
        if (wrapper) wrapper.innerHTML = "<span style='color:var(--danger); font-size:0.82rem;'>Offline Google</span>";
    }

    if (currentUser) {
        renderUserProfile(currentUser);
    } else {
        renderLoginButtons();
    }
};

function renderUserProfile(user) {
    const authContainer = document.getElementById('auth-container');
    authContainer.innerHTML = `
        <div class="user-profile">
            <img src="${user.picture}" alt="Avatar">
            <span>${user.name}</span>
            <button onclick="logout()" title="Đăng xuất" aria-label="Đăng xuất" style="background:none; border:none; color:var(--danger); cursor:pointer; margin-left:4px; font-size:1.05rem;"><i class="fa-solid fa-power-off"></i></button>
        </div>
    `;
    document.getElementById("saved-rooms-btn").style.display = "inline-flex";
    document.getElementById("history-btn").style.display = "inline-flex";
}

function renderLoginButtons() {
    const authContainer = document.getElementById('auth-container');
    authContainer.innerHTML = `
        <div id="google-btn-wrapper"></div>
        <span class="auth-divider">hoặc</span>
        <button class="guest-btn" onclick="loginAsGuest()"><i class="fa-regular fa-user"></i> Khách</button>
    `;
    if (typeof google !== 'undefined') {
        google.accounts.id.renderButton(
            document.getElementById("google-btn-wrapper"),
            { theme: "outline", size: "large" }
        );
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    if (typeof google !== 'undefined') {
        google.accounts.id.disableAutoSelect();
    }
    renderLoginButtons();
    document.getElementById("saved-rooms-btn").style.display = "none";
    document.getElementById("history-btn").style.display = "none";
}

function handleCredentialResponse(response) {
    const responsePayload = decodeJwtResponse(response.credential);
    currentUser = { name: responsePayload.name, picture: responsePayload.picture, type: 'google' };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    renderUserProfile(currentUser);
}

function decodeJwtResponse(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
}

function loginAsGuest() {
    currentUser = { name: 'Khách truy cập', picture: 'https://ui-avatars.com/api/?name=Khách&background=0B5D4B&color=fff', type: 'guest' };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    renderUserProfile(currentUser);
}

// --- RENDER DỮ LIỆU ---
function renderHomeList(data = mockRooms) {
    const container = document.getElementById('listing-container');
    if (data.length === 0) {
        container.innerHTML = '<div style="padding:20px;color:var(--text-muted);">Không tìm thấy phòng trọ nào phù hợp.</div>';
        return;
    }
    container.innerHTML = data.map(room => `
        <div class="listing-card" onclick="openDetail(${room.id})">
            <div class="image-wrapper">
                <img src="${room.img}" alt="${room.title}" loading="lazy">
                <div class="badge-verified"><i class="fa-solid fa-circle-check"></i> Đã kiểm duyệt</div>
            </div>
            <div class="listing-info">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div class="price">${room.price}</div>
                    <span style="font-size:0.84rem; font-weight:700; color:var(--text-main); background:var(--bg-secondary); padding:4px 8px; border-radius:6px;">${room.area || '20m²'}</span>
                </div>
                <h3>${room.title}</h3>
                <p class="location"><i class="fa-solid fa-location-dot"></i> ${room.distance}</p>
                <div style="margin-top:14px; border-top: 1px solid var(--border-color); padding-top:10px;">
                    <label style="cursor:pointer; display:inline-flex; align-items:center; gap:6px; color:var(--text-muted); font-size:0.9rem; font-weight:600;" onclick="event.stopPropagation()">
                        <input type="checkbox" onchange="toggleCompare(${room.id}, this)" class="compare-cb" id="cb-${room.id}" ${compareList.includes(room.id) ? 'checked' : ''}> <i class="fa-solid fa-scale-balanced"></i> So sánh phòng
                    </label>
                </div>
            </div>
        </div>
    `).join('');
}

// --- MODAL LOGIC ---
function openDetail(id) {
    document.getElementById('compare-modal').classList.add('hidden');
    const room = mockRooms.find(r => r.id === id);
    if (!room) return;
    const numComments = Math.floor(Math.random() * 2) + 2;
    let commentsHTML = '';
    for (let i = 0; i < numComments; i++) {
        const name = botNames[Math.floor(Math.random() * botNames.length)];
        const text = botComments[Math.floor(Math.random() * botComments.length)];
        commentsHTML += `
            <div class="comment-card">
                <div class="comment-header">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random" alt="Avatar">
                    <div>
                        <div class="comment-author" style="font-weight:700;">${name}</div>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">${Math.floor(Math.random() * 10) + 1} ngày trước</div>
                    </div>
                </div>
                <p class="comment-text">${text}</p>
            </div>
        `;
    }

    const ytId = ["swYbiuL-IuM", "YKphyT2Ak9g", "KJsyYZDaXlg", "-8e4cMlWZ3U", "SG_KkgLpwsw", "10msILHmtIM", "2n8AQIe_654", "oYOi1uadXtM", "izE4yqdrOOk", "JhAuxE9rpv0", "nHkuoBsuoos", "utDkzS1333g", "b_6ZNEwlKcQ", "MMWW5pn967Q", "ylNVkby02lo"][room.id % 15];

    const html = `
        <div class="detail-grid">
            <div class="detail-left">
                <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1" style="width:100%; height:360px; border-radius:16px; margin-bottom:20px; border:none;" allow="autoplay; encrypted-media" allowfullscreen></iframe>
                <h2 style="font-size:1.8rem; margin-bottom:8px;">${room.title}</h2>
                <p style="color:var(--text-muted); font-size:1rem; margin-bottom:18px; cursor:pointer;" onclick="focusOnMap(${room.lat}, ${room.lng})">
                    <i class="fa-solid fa-location-dot" style="color:var(--accent);"></i> ${room.address}
                    <span style="font-size:0.9rem; color:var(--primary); font-weight:700; margin-left:8px;">(Xem vị trí trên bản đồ)</span>
                </p>

                <div class="host-info">
                    <img src="https://ui-avatars.com/api/?name=Xac+Thuc&background=10b981&color=fff" alt="Host">
                    <div>
                        <h4 style="color:var(--success); font-size:1.05rem;">Đã xác thực bởi: ${room.verifiedBy}</h4>
                        <p style="color:var(--text-muted); font-size:0.9rem;">Khảo sát thực tế ngày: ${room.verifiedDate}</p>
                    </div>
                </div>

                <div class="detailed-rating" style="margin-bottom:20px; background:var(--bg-color); padding:16px; border-radius:14px; border:1px solid var(--border-color);">
                    <h4 style="margin-bottom:10px; font-size:1rem; color:var(--text-main);">Đánh giá chi tiết</h4>
                    <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                        <span style="width:80px; font-size:0.9rem; color:var(--text-muted);">An ninh</span>
                        <div style="flex:1; background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;"><div style="width:90%; background:#10b981; height:100%;"></div></div>
                        <span style="font-size:0.9rem; width:30px; color:var(--text-main);">4.5</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                        <span style="width:80px; font-size:0.9rem; color:var(--text-muted);">Vệ sinh</span>
                        <div style="flex:1; background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;"><div style="width:80%; background:#10b981; height:100%;"></div></div>
                        <span style="font-size:0.9rem; width:30px; color:var(--text-main);">4.0</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="width:80px; font-size:0.9rem; color:var(--text-muted);">Chủ nhà</span>
                        <div style="flex:1; background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;"><div style="width:70%; background:#f59e0b; height:100%;"></div></div>
                        <span style="font-size:0.9rem; width:30px; color:var(--text-main);">3.5</span>
                    </div>
                </div>

                <div class="comments-section">
                    <h3><i class="fa-solid fa-comments"></i> Trải nghiệm sinh viên cũ</h3>
                    ${commentsHTML}
                </div>
            </div>

            <div class="detail-right">
                <div class="price-box">
                    <h2>${room.price}<span style="font-size:1rem; color:var(--text-muted);">/tháng</span></h2>
                    <ul>
                        <li><span style="color:var(--text-muted);"><i class="fa-solid fa-bolt"></i> Điện</span> <strong>${room.elec} / số</strong></li>
                        <li><span style="color:var(--text-muted);"><i class="fa-solid fa-droplet"></i> Nước</span> <strong>${room.water} / tháng</strong></li>
                        <li><span style="color:var(--text-muted);"><i class="fa-solid fa-trash"></i> Rác sinh hoạt</span> <strong>50k / tháng</strong></li>
                    </ul>
                    <div style="display:flex; flex-direction:column; gap:10px; margin-top:20px;">
                        <button class="book-btn" onclick="openAIContract()" style="width:100%; background:transparent; border:1.5px solid var(--primary); color:var(--primary); box-shadow:none;"><i class="fa-solid fa-robot"></i> Nhờ AI Quét Hợp Đồng Mẫu</button>
                        <button class="book-btn" onclick="openEscrow()" style="width:100%; background:#10b981; border:none;"><i class="fa-solid fa-shield-halved"></i> Đặt Cọc Qua App (Escrow)</button>
                        <div style="display:flex; gap:10px;">
                            <button class="book-btn" onclick="sendRentalRequest(${room.id})" style="flex:1; background:var(--accent); border:none; box-shadow:var(--shadow-btn);">Liên hệ sđt</button>
                            <button class="save-btn" onclick="toggleSaveRoom(${room.id})" id="save-room-btn-${room.id}" aria-label="Lưu phòng trọ" style="padding: 12px 18px; border-radius: 12px; border: 1px solid var(--border-color); background: var(--bg-card); cursor:pointer; color: var(--danger);"><i class="${savedRooms.includes(room.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i></button>
                        </div>
                    </div>
                    <div style="margin-top:14px;">
                        <button onclick="reportScam(${room.id})" style="width:100%; padding:10px; border-radius:10px; border:1px solid var(--danger); background:rgba(225,29,72,0.08); color:var(--danger); font-weight:700; cursor:pointer;">
                            <i class="fa-solid fa-flag"></i> Cắm cờ lừa đảo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('detail-content-container').innerHTML = html;
    document.getElementById('detail-modal').classList.remove('hidden');
}

function renderScamList(scams) {
    const container = document.getElementById('scam-list-container');
    if (!container) return;
    if (scams.length === 0) {
        container.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted);">Tuyệt vời! Không tìm thấy dữ liệu lừa đảo nào khớp với từ khóa.</div>';
        return;
    }
    container.innerHTML = scams.map(scam => `
        <div class="scam-card">
            <div class="scam-icon"><i class="fa-solid fa-ban"></i></div>
            <div>
                <h3 style="font-size:1.2rem; margin-bottom:6px;">${scam.phone} <span class="badge-scam">${scam.type}</span></h3>
                <div style="font-size:0.86rem; color:var(--text-muted); margin-bottom:8px;">
                    ${scam.stk ? `<div><strong>STK:</strong> ${scam.stk}</div>` : ''}
                    ${scam.fb ? `<div><strong>Facebook:</strong> ${scam.fb}</div>` : ''}
                </div>
                <p style="color:var(--text-main); font-size:0.96rem;">${scam.info}</p>
            </div>
        </div>
    `).join('');
}

function openBlacklist() {
    renderScamList(mockScams);
    document.getElementById('blacklist-modal').classList.remove('hidden');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

// --- BẢN ĐỒ LEAFLET ---
function initMap() {
    const ptitLat = 20.9806;
    const ptitLng = 105.7877;
    map = L.map('map-container').setView([ptitLat, ptitLng], 12);

    L.tileLayer('https://mt1.google.com/vt/lyrs=m&hl=vi&x={x}&y={y}&z={z}', {
        attribution: '© Google Maps'
    }).addTo(map);

    const ptitIcon = L.icon({ iconUrl: 'https://img.icons8.com/color/48/university.png', iconSize: [40, 40] });
    L.marker([ptitLat, ptitLng], { icon: ptitIcon }).addTo(map).bindPopup("<b>Học viện Công nghệ Bưu chính Viễn thông (PTIT)</b>");

    currentRooms = sortVerifiedFirst([...mockRooms]);
    renderMapMarkers(currentRooms);

    // Ensure crisp tiles inside framed landing container
    setTimeout(() => map && map.invalidateSize(), 300);
    window.addEventListener('resize', () => map && map.invalidateSize());
}

function renderMapMarkers(data) {
    if (!map) return;
    markersArray.forEach(marker => map.removeLayer(marker));
    markersArray = [];

    const roomIcon = L.icon({ iconUrl: 'https://img.icons8.com/fluency/48/map-pin.png', iconSize: [36, 36] });
    data.forEach(room => {
        const marker = L.marker([room.lat, room.lng], { icon: roomIcon })
            .addTo(map)
            .bindPopup(`<b>${room.price}</b><br><a href="#" onclick="openDetail(${room.id}); return false;" style="color:#0B5D4B; font-weight:bold;">Xem phòng</a>`);
        markersArray.push(marker);
    });
}

function locateUser() {
    if (navigator.geolocation) {
        document.getElementById('locate-btn').innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            map.setView([lat, lng], 15);
            const userIcon = L.icon({ iconUrl: 'https://img.icons8.com/color/48/street-view.png', iconSize: [46, 46] });
            L.marker([lat, lng], { icon: userIcon }).addTo(map).bindPopup("Bạn đang ở đây!").openPopup();
            document.getElementById('locate-btn').innerHTML = '<i class="fa-solid fa-location-crosshairs"></i>';
        }, () => {
            alert("Không thể lấy vị trí. Hãy bật Location trong trình duyệt nhé.");
            document.getElementById('locate-btn').innerHTML = '<i class="fa-solid fa-location-crosshairs"></i>';
        });
    } else {
        alert("Trình duyệt không hỗ trợ tìm vị trí GPS.");
    }
}

// --- TÌM KIẾM, LỌC, SẮP XẾP ---
function removeVietnameseTones(str) {
    if (!str) return "";
    return str.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D');
}

function handleSearch() {
    const rawKeyword = document.getElementById("main-search-input").value;
    const keyword = removeVietnameseTones(rawKeyword).toLowerCase().trim();

    currentRooms = mockRooms.filter(r => {
        const titleNormalized = removeVietnameseTones(r.title).toLowerCase();
        const addressNormalized = removeVietnameseTones(r.address).toLowerCase();
        return titleNormalized.includes(keyword) || addressNormalized.includes(keyword);
    });

    renderHomeList(currentRooms);
    renderMapMarkers(currentRooms);
}

function handleSort() {
    const sortVal = document.getElementById("sort-select").value;
    const sortedRooms = [...currentRooms];

    if (sortVal === 'price-asc') {
        sortedRooms.sort((a, b) => {
            const priceA = parseInt(a.price.replace(/[^\d]/g, ''), 10);
            const priceB = parseInt(b.price.replace(/[^\d]/g, ''), 10);
            return priceA - priceB;
        });
    } else if (sortVal === 'rating-desc') {
        sortedRooms.sort((a, b) => b.rating - a.rating);
    }

    currentRooms = sortedRooms;
    renderHomeList(currentRooms);
    renderMapMarkers(currentRooms);
}

function handleFilter(type) {
    document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`filter-${type}`);
    if (activeBtn) activeBtn.classList.add('active');

    if (type === 'all') {
        currentRooms = sortVerifiedFirst([...mockRooms]);
    } else if (type === 'verified') {
        currentRooms = mockRooms.filter(r => r.verifiedBy);
    } else if (type === 'cheap') {
        currentRooms = mockRooms.filter(r => {
            const priceNum = parseFloat(r.price.replace(/,/g, '').replace('đ', '')) / 1000000;
            return priceNum <= 2.5;
        });
    } else if (type === 'near') {
        currentRooms = mockRooms.filter(r => {
            const distStr = r.distance.split('km')[0];
            return parseFloat(distStr) <= 3.0;
        });
    }
    renderHomeList(currentRooms);
    renderMapMarkers(currentRooms);
}

function handleBlacklistSearch() {
    const raw = document.getElementById("blacklist-search-input").value.trim().toLowerCase();
    const filteredScams = mockScams.filter(s =>
        s.phone.toLowerCase().includes(raw) ||
        (s.stk && s.stk.toLowerCase().includes(raw)) ||
        (s.fb && s.fb.toLowerCase().includes(raw)) ||
        s.type.toLowerCase().includes(raw) ||
        s.info.toLowerCase().includes(raw)
    );
    renderScamList(filteredScams);
}

function toggleSaveRoom(id) {
    if (savedRooms.includes(id)) {
        savedRooms = savedRooms.filter(rId => rId !== id);
    } else {
        savedRooms.push(id);
    }
    localStorage.setItem('savedRooms', JSON.stringify(savedRooms));

    const btn = document.getElementById(`save-room-btn-${id}`);
    if (btn) {
        btn.innerHTML = `<i class="${savedRooms.includes(id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    }
}

function openSavedRooms() {
    const container = document.getElementById('saved-list-container');
    if (savedRooms.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-muted);"><i class="fa-regular fa-heart" style="font-size:3rem; margin-bottom:15px;"></i><br>Bạn chưa lưu phòng nào.</div>';
    } else {
        const rooms = mockRooms.filter(r => savedRooms.includes(r.id));
        container.innerHTML = rooms.map(room => `
            <div class="listing-card" style="display:flex; flex-direction:row; align-items:center; gap:15px; padding:12px;">
                <img src="${room.img}" alt="${room.title}" style="width:120px; height:88px; object-fit:cover; border-radius:10px; flex-shrink:0;">
                <div style="flex:1;">
                    <h4 style="font-size:1.05rem; margin-bottom:4px;">${room.title}</h4>
                    <p style="color:var(--primary); font-weight:700;">${room.price}</p>
                    <button onclick="openDetail(${room.id}); closeModal('saved-modal');" class="btn-outline" style="margin-top:8px; padding:6px 14px;">Xem lại</button>
                </div>
            </div>
        `).join('');
    }
    document.getElementById('saved-modal').classList.remove('hidden');
}

function focusOnMap(lat, lng) {
    closeModal('detail-modal');
    const explorer = document.getElementById('kham-pha-phong-tro');
    if (explorer) explorer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
        if (map) {
            map.invalidateSize();
            map.setView([lat, lng], 17);
        }
    }, 350);
}

function sendRentalRequest(roomId) {
    requestingRoomId = roomId;
    document.getElementById('request-modal').classList.remove('hidden');
}

function submitRentalRequest() {
    const phone = document.getElementById('req-phone').value.trim();
    const msg = document.getElementById('req-msg').value.trim();
    if (!phone) {
        alert('Vui lòng nhập số điện thoại');
        return;
    }

    if (requestingRoomId !== null) {
        sentRequests.unshift({
            roomId: requestingRoomId,
            phone,
            msg: msg || 'Hỏi thuê phòng trọ qua My Rentplace',
            time: new Date().toLocaleString('vi-VN')
        });
        localStorage.setItem('sentRequests', JSON.stringify(sentRequests));
    }

    alert("Thành công! Yêu cầu thuê phòng của bạn đã được gửi đến hệ thống an toàn của My Rentplace.\nChủ nhà sẽ liên hệ với bạn qua SĐT " + phone + " trong vòng 24h tới để sắp xếp lịch xem nhà thực tế.");
    closeModal('request-modal');
    document.getElementById('req-phone').value = '';
    document.getElementById('req-msg').value = '';
}

function openHistory() {
    const container = document.getElementById('history-list-container');
    if (!sentRequests || sentRequests.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-muted);"><i class="fa-solid fa-clock-rotate-left" style="font-size:3rem; margin-bottom:15px;"></i><br>Bạn chưa liên hệ chủ nhà nào.</div>';
    } else {
        container.innerHTML = sentRequests.map(req => {
            const room = mockRooms.find(r => r.id === req.roomId);
            if (!room) return '';
            return `
                <div class="listing-card" style="display:flex; flex-direction:row; align-items:center; gap:15px; padding:14px;">
                    <img src="${room.img}" alt="${room.title}" style="width:110px; height:84px; object-fit:cover; border-radius:10px; flex-shrink:0;">
                    <div style="flex:1;">
                        <h4 style="font-size:1.02rem; margin-bottom:4px;">${room.title}</h4>
                        <p style="color:var(--primary); font-weight:700; font-size:0.95rem;">${room.price}</p>
                        <p style="color:var(--text-muted); font-size:0.84rem; margin-top:4px;">SĐT gửi: ${req.phone} • ${req.time}</p>
                    </div>
                    <button onclick="openDetail(${room.id}); closeModal('history-modal');" class="btn-outline">Xem phòng</button>
                </div>
            `;
        }).join('');
    }
    document.getElementById('history-modal').classList.remove('hidden');
}

function reportScam(roomId) {
    const reason = prompt("Vui lòng nhập lý do cắm cờ (Ví dụ: Đòi cọc vô lý, Môi giới lừa đảo, ...):");
    if (reason && reason.trim() !== "") {
        const room = mockRooms.find(r => r.id === roomId);
        const fakePhone = "09" + Math.floor(10000000 + Math.random() * 90000000);
        mockScams.unshift({
            phone: fakePhone,
            stk: "Đang cập nhật đối soát",
            fb: "Đang cập nhật",
            type: "Cảnh báo mới",
            info: `Phòng: ${room ? room.address : 'Hà Nội'} - Lý do: ${reason}`
        });
        alert("Cảm ơn bạn! Báo cáo đã được ghi nhận và đưa lên hệ thống Danh Sách Đen.");
        closeModal('detail-modal');
        openBlacklist();
    }
}

window.addEventListener('click', function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.add('hidden');
    }
});

// --- 1. COMPARE ---
let compareList = [];
function toggleCompare(id, cb) {
    if (cb.checked) {
        if (compareList.length >= 3) {
            alert('Chỉ được so sánh tối đa 3 phòng!');
            cb.checked = false;
            return;
        }
        compareList.push(id);
    } else {
        compareList = compareList.filter(item => item !== id);
    }
    updateCompareBar();
}

function updateCompareBar() {
    const bar = document.getElementById('compare-bar');
    if (compareList.length > 0) {
        bar.classList.remove('hidden');
        document.getElementById('compare-count').innerText = `${compareList.length} phòng đang chọn (Tối đa 3)`;
    } else {
        bar.classList.add('hidden');
    }
}

function clearCompare() {
    compareList = [];
    document.querySelectorAll('.compare-cb').forEach(cb => cb.checked = false);
    updateCompareBar();
}

function openCompareModal() {
    if (compareList.length < 2) {
        alert("Hãy chọn ít nhất 2 phòng để so sánh!");
        return;
    }
    const roomsToCompare = compareList.map(id => mockRooms.find(r => r.id === id)).filter(Boolean);

    let headers = '<th>Tiêu chí</th>';
    let rowPrice = '<td>Giá thuê</td>';
    let rowDist = '<td>Khoảng cách PTIT</td>';
    let rowElec = '<td>Giá Điện</td>';
    let rowWater = '<td>Giá Nước</td>';
    let rowAction = '<td></td>';

    roomsToCompare.forEach(r => {
        headers += `<th>${r.title}</th>`;
        rowPrice += `<td style="font-weight:bold; color:var(--accent);">${r.price}</td>`;
        rowDist += `<td>${r.distance}</td>`;
        rowElec += `<td>${r.elec}</td>`;
        rowWater += `<td>${r.water}</td>`;
        rowAction += `<td><button class="book-btn" onclick="openDetail(${r.id})">Xem</button></td>`;
    });

    const tableHTML = `
        <table class="compare-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>
                <tr>${rowPrice}</tr>
                <tr>${rowDist}</tr>
                <tr>${rowElec}</tr>
                <tr>${rowWater}</tr>
                <tr>${rowAction}</tr>
            </tbody>
        </table>
    `;
    document.getElementById('compare-table-container').innerHTML = tableHTML;
    document.getElementById('compare-modal').classList.remove('hidden');
}

// --- 2. COMMUNITY & ALERTS ---
function openCommunity() {
    document.getElementById('community-modal').classList.remove('hidden');
    switchTab('ghep-tro');

    document.getElementById('ghep-tro-content').innerHTML = `
        <div style="display:flex; gap:10px; margin-bottom:20px;">
            <input type="text" id="post-ghep-tro" placeholder="Bạn muốn tìm bạn ghép trọ như thế nào?" class="req-input" style="flex:1;">
            <button class="btn-primary" onclick="submitCommunityPost('ghep-tro')">Đăng</button>
        </div>
        <div id="ghep-tro-list">
            <div class="scam-card" style="border-left-color:var(--primary);">
                <img src="https://ui-avatars.com/api/?name=Long&background=0B5D4B&color=fff" alt="Long" style="width:40px; height:40px; border-radius:50%; flex-shrink:0; object-fit:cover;">
                <div>
                    <h4>Nam D23 cần 1 bạn nam ghép trọ Triều Khúc</h4>
                    <p style="color:var(--text-muted); font-size:0.9rem;">Phòng 2tr5, đầy đủ điều hòa nóng lạnh. Mình gọn gàng ít nhậu.</p>
                    <button class="btn-outline" style="margin-top:10px;">Nhắn tin</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('hoi-dap-content').innerHTML = `
        <div style="display:flex; gap:10px; margin-bottom:20px;">
            <input type="text" id="post-hoi-dap" placeholder="Bạn muốn hỏi gì về khu vực PTIT?" class="req-input" style="flex:1;">
            <button class="btn-primary" onclick="submitCommunityPost('hoi-dap')">Đăng</button>
        </div>
        <div id="hoi-dap-list">
            <div class="scam-card" style="border-left-color:var(--primary);">
                <img src="https://ui-avatars.com/api/?name=Hằng&background=E85D2A&color=fff" alt="Hằng" style="width:40px; height:40px; border-radius:50%; flex-shrink:0; object-fit:cover;">
                <div>
                    <h4>Khu Vạn Phúc ngập nước không?</h4>
                    <p style="color:var(--text-muted); font-size:0.9rem;">Chào mn, mưa to khu Vạn Phúc Hà Đông có bị lụt không ạ?</p>
                    <p style="color:var(--success); font-size:0.84rem; margin-top:5px;"><i class="fa-solid fa-reply"></i> 5 câu trả lời</p>
                </div>
            </div>
        </div>
    `;
}

function submitCommunityPost(type) {
    const input = document.getElementById('post-' + type);
    const text = input.value.trim();
    if (!text) return;

    const list = document.getElementById(type + '-list');
    const newCard = document.createElement('div');
    newCard.className = 'scam-card';
    newCard.style.borderLeftColor = 'var(--primary)';
    newCard.style.animation = 'fadeIn 0.5s';

    const userName = currentUser ? currentUser.name : 'Khách';
    const userPic = currentUser ? currentUser.picture : 'https://ui-avatars.com/api/?name=K';

    newCard.innerHTML = `
        <img src="${userPic}" alt="${userName}" style="width:40px; height:40px; border-radius:50%; flex-shrink:0; object-fit:cover;">
        <div>
            <h4>${userName}</h4>
            <p style="color:var(--text-muted); font-size:0.9rem;">${text}</p>
            <p style="color:var(--success); font-size:0.8rem; margin-top:5px;">Vừa xong</p>
        </div>
    `;

    list.insertBefore(newCard, list.firstChild);
    input.value = '';
}

function switchTab(tabId, btnEl) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId + '-content').classList.remove('hidden');
    const targetBtn = btnEl || document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    if (targetBtn) targetBtn.classList.add('active');
}

function openAlertModal() {
    document.getElementById('alert-modal').classList.remove('hidden');
}

// --- 3. KYC, ESCROW, AI CONTRACT ---
function openKYC() {
    document.getElementById('kyc-content').innerHTML = `
        <div style="border:1px solid var(--border-color); border-radius:12px; padding:16px; margin-bottom:16px; background:var(--bg-color);">
            <div style="display:flex; justify-content:space-between;"><span>Căn cước công dân:</span> <span style="color:#10b981; font-weight:bold;"><i class="fa-solid fa-check"></i> Đã đối chiếu</span></div>
            <div style="display:flex; justify-content:space-between; margin-top:10px;"><span>Sổ đỏ / Quyền sở hữu:</span> <span style="color:#10b981; font-weight:bold;"><i class="fa-solid fa-check"></i> Đã đối chiếu</span></div>
        </div>
        <h4>Timeline Xác Thực</h4>
        <div style="margin-top:10px; border-left:2px solid var(--border-color); padding-left:15px;">
            <div style="margin-bottom:14px;"><b style="color:var(--text-muted);">01/09:</b> Chủ nhà gửi hồ sơ lên app</div>
            <div style="margin-bottom:14px;"><b style="color:var(--text-muted);">03/09:</b> Đội Sinh viên tình nguyện đến quay video</div>
            <div><b style="color:#10b981;">05/09:</b> Cấp Tick Xanh và mở đăng</div>
        </div>
    `;
    document.getElementById('kyc-modal').classList.remove('hidden');
}

function openEscrow() {
    document.getElementById('escrow-content').innerHTML = `
        <div style="text-align:center; padding:10px;">
            <i class="fa-solid fa-building-lock" style="font-size:3rem; color:var(--primary); margin-bottom:15px;"></i>
            <h3>Thanh toán tiền cọc: 2,000,000đ</h3>
            <p style="color:var(--text-muted); margin-top:10px; font-size:0.92rem;">Số tiền này sẽ được giữ tại ví trung gian của My Rentplace. Khi bạn chuyển đến ở và xác nhận phòng đúng như thực tế, tiền mới được chuyển cho chủ nhà.</p>
            <button class="book-btn" style="width:100%; margin-top:20px;" onclick="alert('Mô phỏng thanh toán VNPay/Momo thành công!'); closeModal('escrow-modal');">Thanh toán ngay bằng Momo</button>
        </div>
    `;
    document.getElementById('escrow-modal').classList.remove('hidden');
}

function openAIContract() {
    const modal = document.getElementById('ai-contract-modal');
    modal.classList.remove('hidden');

    const content = document.getElementById('ai-contract-content');
    content.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; text-align:center;">
            <i class="fa-solid fa-file-contract" style="font-size:4rem; color:var(--text-muted); margin-bottom:20px;"></i>
            <h3>Tải lên Hợp Đồng Của Bạn</h3>
            <p style="color:var(--text-muted); margin-bottom:20px;">AI sẽ tự động quét và phát hiện các điều khoản mập mờ, bất lợi.</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                <button class="btn-outline">Chọn File (PDF/JPG)</button>
                <button class="btn-primary" onclick="simulateAIScan()">Dùng Hợp Đồng Mẫu Demo</button>
            </div>
        </div>
    `;
}

function simulateAIScan() {
    const content = document.getElementById('ai-contract-content');
    content.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; text-align:center;">
            <i class="fa-solid fa-spinner fa-spin" style="font-size:3rem; color:var(--primary); margin-bottom:20px;"></i>
            <h3>AI đang phân tích ngữ nghĩa hợp đồng...</h3>
            <div style="width: 80%; background: var(--border-color); height: 10px; border-radius: 5px; margin-top:20px; overflow:hidden;">
                <div id="ai-progress" style="width: 0%; height: 100%; background: var(--primary); transition: width 1.5s ease;"></div>
            </div>
        </div>
    `;

    setTimeout(() => {
        const bar = document.getElementById('ai-progress');
        if (bar) bar.style.width = "100%";
    }, 100);

    setTimeout(() => {
        renderAIResult();
    }, 1600);
}

function renderAIResult() {
    const content = document.getElementById('ai-contract-content');
    content.innerHTML = `
        <div style="display:flex; gap:20px; height: 100%; flex-wrap:wrap;">
            <div style="flex:2; min-width:260px; background: white; padding:20px; border-radius:10px; border:1px solid #cbd5e1; overflow-y:auto; color:black; font-family:'Times New Roman', serif; font-size:1.05rem; line-height:1.8;">
                <h2 style="text-align:center; font-size:1.3rem;">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</h2>
                <h3 style="text-align:center; text-decoration:underline; margin-bottom:18px; font-size:1.1rem;">Độc lập - Tự do - Hạnh phúc</h3>
                <h3 style="text-align:center; margin-bottom:18px;">HỢP ĐỒNG THUÊ NHÀ TRỌ</h3>
                <p>... (Các điều khoản thông thường) ...</p>
                <p><b>Điều 2: Giá cả và thanh toán</b></p>
                <p>1. Giá thuê: 2,500,000 VNĐ / tháng.</p>
                <p>2. Giá điện: <span class="ai-highlight warning" onclick="showAITooltip('Giá điện 4,500đ/số cao hơn 30% so với quy định giá điện bậc thang của Nhà Nước (khoảng 3,000đ - 3,500đ/số).', 'warning')">4,500 VNĐ / 1 kWh</span>.</p>
                <p>3. Tiền nước: 100,000 VNĐ / 1 người / tháng.</p>
                <p>4. Các phí khác (Rác, Wifi, Gửi xe): <span class="ai-highlight danger" onclick="showAITooltip('Điều khoản KHÔNG ghi rõ số tiền cụ thể. Rất dễ bị chủ nhà tự ý tăng giá vô lý sau khi đã ký hợp đồng. Yêu cầu ghi rõ con số.', 'danger')">Thu theo quy định của chủ nhà từng thời điểm</span>.</p>

                <p><b>Điều 4: Quy định chấm dứt hợp đồng</b></p>
                <p>1. Tiền cọc: 5,000,000 VNĐ (Tương đương 2 tháng tiền nhà).</p>
                <p>2. Nếu Bên B (Người thuê) chuyển đi trước thời hạn hợp đồng (12 tháng), <span class="ai-highlight danger" onclick="showAITooltip('Mức phạt quá nặng! Thông thường nếu báo trước 30 ngày, người thuê có thể được hoàn lại 50% - 100% cọc tùy thỏa thuận.', 'danger')">Bên B sẽ mất toàn bộ tiền cọc và phải đền bù thêm 1 tháng tiền nhà.</span></p>
            </div>

            <div style="flex:1; min-width:220px; display:flex; flex-direction:column; gap:15px;">
                <div style="background:var(--bg-card); padding:18px; border-radius:12px; border:1px solid var(--border-color); text-align:center;">
                    <h3 style="margin-bottom:8px;">Điểm An Toàn</h3>
                    <div style="font-size:2.8rem; font-weight:bold; color:var(--danger);">45<span style="font-size:1rem; color:var(--text-muted);">/100</span></div>
                    <p style="color:var(--danger); font-weight:700; margin-top:8px;"><i class="fa-solid fa-triangle-exclamation"></i> Rủi ro cao</p>
                </div>

                <div style="background:var(--bg-card); padding:18px; border-radius:12px; border:1px solid var(--border-color); flex:1;">
                    <h4 style="margin-bottom:12px; display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-robot" style="color:var(--primary);"></i> AI Cảnh Báo</h4>
                    <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:14px;">Hãy click vào các phần bị bôi màu (vàng/đỏ) trong hợp đồng để xem phân tích chi tiết của AI.</p>
                    <div id="ai-tooltip-area" style="padding:14px; border-radius:8px; background:var(--bg-secondary); border-left:4px solid var(--primary); font-size:0.92rem; line-height:1.5;">
                        <i>Chưa chọn điều khoản nào.</i>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function showAITooltip(text, type) {
    const area = document.getElementById('ai-tooltip-area');
    if (!area) return;
    area.style.borderLeftColor = type === 'danger' ? 'var(--danger)' : '#f59e0b';
    area.innerHTML = `<b>Phân tích:</b><br><br>${text}`;
}

// --- 4. CHATBOT ---
function toggleChat() {
    const w = document.getElementById('chat-window');
    w.classList.toggle('hidden');
}

function sendMsg(text) {
    const body = document.getElementById('chat-body');
    body.innerHTML += `<div class="msg user" style="margin-left:auto; text-align:right;">${text}</div>`;

    setTimeout(() => {
        if (text.includes('< 2 triệu')) {
            body.innerHTML += `<div class="msg bot">Đây là một số phòng Tick Xanh dưới 2 triệu bạn nên xem: <br><a href="#" onclick="openDetail(1); return false;" style="color:var(--primary); font-weight:bold;">Phòng Triều Khúc (1.8tr)</a></div>`;
        } else {
            body.innerHTML += `<div class="msg bot">Khu vực quanh chợ Phùng Khoang dạo này có 2 ca báo cáo lừa cọc. Bạn hãy dùng công cụ Tra Cứu ở góc phải trên cùng nhé!</div>`;
        }
        body.scrollTop = body.scrollHeight;
    }, 800);
}

// --- 5. HEATMAP (Bản đồ tiếng ồn) ---
let heatmapLayers = [];
let heatmapOn = false;

function toggleHeatmap() {
    if (!map) return;
    heatmapOn = !heatmapOn;
    const btn = document.getElementById('heatmap-btn');
    if (heatmapOn) {
        btn.style.background = '#fee2e2';
        btn.style.color = '#ef4444';

        const noiseData = [
            [20.985, 105.789, 500, 'red', 'Chợ Phùng Khoang (Nhộn nhịp, ồn ào)'],
            [20.975, 105.780, 400, 'orange', 'Ngã tư Nguyễn Trãi (Thường xuyên kẹt xe)'],
            [20.978, 105.795, 450, 'red', 'Chợ Triều Khúc (Đông đúc, ngập úng)'],
            [21.000, 105.798, 550, 'red', 'Ngã tư Khuất Duy Tiến (Cực kỳ ồn, nhiều xe tải)'],
            [20.982, 105.785, 300, 'orange', 'Phố Ao Sen (Khu ăn uống sầm uất)'],
            [20.990, 105.805, 450, 'orange', 'Khu Công Nghiệp Thanh Xuân (Khói bụi, ồn ào)'],
            [20.965, 105.770, 350, 'red', 'Khu Xa La (Đông dân cư, kẹt xe giờ cao điểm)'],
            [20.970, 105.790, 300, 'orange', 'Đường Chiến Thắng (Chợ tự phát, đông đúc)']
        ];

        noiseData.forEach(d => {
            const circle = L.circle([d[0], d[1]], {
                color: d[3],
                fillColor: d[3],
                fillOpacity: 0.3,
                radius: d[2],
                weight: 2
            }).addTo(map).bindPopup("<b>Cảnh báo:</b><br>" + d[4]);
            heatmapLayers.push(circle);
        });
    } else {
        btn.style.background = '';
        btn.style.color = '';
        heatmapLayers.forEach(l => map.removeLayer(l));
        heatmapLayers = [];
    }
}

function handleUserChat() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    input.value = '';

    const body = document.getElementById('chat-body');
    body.innerHTML += `<div class="msg user" style="margin-left:auto; text-align:right;">${text}</div>`;

    const typingId = 'typing-' + Date.now();
    body.innerHTML += `<div id="${typingId}" class="msg bot typing"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();

        let response = "";
        const lowerText = text.toLowerCase();

        if (lowerText.includes('chào') || lowerText.includes('hello')) {
            response = "Chào bạn! 👋 Mình là AI của My Rentplace. Mình có thể giúp gì cho bạn hôm nay?";
        } else if (lowerText.includes('lừa đảo') || lowerText.includes('cò mồi') || lowerText.includes('sợ mất')) {
            response = "Bạn đừng lo nhé! My Rentplace có hệ thống <b>Tick Xanh</b> đã được xác thực bởi Hội Sinh Viên, cùng tính năng <b>Cọc Trung Gian (Escrow)</b> giúp bảo vệ 100% tiền cọc của bạn. Hãy yên tâm tìm phòng!";
        } else if (lowerText.includes('rẻ') || lowerText.includes('dưới 2 triệu') || lowerText.includes('< 2 triệu')) {
            response = "Mình tìm thấy <b>5 phòng</b> đạt Tick Xanh có giá dưới 2 triệu quanh PTIT. Bạn có muốn mình hiển thị lên bản đồ không? <br><br><button class='btn-outline' style='margin-top:5px; font-size:0.8rem;' onclick='scrollToAndFilter(&quot;cheap&quot;)'>Lọc phòng &lt; 2.5 triệu</button>";
        } else if (lowerText.includes('hợp đồng') || lowerText.includes('điện nước')) {
            response = "My Rentplace hỗ trợ công cụ <b>AI Đọc Hợp Đồng</b>, giúp bạn phát hiện ngay các điều khoản bất lợi (như giá điện cắt cổ hay phạt cọc). Bạn hãy bấm vào nút đọc hợp đồng ở phần Chi tiết phòng nhé.";
        } else if (lowerText.includes('ồn') || lowerText.includes('an ninh')) {
            response = "Chuyện nhỏ! Bạn hãy bật tính năng <b>Bản đồ ồn ào</b> ở góc phải bản đồ để xem các khu vực thường xuyên bị kẹt xe hoặc gần chợ nhé.";
        } else {
            fetch('https://api.adviceslip.com/advice')
                .then(res => res.json())
                .then(data => {
                    const advice = data.slip.advice;
                    body.innerHTML += `<div class="msg bot">Mình chưa hiểu ý bạn lắm về phòng trọ. Nhưng nhân tiện, mình tặng bạn một câu châm ngôn ngẫu nhiên từ API nhé: <br><br><i>"${advice}"</i> 🌟</div>`;
                    body.scrollTop = body.scrollHeight;
                })
                .catch(() => {
                    body.innerHTML += `<div class="msg bot">Xin lỗi, hệ thống AI đang học hỏi nên chưa hiểu rõ ý bạn. Bạn thử dùng các từ khóa như: <b>phòng rẻ</b>, <b>lừa đảo</b>, <b>hợp đồng</b> nhé!</div>`;
                    body.scrollTop = body.scrollHeight;
                });
            return;
        }

        body.innerHTML += `<div class="msg bot">${response}</div>`;
        body.scrollTop = body.scrollHeight;
    }, 1200);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const input = document.getElementById('chat-input');
        if (input) {
            input.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') handleUserChat();
            });
        }
    }, 500);
});
