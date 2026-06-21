import { Chapter } from '../types';

export const ALL_CHAPTERS: Chapter[] = [
  {
    id: "ch1",
    chapterNumber: 1,
    title: "Vùng Đất Khởi Nguyên",
    learnCppRef: "Chương 0 & 1 - Getting Started & C++ Basics",
    region: 'kh_nguyen',
    regionName: "Vùng Đất Khởi Nguyên",
    description: "Nhận thanh kiếm tập sự (Cài đặt IDE) và học câu thần chú giao tiếp đầu tiên để trò chuyện với cư dân C++ đại lục.",
    bossName: "Người Gác Cổng Cổ Đại (Sentry Golem)",
    bossHp: 100,
    bossImage: "M 50 15 L 85 50 L 70 85 L 30 85 L 15 50 Z",
    lessons: [
      {
        id: "L1_1",
        title: "Bí kíp Giao Tiếp: Dùng std::cout & Biến",
        concept: "Biến, std::cout, và Khai báo Kiểu dữ liệu cơ bản",
        lore: "Chào mừng lính mới bước chân vào Đại lục C++! Để trò chuyện với cư dân địa phương hoặc ghi chép thông tin vật phẩm trong hành trang, bạn cần thông tỏ phép thuật 'xuất dữ liệu' qua dòng chảy luân chuyển 'cout'. Bạn cũng được thăng cấp để sở hữu 'Hộp Chứa Linh Hồn' (gọi là Biến) dùng để lưu giữ tiền vàng.",
        objective: "Hãy khai báo một biến số nguyên tên là `gold` và gán giá trị bằng 150. Sau đó dùng lệnh `std::cout` để hiển thị dòng chữ: 'Toi dang co 150 dong vang.' kèm theo xuống dòng.",
        codeTemplate: `#include <iostream>

int main() {
    // 1. Khai bao bien kieu so nguyen (int) ten la gold va gan gia tri 150
    
    // 2. Dung std::cout de in ra "Toi dang co [gold] dong vang."
    
    return 0;
}`,
        expectedOutput: "Toi dang co 150 dong vang.",
        standardSolution: `#include <iostream>

int main() {
    int gold = 150;
    std::cout << "Toi dang co " << gold << " dong vang." << std::endl;
    return 0;
}`,
        hints: [
          "Sử dụng kiểu dữ liệu `int` để khai báo biến chứa số nguyên.",
          "Cú pháp xuất dữ liệu: `std::cout << ... << std::endl;`",
          "Hãy giữ nguyên không dấu để hệ thống chấm điểm dễ dàng!"
        ],
        testCases: [
          {
            description: "Chương trình xuất ra chính xác dòng chữ chứa số lượng gold",
            validate: (output) => output.includes("Toi dang co 150 dong vang.")
          }
        ]
      },
      {
        id: "L1_2",
        title: "Lời Thì Thầm Từ Bản Đồ: Học cách dùng std::cin",
        concept: "Nhập dữ liệu với std::cin",
        lore: "Bạn tìm thấy một phiến đá tri thức cổ xưa yêu cầu người đọc nhập vào 'Năng lượng Tinh linh' của bản thân để mở khóa rương báu. Bạn cần dùng phép dẫn nguồn 'cin' để thu nhận xung động từ bàn phím gán trực tiếp vào biến lưu trữ.",
        objective: "Viết đoạn code nhập vào một số nguyên đại diện cho năng lượng tinh linh (mana). Tiếp theo, in ra màn hình kết quả: 'Nang luong tinh linh hien tai: [mana]' để kích hoạt cổng không gian.",
        codeTemplate: `#include <iostream>

int main() {
    int mana;
    // Hãy viết mã nhận dữ liệu từ std::cin gán vào mana
    
    // In ra "Nang luong tinh linh hien tai: " kèm theo mana
    
    return 0;
}`,
        expectedOutput: "Nang luong tinh linh hien tai: 15",
        standardSolution: `#include <iostream>

int main() {
    int mana;
    std::cin >> mana;
    std::cout << "Nang luong tinh linh hien tai: " << mana << std::endl;
    return 0;
}`,
        hints: [
          "Sử dụng `std::cin >> mana;` để dòng dữ liệu nạp vào biến.",
          "Hãy giả định người dùng nhập vào số 15 để test thử!"
        ],
        testCases: [
          {
            input: "15",
            description: "Chạy thử với đầu vào là 15 năng lượng",
            validate: (output) => output.includes("Nang luong tinh linh hien tai: 15")
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q1_1",
        question: "Trong C++, file tiêu đề nào chứa định nghĩa của std::cout và std::cin?",
        options: [
          "<conio.h>",
          "<iostream>",
          "<stdio.h>",
          "<string>"
        ],
        correctAnswer: 1,
        explanation: "Thư viện dòng nhập xuất tiêu chuẩn của C++ nằm trong file <iostream>.",
        damage: 35
      },
      {
        id: "q1_2",
        question: "Cú pháp C++11/14 chuẩn nào dùng để khởi tạo biến trực tiếp (Direct/Uniform Initialization) một cách an toàn nhất?",
        options: [
          "int gold = 100;",
          "int gold(100);",
          "int gold { 100 };",
          "gold = 100;"
        ],
        correctAnswer: 2,
        explanation: "Khởi tạo bằng dấu ngoặc nhọn `{}` (Uniform initialization) ngăn chặn việc chuyển đổi kiểu dữ liệu thu hẹp bất hợp pháp (narrowing conversion), được khuyên dùng nhất từ C++11.",
        damage: 35
      },
      {
        id: "q1_3",
        question: "Trình biên dịch (Compiler) có nhiệm vụ gì chính trong Đại lục C++?",
        options: [
          "Chạy trực tiếp chương trình để người chơi trải nghiệm",
          "Dịch mã nguồn C++ (text) thành mã máy dạng nhị phân (.obj / .o)",
          "Liên kết các thư viện lại với nhau tạo ra file thực thi (.exe)",
          "Kiểm tra bản quyền bản cài đặt Visual Studio Code hoặc Clang"
        ],
        correctAnswer: 1,
        explanation: "Compiler dịch file mã nguồn thành file mã đối tượng (máy). Linker mới là bộ phận liên kết chúng thành file thực thi (.exe/binary hoàn chỉnh).",
        damage: 40
      }
    ]
  },
  {
    id: "ch2",
    chapterNumber: 2,
    title: "Thành Phố Phép Thuật",
    learnCppRef: "Chương 2, 4 & 6 - Functions, Data Types & Operators",
    region: 'magic_city',
    regionName: "Thành Phố Phép Thuật",
    description: "Nơi nghiên cứu cấu trúc ma pháp bậc trung: Tạo ra các phép thuật tái sử dụng dưới dạng Hàm (Functions), định cỡ các bình Mana bằng Kiểu dữ liệu chính xác và tối ưu Sát thương bằng Toán tử.",
    bossName: "Phù Thủy Hắc Ám (Arch-Mage Malakor)",
    bossHp: 200,
    bossImage: "M 50 10 L 90 40 L 75 90 L 25 90 L 10 40 Z",
    lessons: [
      {
        id: "L2_1",
        title: "Tuyệt Kỹ Hồi Máu: Hàm Tự Thiết Kế (Functions)",
        concept: "Hàm tự viết với tham số truyền vào",
        lore: "Đối phó với dã quái hung bạo, bạn cần đóng gói chiêu thức hồi máu. Thay vì viết đi viết lại đoạn cộng điểm mệt mỏi, Thần hội Phép thuật dạy bạn đóng gói quy trình ấy thành một Ma Trận Phục Hồi `HoiMau()`. Hàm này nhận lượng máu cũ và lượng được hồi, trả về tổng số máu sau khi phục hồi.",
        objective: "Viết định nghĩa một hàm mang tên `HoiMau` nhận vào hai số nguyên `currentHp` và `healAmount`, trả về giá trị tổng. Bạn cũng cần nguyên mẫu hàm (function prototype) trước hàm `main` nếu muốn viết định nghĩa phía sau.",
        codeTemplate: `#include <iostream>

// Trình bày nguyên mẫu hàm (declaration) tại đây
int HoiMau(int currentHp, int healAmount);

int main() {
    int hp = 45;
    int recovery = 30;
    
    // Gọi hàm HoiMau với đối số hp và recovery
    int finalHp = HoiMau(hp, recovery);
    
    std::cout << "Mau sau khi hoi: " << finalHp << std::endl;
    return 0;
}

// Viet dinh nghia ham HoiMau tai day
int HoiMau(int currentHp, int healAmount) {
    return currentHp + healAmount;
}`,
        expectedOutput: "Mau sau khi hoi: 75",
        standardSolution: `#include <iostream>

int HoiMau(int currentHp, int healAmount);

int main() {
    int hp = 45;
    int recovery = 30;
    int finalHp = HoiMau(hp, recovery);
    std::cout << "Mau sau khi hoi: " << finalHp << std::endl;
    return 0;
}

int HoiMau(int currentHp, int healAmount) {
    return currentHp + healAmount;
}`,
        hints: [
          "Một hàm gồm: kiểu trả về, tên hàm, danh sách tham số.",
          "Hàm `HoiMau` trả về kiểu `int` và nhận vào 2 tham số kiểu `int`."
        ],
        testCases: [
          {
            description: "Chạy thử xem kết quả máu có đúng bằng 75 khi hồi máu không",
            validate: (output) => output.includes("Mau sau khi hoi: 75")
          }
        ]
      },
      {
        id: "L2_2",
        title: "Đo Lường Sinh Mệnh: Kiểu Dữ Liệu char & double",
        concept: "Kiểu dữ liệu thực double, và ký tự char",
        lore: "Máu của rồng khổng lồ hay sát thương pháp thuật sấm sét có độ lẻ cực cao chứ không nguyên vẹn như tiền vàng. Bạn cần khai phá ma thuật dấu phẩy động `double` và cách thu thập hệ số ký tự bảo hộ (char).",
        objective: "Khai báo biến mức độ sát thương chí mạng `critMultiplier` kiểu `double` bằng `2.5`. Sau đó in ra màn hình 'Sức mạnh chí mạng: [critMultiplier]'.",
        codeTemplate: `#include <iostream>

int main() {
    // Khai báo một biến double tên là critMultiplier gán trị 2.5
    
    // In ra "Super critical: " x critMultiplier
    
    return 0;
}`,
        expectedOutput: "Super critical: 2.5",
        standardSolution: `#include <iostream>

int main() {
    double critMultiplier = 2.5;
    std::cout << "Super critical: " << critMultiplier << std::endl;
    return 0;
}`,
        hints: [
          "Sử dụng kiểu `double` cho các số thập phân có độ chính xác cao.",
          "In ra định dạng chuẩn không có ký tự đặc biệt."
        ],
        testCases: [
          {
            description: "Kiểm tra xuất dữ liệu số thực chính xác",
            validate: (output) => output.includes("Super critical: 2.5")
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q2_1",
        question: "Tại sao chúng ta phải sử dụng Function Prototype (Tiền khai báo hàm) trong C++?",
        options: [
          "Để bắt buộc trình biên dịch chạy hàm đó trước tất cả các hàm khác",
          "Thông báo cho compiler biết về sự tồn tại của hàm trước khi gặp lời gọi hàm ở dòng trên",
          "Nhằm tăng lượng HP cho nhân vật từ xa",
          "Để máy tính cấp sẵn bộ nhớ RAM vô tận"
        ],
        correctAnswer: 1,
        explanation: "Compiler quét từ trên xuống. Nếu gọi hàm trước khi khai báo, nó sẽ báo lỗi 'identifier not found'. Function prototype giải quyết vấn đề này.",
        damage: 60
      },
      {
        id: "q2_2",
        question: "Phép toán chia lấy dư (%) trong C++ yêu cầu các toán hạng phải thuộc kiểu dữ liệu nào?",
        options: [
          "Phải là kiểu số thực (float/double)",
          "Bắt buộc là kiểu số nguyên (integral types như int, char, long)",
          "Phải là kiểu chuỗi ký tự std::string",
          "Kiểu nào cũng được hỗ trợ tự động"
        ],
        correctAnswer: 1,
        explanation: "Toán tử chia lấy dư (%) chỉ hoạt động trên các kiểu số nguyên. Đối với số thực, ta phải dùng hàm std::fmod trong thư viện <cmath>.",
        damage: 70
      },
      {
        id: "q2_3",
        question: "Kích thước của kiểu dữ liệu 'char' trong chuẩn tối thiểu của mọi hệ thống C++ là bao nhiêu byte?",
        options: [
          "1 byte",
          "2 byte",
          "4 byte",
          "8 byte"
        ],
        correctAnswer: 0,
        explanation: "Kiểu 'char' đại diện cho bảng mã ASCII luôn được bảm bảo có dung lượng lưu trữ tối thiểu là 1 byte (8 bits).",
        damage: 70
      }
    ]
  },
  {
    id: "ch3",
    chapterNumber: 3,
    title: "Trạm Xá Gỡ Lỗi",
    learnCppRef: "Chương 3 & 9 - Debugging & Error Handling",
    region: 'debugging_clinic',
    regionName: "Trạm Xá Gỡ Lỗi",
    description: "Nơi các chiến binh nộp lại vũ khí nứt vỡ. Học kỹ thuật theo dõi dòng chảy bộ nhớ, thiết lập Breakpoint ngăn chặn thảm họa sụp đổ vùng nhớ và giải hóa nguyền chú Ngoại lệ (Exception Handling).",
    bossName: "Bóng Ma Thất Bại (Glitch Phantom)",
    bossHp: 180,
    bossImage: "M 50 20 L 80 40 L 70 80 L 30 80 L 20 40 Z",
    lessons: [
      {
        id: "L3_1",
        title: "Kính Kính Hiển Vi Cổ: Dọn Lỗi Ngữ Nghĩa (Semantic Errors)",
        concept: "Debugging và Theo dõi Biến đổi Biến số",
        lore: "Chúng ta viết một đoạn mã cường hóa thanh kiếm tấn công, nhưng quái vật bị chém lại... hồi máu! Đây là lỗi ngữ nghĩa (Semantic Error) - biên dịch chạy không lỗi nhưng tính toán nạp sai quy ước vật lý vũ trụ.",
        objective: "Một thuật toán tính sát thương lỗi cộng dồn dã thú bị nhầm lẫn dấu nhân thành dấu cộng làm giảm 10 lần lực đánh. Sửa đoạn gán biến `damage` thành công thức đúng: `base * modifier` để phục hồi lực đánh.",
        codeTemplate: `#include <iostream>

int main() {
    int base = 40;
    int modifier = 3;
    
    // Đang bị tính sai bằng phép cộng base + modifier
    int damage = base + modifier; 
    
    std::cout << "Sat thuong hien tai: " << damage << std::endl;
    return 0;
}`,
        expectedOutput: "Sat thuong hien tai: 120",
        standardSolution: `#include <iostream>

int main() {
    int base = 40;
    int modifier = 3;
    int damage = base * modifier; // Sua thanh phep nhan dau *
    std::cout << "Sat thuong hien tai: " << damage << std::endl;
    return 0;
}`,
        hints: [
          "Lỗi ngữ nghĩa xảy ra khi logic toán tử viết sai lầm.",
          "Thay dấu cộng (+) thành dấu nhân (*)."
        ],
        testCases: [
          {
            description: "Chỉ số sát thương phải sửa thành 120",
            validate: (output) => output.includes("Sat thuong hien tai: 120")
          }
        ]
      },
      {
        id: "L3_2",
        title: "Ngoại Lệ Địa Ngục: Ma Thuật Kiểm Soát try-catch",
        concept: "Error Handling & Exception (try-catch)",
        lore: "Khi bình thuốc cạn kiệt mà người chơi vẫn cố gắng gọi phép hồi phục, chương trình sẽ crash thảm họa. Bạn được huấn luyện phép bảo vệ 'try-catch' phòng ngự mọi ngoại lực bất thường.",
        objective: "Viết mệnh đề phát hiện lỗi (throw exception). Nếu năng lượng mana bằng 0, hãy quăng ra một lỗi dạng hằng số chuỗi ký tự 'Can kiet Mana!' bằng từ khóa `throw` để hàm catch bắt được thành công.",
        codeTemplate: `#include <iostream>

int main() {
    int manaPoint = 0;
    
    try {
        if (manaPoint == 0) {
            // Nem ra ngoai le kieu const char* "Can kiet Mana!"
            throw "Can kiet Mana!";
        }
        std::cout << "Ban phep thanh cong." << std::endl;
    }
    catch (const char* msg) {
        std::cout << "Phat hien loi ma phap: " << msg << std::endl;
    }
    
    return 0;
}`,
        expectedOutput: "Phat hien loi ma phap: Can kiet Mana!",
        standardSolution: `#include <iostream>

int main() {
    int manaPoint = 0;
    try {
        if (manaPoint == 0) {
            throw "Can kiet Mana!";
        }
        std::cout << "Ban phep thanh cong." << std::endl;
    }
    catch (const char* msg) {
        std::cout << "Phat hien loi ma phap: " << msg << std::endl;
    }
    return 0;
}`,
        hints: [
          "Trong khối `try`, dùng lệnh `throw \"Can kiet Mana!\";`",
          "Catch sẽ nhận chuỗi này qua biến `msg`!"
        ],
        testCases: [
          {
            description: "Kiểm tra xử lý ngoại lệ bắt được lỗi Cạn Kiệt Mana",
            validate: (output) => output.includes("Phat hien loi ma phap: Can kiet Mana!")
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q3_1",
        question: "Cú pháp 'Step Into' khi đang Debug có nghĩa là gì?",
        options: [
          "Bỏ qua dòng lệnh hiện tại và nhảy tới cuối file",
          "Chạy dòng lệnh hiện tại, nếu dòng đó là một hàm, debugger sẽ nhảy vào bên trong hàm đó để debug tiếp",
          "Phá hủy toàn bộ các biến cục bộ ngay lập tức",
          "Biên dịch lại toàn bộ các file thư viện"
        ],
        correctAnswer: 1,
        explanation: "Step Into cho phép ta đi sâu vào cấu trúc bên trong của hàm. Khác với Step Over là chạy qua luôn cả hàm mà không chui vào trong.",
        damage: 60
      },
      {
        id: "q3_2",
        question: "Điều gì xảy ra nếu chương trình C++ quăng ra một ngoại lệ (throw) nhưng không tồn tại bất kỳ khối cát (catch) nào tương thích để đón?",
        options: [
          "Hệ điều hành tự sửa code cho đúng",
          "Chương trình bỏ qua lỗi và chạy tiếp vô hại",
          "Hàm std::terminate() sẽ được kích hoạt để sụp đổ và đóng chương trình lập tức",
          "Năng lượng CPU giảm xuống 0%"
        ],
        correctAnswer: 2,
        explanation: "Exceptions không được bắt sẽ bong bóng lên tới đỉnh Call-Stack, kích hoạt terminate() gây dừng lỗi đột ngột.",
        damage: 60
      },
      {
        id: "q3_3",
        question: "Breakpoints (Điểm dừng) có tác dụng gì chủ yếu trong chế độ Debug?",
        options: [
          "Giúp chương trình chạy nhanh hơn gấp đôi",
          "Tạm dừng việc thực thi chương trình tại dòng được chỉ định để người lập trình kiểm tra giá trị hiện tại của các biến",
          "Tự động phát hiện và xóa dấu chấm phẩy thiếu ở cuối dòng",
          "Ngăn không cho hack hệ thống game"
        ],
        correctAnswer: 1,
        explanation: "Breakpoints tạm thời đóng băng tiến trình máy ảo ở dòng đó để xem trạng thái RAM nội bộ cực độ hữu ích.",
        damage: 60
      }
    ]
  },
  {
    id: "ch8",
    chapterNumber: 8,
    title: "Hầm Ngục Vô Tận",
    learnCppRef: "Chương 8 - Control Flow & Random Numbers",
    region: 'dungeon',
    regionName: "Hầm Ngục Vô Tận",
    description: "Tiến bước rẽ lối rậm rạp. Sử dụng Cấu trúc điều kiện if/else, Vòng lặp liên hồi càn quét quỷ vương và gieo xúc xắc Mersenne Twister định đoạt cơ duyên rơi bảo kiếm.",
    bossName: "Tử Thần Hầm Ngục (Dungeon Lich)",
    bossHp: 300,
    bossImage: "M 50 5 L 95 35 L 75 90 L 25 90 L 5 35 Z",
    lessons: [
      {
        id: "L8_1",
        title: "Ngã Rẽ Sinh Tử: Sử dụng if/else & Vòng lặp",
        concept: "Cấu trúc rẻ nhánh rẽ và lặp for/while trong game",
        lore: "Chúng ta đứng trước sảnh hầm ngục lẩn khuất đầy rẫy bẫy sập. Nếu cấp độ (`level`) của bạn nhỏ hơn 5, bạn bắt buộc phải rút lui qua đường sảnh ngách bên trái. Ngược lại, bạn hiên ngang tiến vào đại sảnh tiêu diệt quái thú.",
        objective: "Viết cấu trúc điều kiện `if-else`. Nếu `level < 5`, in ra 'Dung lai va rut lui!'. Ngược lại, in ra 'Nhanh chong tien vao chiên dau!'.",
        codeTemplate: `#include <iostream>

int main() {
    int level = 3;
    // Viet cau truc re nhanh if-else tai day
    
    return 0;
}`,
        expectedOutput: "Dung lai va rut lui!",
        standardSolution: `#include <iostream>

int main() {
    int level = 3;
    if (level < 5) {
        std::cout << "Dung lai va rut lui!" << std::endl;
    } else {
        std::cout << "Nhanh chong tien vao chiên dau!" << std::endl;
    }
    return 0;
}`,
        hints: [
          "Cú pháp: `if (dieukien) { ... } else { ... }`",
          "Kiểm tra biến `level` đề bài đang đặt sẵn trị bằng 3."
        ],
        testCases: [
          {
            description: "Hệ thống nhận diện đúng thông báo dừng lại rút lui khi cấp nhỏ",
            validate: (output) => output.includes("Dung lai va rut lui!")
          }
        ]
      },
      {
        id: "L8_2",
        title: "Bàn Quay Định Mệnh: Công thức Ngẫu Nhiên mt19937",
        concept: "Mersenne Twister và Sinh số ngẫu nhiên",
        lore: "Để tính khả năng xuất kích bạo kích (critical hit), C++ khuyến nghị cấm dùng phép toán `rand()` cổ điển vì độ ngẫu nhiên quá nghèo nàn và dễ đoán. Ta sử dụng bộ sinh chuyển động Mersenne Twister mã hiệu `std::mt19937` cùng bộ gieo hạt `std::random_device`.",
        objective: "Viết đoạn code hoàn chỉnh khai báo bộ sinh số ngẫu nhiên `std::mt19937`. Gieo hạt bằng đối tượng kích hoạt `std::random_device`. Lấy một số ngẫu nhiên từ bộ sinh đó gán vào kết cục sát thương bạo kích và in kết quả ra có tên: 'Kich hoat thiet bi ngau nhien.'",
        codeTemplate: `#include <iostream>
#include <random> // Thu vien bat buoc dung de gieo so ngau nhien

int main() {
    // 1. Khai bao random_device rd
    std::random_device rd;
    // 2. Khai bao bo sinh so mt19937 tu rd
    std::mt19937 generator(rd());
    
    std::cout << "Kich hoat thiet bi ngau nhien." << std::endl;
    return 0;
}`,
        expectedOutput: "Kich hoat thiet bi ngau nhien.",
        standardSolution: `#include <iostream>
#include <random>

int main() {
    std::random_device rd;
    std::mt19937 generator(rd());
    std::cout << "Kich hoat thiet bi ngau nhien." << std::endl;
    return 0;
}`,
        hints: [
          "Bổ sung `#include <random>` là chìa khóa truy nhập.",
          "Cú pháp mẫu: `std::mt19937 generator(rd());` đã được khởi tạo trong khung code."
        ],
        testCases: [
          {
            description: "Chương trình khởi tạo thành công engine mt19937 hiệu quả",
            validate: (output) => output.includes("Kich hoat thiet bi ngau nhien.")
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q8_1",
        question: "Tại sao hàm sinh số ngẫu nhiên kế thừa từ C cổ điển 'std::rand()' bị coi là không an toàn trong lập trình hiện đại?",
        options: [
          "Nó làm hao hụt HP tàn nhẫn của người chơi",
          "Độ phân rã ngẫu nhiên kém, khoảng giá trị tối đa RAND_MAX nhỏ (chỉ 32767 trên nhiều nền tảng OS)",
          "Nó không thể biên dịch được trên các máy MAC",
          "Nó yêu cầu RAM tối thiểu 16GB để hoạt động"
        ],
        correctAnswer: 1,
        explanation: "std::rand() phân bổ xác suất không đều và dải số tối đa chỉ đạt tới 32767, rất dễ bị khai thác tìm ra quy luật trong các game RPG thực thụ.",
        damage: 100
      },
      {
        id: "q8_2",
        question: "Cú pháp rẽ nhánh nào hoạt động tối ưu nhất khi so sánh một biến số nguyên đơn lẻ với nhiều hằng số khác nhau?",
        options: [
          "Mệnh đề if - else if chồng chất liên hồi",
          "Mệnh đề switch-case kết hợp lệnh break",
          "Vòng lặp do-while lồng ghép",
          "Hàm gọi đệ quy sâu rộng"
        ],
        correctAnswer: 1,
        explanation: "Mệnh đề switch-case tạo ra bảng tra cứu (Jump Table) trực tiếp để nhảy thẳng tới trường hợp so sánh, tối ưu tốc độ CPU hơn rất nhiều so với chuỗi if-else dài dòng.",
        damage: 100
      }
    ]
  },
  {
    id: "ch12",
    chapterNumber: 12,
    title: "Kho Báu Không Gian",
    learnCppRef: "Chương 12 & 16 - Pointers, References & std::vector",
    region: 'space_treasure',
    regionName: "Kho Báu Không Gian",
    description: "Nhận thức chân thực về Kiến trúc Không gian RAM. Nắm bắt ma thuật chỉ điểm Con Trỏ (Pointers) cùng túi chứa bảo khí co dãn std::vector tự nở rộng quy mô không gian lưu trữ vật phẩm vô hạn.",
    bossName: "Người Bảo Hộ Ma Trận (Hyperbolic Void Cube)",
    bossHp: 350,
    bossImage: "M 50 15 L 85 30 L 85 70 L 50 85 L 15 70 L 15 30 Z",
    lessons: [
      {
        id: "L12_1",
        title: "Bí mật Hòm Đồ: Con Trỏ & Địa Chỉ Vật Lý (& và *)",
        concept: "Địa chỉ bộ nhớ và Con trỏ trong C++",
        lore: "Chúng ta không cần mang xách thực thể thanh cự kiếm nặng trĩu bên mình. Ma pháp sư khuyên bạn chỉ cần cất thanh kiếm trong Hầm Kho Lưu Trữ và nắm giữ 'Tấm Thẻ Chỉ Đường' ghi vị trí tọa độ địa lý (Address) của nó.",
        objective: "Khai báo một con trỏ tên là `ptr` trỏ tới địa chỉ của biến sinh mệnh `hp`. Sau đó in ra giá trị sinh mệnh thông qua việc gián tiếp giải tham chiếu con trỏ `*ptr`.",
        codeTemplate: `#include <iostream>

int main() {
    int hp = 95;
    
    // 1. Khai báo con trỏ ptr kiểu int trỏ tới địa chỉ của biến hp
    int* ptr = &hp;
    
    // 2. In giá trị mà ptr trỏ tới bang giai tham chieu: "Linh hon chi diem: [gia_tri]"
    std::cout << "Linh hon chi diem: " << *ptr << std::endl;
    
    return 0;
}`,
        expectedOutput: "Linh hon chi diem: 95",
        standardSolution: `#include <iostream>

int main() {
    int hp = 95;
    int* ptr = &hp;
    std::cout << "Linh hon chi diem: " << *ptr << std::endl;
    return 0;
}`,
        hints: [
          "Toán tử lấy địa chỉ là `&` (ví dụ `&hp`).",
          "Để lấy giá trị tại địa chỉ con trỏ, dùng toán tử giải tham chiếu `*` (ví dụ `*ptr`)."
        ],
        testCases: [
          {
            description: "Chương trình giải tham chiếu thành công ra mức HP hiện tại",
            validate: (output) => output.includes("Linh hon chi diem: 95")
          }
        ]
      },
      {
        id: "L12_2",
        title: "Túi Đồ Vô Tận: std::vector năng động",
        concept: "Sử dụng std::vector để lưu trữ mảng động",
        lore: "Mảng tĩnh `int arr[5]` giới hạn ô chứa. Nếu bạn nhặt món bảo khí thứ 6, rương sẽ vỡ nát. Các thợ rèn cấp cao khuyên dùng `std::vector` - chiếc túi không gian thần bí tự nở phình dung tích khi bạn triệu hồi lệnh `push_back`.",
        objective: "Khai báo một `std::vector<int>` lưu trữ danh sách vàng các rương. Nạp lần lượt sát thương hai món đồ là `15` và `40` vào vector bằng `push_back`. Sau đó, hiển thị kích thước size của túi thông qua hàm `.size()` dưới dạng: 'Tui phap bao co: [size] mon do.'",
        codeTemplate: `#include <iostream>
#include <vector> // Bat buoc khai bao thu vien vector

int main() {
    // 1. Khai bao vector kieu int
    std::vector<int> inventory;
    
    // 2. Them hai muc damage 15 va 40 vao vector bang push_back
    inventory.push_back(15);
    inventory.push_back(40);
    
    // 3. In ra kich thuoc dung luong hien tai
    std::cout << "Tui phap bao co: " << inventory.size() << " mon do." << std::endl;
    return 0;
}`,
        expectedOutput: "Tui phap bao co: 2 mon do.",
        standardSolution: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> inventory;
    inventory.push_back(15);
    inventory.push_back(40);
    std::cout << "Tui phap bao co: " << inventory.size() << " mon do." << std::endl;
    return 0;
}`,
        hints: [
          "Dùng thư viện `#include <vector>`",
          "Kích thước vector được trích xuất từ member `.size()`."
        ],
        testCases: [
          {
            description: "Hệ thống xác minh túi không gian có dung tích bằng 2 khi nạp 2 món đồ",
            validate: (output) => output.includes("Tui phap bao co: 2 mon do.")
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q12_1",
        question: "C++ khuyên dùng từ khóa gì để biểu thị một con trỏ không trỏ tới đâu, thay thế cho hằng số NULL?",
        options: [
          "0",
          "nullptr",
          "void_ptr",
          "nil"
        ],
        correctAnswer: 1,
        explanation: "Từ khóa 'nullptr' được giới thiệu ở C++11 để cung cấp một kiểu dữ liệu con trỏ thực sự, khắc phục lỗi nhập nhèm quá tải hàm của hằng số '0' hoặc 'NULL' vốn dĩ là kiểu số nguyên.",
        damage: 100
      },
      {
        id: "q12_2",
        question: "Sự khác biệt cốt lõi giữa Tham Chiếu (Reference) và Con Trỏ (Pointer) là gì?",
        options: [
          "Tham chiếu có thể gán lại sang biến khác, con trỏ thì không bao giờ thay đổi được địa chỉ",
          "Tham chiếu hoạt động như một bí danh (alias) an toàn của biến gốc, không thể mang giá trị rỗng (null) và không thể gán lại sau khi khởi tạo",
          "Con trỏ không chiếm dụng bộ nhớ RAM còn tham chiếu thì chiếm 100 byte",
          "Không có sự khác biệt, hai khái niệm này hoàn toàn trùng khớp"
        ],
        correctAnswer: 1,
        explanation: "Reference là một bí danh gắn liền cực kỳ an toàn. Nó không thể rỗng, không thể di dời gán lại sang vật khác giống như Pointer.",
        damage: 120
      }
    ]
  },
  {
    id: "ch14",
    chapterNumber: 14,
    title: "Học Viện Triệu Hồi Sư",
    learnCppRef: "Chương 14, 15 & 24 - Classes, Inheritance & OOP",
    region: 'summoner',
    regionName: "Học Viện Triệu Hồi Sư",
    description: "Nhà trường ma pháp đỉnh phong. Thiết kế cốt lõi Thú Triệu Hồi bằng Class, niêm phong yếu huyệt với Encapsulation (Tính đóng gói) và dùng Tính kế thừa (Inheritance) biến rùa con thành Huyền Thoại Quy Vương.",
    bossName: "Thần Khổng Lồ Sáng Tạo (Odin Constructor)",
    bossHp: 500,
    bossImage: "M 50 10 L 95 40 L 80 85 L 20 85 L 5 40 Z",
    lessons: [
      {
        id: "L14_1",
        title: "Tạo Bản Thiết Kế Thú Triệu Hồi (Classes & Encapsulation)",
        concept: "Lớp Class, Constructor và Thuộc tính Private",
        lore: "Chào mừng chiêu sinh Học viện Triệu hồi! Nhiệm vụ tối thượng là kiến tạo sinh vật ảo của riêng mình dựa trên 'Bản vẽ kỹ thuật' - gọi là Class. Bạn cần che chắn chỉ số sức mạnh bên trong bằng lớp màng bọc `private` hòng ngăn kẻ địch suy yếu dã thú ngoài ý muốn.",
        objective: "Hoàn thiện Class `ThuNuoi` có một biến private `sucManh` (int). Hãy viết một hàm tạo (constructor) nhận vào tham số sức mạnh ban đầu và gán cho biến này. Đồng thời viết một thành viên public `void KhoeSucManh()` để in ra kết quả: 'Thu nuoi co luc danh: [sucManh]'.",
        codeTemplate: `#include <iostream>

class ThuNuoi {
private:
    int sucManh;
public:
    // 1. Viết constructor nhận vào int power để khởi tạo sucManh
    ThuNuoi(int power) : sucManh(power) {}
    
    // 2. Hoàn thành hàm công khai hiển thị chỉ số sức mạnh
    void KhoeSucManh() {
        std::cout << "Thu nuoi co luc danh: " << sucManh << std::endl;
    }
};

int main() {
    ThuNuoi beast(75);
    beast.KhoeSucManh();
    return 0;
}`,
        expectedOutput: "Thu nuoi co luc danh: 75",
        standardSolution: `#include <iostream>

class ThuNuoi {
private:
    int sucManh;
public:
    ThuNuoi(int power) : sucManh(power) {}
    void KhoeSucManh() {
        std::cout << "Thu nuoi co luc danh: " << sucManh << std::endl;
    }
};

int main() {
    ThuNuoi beast(75);
    beast.KhoeSucManh();
    return 0;
}`,
        hints: [
          "Sử dụng danh sách khởi tạo thành viên (Member initializer list) `: sucManh(power)` để khởi tạo tối ưu.",
          "Hàm `KhoeSucManh` phải in ra chính xác định dạng mẫu mong đợi."
        ],
        testCases: [
          {
            description: "Thú nuôi triệu hồi có lực đánh bằng 75 ra đời thành công",
            validate: (output) => output.includes("Thu nuoi co luc danh: 75")
          }
        ]
      },
      {
        id: "L14_2",
        title: "Triệu Hồi Thú Biến Dị: Học về Kế Thừa",
        concept: "Kế thừa (Inheritance) trong C++",
        lore: "Chúng ta đã có nền móng của lớp Thú Nuôi thường. Bây giờ, hãy triệu gọi môn học 'Kế Thừa' (Inheritance) nhằm mở rộng năng lực của thú cưng thành lớp 'Thần Thú Thượng Cổ' sở hữu tuyệt kỹ thiêu đốt hoành tráng mà không cần viết lại mã nguồn cũ.",
        objective: "Tạo Class `ThanThu` thừa kế từ lớp `ThuNuoi` bằng từ khóa kế thừa công khai `: public ThuNuoi`. Thần thú sẽ kế thừa constructor và có khả năng phun lửa tối cường.",
        codeTemplate: `#include <iostream>

class ThuNuoi {
protected: // protected cho phép lớp con truy cập thuộc tính
    int sucManh;
public:
    ThuNuoi(int power) : sucManh(power) {}
    void TanCong() {
        std::cout << "Beast tan cong: " << sucManh << " damage!" << std::endl;
    }
};

// 1. Khai báo lớp ThanThu kế thừa public từ lớp ThuNuoi
class ThanThu : public ThuNuoi {
public:
    // Constructor gọi constructor của lớp cha
    ThanThu(int power) : ThuNuoi(power) {}
    
    void PhunLua() {
        std::cout << "Phun lua huy diet ke dich!" << std::endl;
    }
};

int main() {
    ThanThu dragon(500);
    dragon.TanCong();
    dragon.PhunLua();
    return 0;
}`,
        expectedOutput: [
          "Beast tan cong: 500 damage!",
          "Phun lua huy diet ke dich!"
        ],
        standardSolution: `#include <iostream>

class ThuNuoi {
protected:
    int sucManh;
public:
    ThuNuoi(int power) : sucManh(power) {}
    void TanCong() {
        std::cout << "Beast tan cong: " << sucManh << " damage!" << std::endl;
    }
};

class ThanThu : public ThuNuoi {
public:
    ThanThu(int power) : ThuNuoi(power) {}
    void PhunLua() {
        std::cout << "Phun lua huy diet ke dich!" << std::endl;
    }
};

int main() {
    ThanThu dragon(500);
    dragon.TanCong();
    dragon.PhunLua();
    return 0;
}`,
        hints: [
          "Cú pháp kế thừa: `class ThanThu : public ThuNuoi`.",
          "Sử dụng tầm vực thuộc tính `protected` trong lớp cha giúp các lớp thừa kế trực tiếp thao tác biến mà vẫn khóa chặt với bên ngoài."
        ],
        testCases: [
          {
            description: "Thần thú rồng rực cháy xả sát thương 500 và phun lửa tiêu diệt kẻ địch",
            validate: (output) => output.includes("Beast tan cong: 500 damage!") && output.includes("Phun lua huy diet ke dich!")
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q14_1",
        question: "Từ khóa truy cập 'protected' trong Class hoạt động như thế nào?",
        options: [
          "Cho phép tất cả mã nguồn từ bên ngoài truy xuất thoải mái",
          "Chỉ cho phép các hàm thành viên trong Class đó VÀ các lớp con kế thừa từ nó truy xuất",
          "Bảo vệ máy tính tránh bị virus độc hại tấn công",
          "Chỉ cho phép chạy trong môi trường Debug"
        ],
        correctAnswer: 1,
        explanation: "Protected chặn mọi truy vấn từ đối tượng bên ngoài giống private, nhưng lại mở rộng cửa cho các thế hệ con kế thừa (Derived classes) sử dụng tài nguyên cha.",
        damage: 150
      },
      {
        id: "q14_2",
        question: "C++ hỗ trợ tính năng Đa Kế Thừa (Multiple Inheritance). Điều này có nghĩa là gì?",
        options: [
          "Một lớp có thể có nhiều hàm tạo (constructor) nạp chồng",
          "Một lớp con có thể kế thừa hành vi directly từ HAI hoặc NHIỀU lớp cha khác nhau cùng lúc",
          "Triệu hồi sư có thể triệu hồi hàng nghìn con quái thú",
          "Chương trình chạy được trên nhiều hệ điều hành song hành"
        ],
        correctAnswer: 1,
        explanation: "Đa thừa kế tức là một lớp con được rèn đúc nhận gen di truyền từ nhiều hơn một lớp cha, ví dụ: 'class HybridBeast : public Dragon, public Phoenix'.",
        damage: 150
      },
      {
        id: "q14_3",
        question: "Nhằm đạt được tính thiết lập Đa Hình (Polymorphism) linh động, ta cần sử dụng từ khóa gì đứng trước khai báo hàm ở lớp Cha?",
        options: [
          "override",
          "virtual",
          "polymorphic",
          "abstract"
        ],
        correctAnswer: 1,
        explanation: "Từ khóa 'virtual' khai báo hàm ảo của lớp cha cho phép C++ thiết lập cơ chế liên kết động (Dynamic Binding) để gọi đúng hàm của lớp con thông qua con trỏ lớp cha.",
        damage: 200
      }
    ]
  }
];

// Map listing all 28 Chapters of LearnCpp for display inside the roadmap listing
export const ROADMAP_INDEX = [
  { ch: 0, title: "Giới thiệu & IDE", region: "kh_nguyen", desc: "Cách hoạt động của compiler,linker, cài đặt Visual Studio/VSCode" },
  { ch: 1, title: "Cơ bản về C++", region: "kh_nguyen", desc: "Biến, câu lệnh xuất nhập std::cout, std::cin, khởi tạo giá trị" },
  { ch: 2, title: "Hàm & Tệp Tiêu Đề", region: "magic_city", desc: "Học cách viết Hàm, cấu trúc tệp .h, header guards" },
  { ch: 3, title: "Gỡ Lỗi Cơ Bản", region: "debugging_clinic", desc: "Tìm kiếm bug bằng in log, công cụ Watch list, Breakpoint trong IDE" },
  { ch: 4, title: "Kiểu Dữ Liệu Cơ Bản", region: "magic_city", desc: "Khám phá int, double, float, char, bool và ép kiểu static_cast" },
  { ch: 5, title: "Constant & String", region: "magic_city", desc: "Biến hằng const, constexpr, string_view và tối ưu chuỗi" },
  { ch: 6, title: "Toán Tử Cơ Bản", region: "magic_city", desc: "Chia lấy dư, mức ưu tiên toán tử, so sánh luận lý bitwise" },
  { ch: 7, title: "Phạm Vi & Liên Kết", region: "advanced_realms", desc: "Biến local, biến toàn cục static, namespaces, nạp chồng nặc danh" },
  { ch: 8, title: "Dòng Điều Khiển & Số Ngẫu Nhiên", region: "dungeon", desc: "If-else, switch, loops, và thuật toán Mersenne Twister mt19937" },
  { ch: 9, title: "Ngoại Lệ & Lỗi", region: "debugging_clinic", desc: "Cơ chế bắt lỗi nâng cao try-catch, assert và điều ước ngầm định" },
  { ch: 10, title: "Mảng, Chuỗi C cổ điển", region: "space_treasure", desc: "Quản lý mảng tĩnh cơ bản, chuỗi ký tự kết thúc bằng '\\0'" },
  { ch: 11, title: "Tham Chiếu & Lvalue", region: "space_treasure", desc: "Khái niệm vùng nhớ trái lvalue, tham chiếu rvalue, tối ưu bộ nhớ" },
  { ch: 12, title: "Con Trỏ Cơ Bản", region: "space_treasure", desc: "Địa chỉ bộ nhớ, toán tử *, & và thảm họa con trỏ hoang dã dốc" },
  { ch: 13, title: "Kiểu Dữ Liệu Tự Định Nghĩa", region: "summoner", desc: "Cấu trúc Struct, Enum class nâng cao giúp chuẩn hóa dữ liệu" },
  { ch: 14, title: "Lớp & Lập Trình Hướng Đối Tượng", region: "summoner", desc: "Bắt đầu với Class, thuộc tính đóng gói private-public, Constructor" },
  { ch: 15, title: "Thành Viên Hướng Lớp", region: "summoner", desc: "Hàm bạn friend, thành viên tĩnh static member, con trỏ ngầm định 'this'" },
  { ch: 16, title: "Danh Sách Động std::vector", region: "space_treasure", desc: "Mảng co dãn std::vector, dung lượng capacity vs kích thước size, vòng lặp range-based" },
  { ch: 17, title: "Liên Kết Giữa Các Đối Tượng", region: "summoner", desc: "Composition, Aggregation và Association trong mối quan hệ" },
  { ch: 18, title: "Quá Tải Toán Tử", region: "summoner", desc: "Overloading các toán tử +, -, << để thực hiện số học đối tượng" },
  { ch: 19, title: "Quản Lý Bộ Nhớ Động", region: "space_treasure", desc: "Lệnh cấp phát new/delete, Smart Pointers: std::unique_ptr, std::shared_ptr" },
  { ch: 20, title: "Con Trỏ Hàm & Lambda", region: "advanced_realms", desc: "Hàm nặc danh Lambda, std::function, giải thuật C++ standard library" },
  { ch: 21, title: "Mẫu Thiết Kế Templates", region: "advanced_realms", desc: "Lập trình khái quát Generic Programming bậc cao, Class Template, Function Template" },
  { ch: 22, title: "std::string sâu rộng", region: "advanced_realms", desc: "Các thao tác xử lý chuỗi ký tự tiêu chuẩn hiệu suất cao" },
  { ch: 23, title: "Độ Lệch & Chuyển Động Bit", region: "advanced_realms", desc: "Xử lý nhị phân nhạy bén, thanh ghi cờ bitwise flags" },
  { ch: 24, title: "Kế Thừa & Đa Hình Virtual", region: "summoner", desc: "Hàm ảo override, bảng phương thức ảo vtable, đa thừa kế" },
  { ch: 25, title: "Ép Kiểu Đối Tượng", region: "advanced_realms", desc: "Dynamic_cast, static_cast nâng cao, slicing băm rã đối tượng con" },
  { ch: 26, title: "Khuôn Mẫu Hàm Nâng Cao", region: "advanced_realms", desc: "Đặc tả hóa template (Specialization), variadic templates" },
  { ch: 27, title: "Ngoại Lệ Bậc Cao", region: "debugging_clinic", desc: "Rào cản an toàn bộ nhớ khi ném lỗi trong constructor" },
  { ch: 28, title: "Dòng Vào Ra & File", region: "advanced_realms", desc: "Đọc/ghi tệp std::ifstream, std::ofstream, lưu trữ bảng xếp hạng vĩnh cửu" }
];
