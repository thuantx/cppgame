import { Lesson } from '../types';

export interface TheoryContent {
  concept: string;
  explanation: string;
  codeExample: string;
  proTip: string;
}

export const ACADEMY_THEORIES: Record<string, TheoryContent> = {
  L1_1: {
    concept: "Dòng chảy std::cout & Khởi tạo biến lưu trữ",
    explanation: `Trong đại lục C++, std::cout (Character Output) là dòng chảy thần chú dùng để xuất thông tin ra thế giới bên ngoài (màn hình). Nó nằm trong file tiêu đề <iostream>.
    
Để lưu trữ dữ liệu (như lượng vàng nhận từ quái thú), dũng sĩ cần kiến tạo các "Hội Chứa Linh Hồn" - định danh là Biến. Mỗi biến có một kiểu dữ liệu cố định, ví dụ kiểu int để chứa các số nguyên (như 150 đồng vàng).

Cú pháp khai báo và khởi tạo trong C++ hiện đại (C++11 trở lên) khuyên dùng dấu ngoặc nhọn { } (được gọi là Uniform Initialization / Direct list initialization) để tránh tự động ép kiểu hẹp mất dữ liệu, hoặc sử dụng toán tử gán kép '=' truyền thống.`,
    codeExample: `#include <iostream>

int main() {
    // Khai báo biến gold chứa số lượng vàng khởi đầu
    int gold { 150 }; // Cách viết hiện đại tinh giản
    
    // Xuất thông tin lên dòng chảy cout
    std::cout << "Toi dang co " << gold << " dong vang." << std::endl;
    return 0;
}`,
    proTip: "Luôn đặt dấu chấm phẩy ';' ở cuối mỗi mệnh lệnh phép thuật để trình biên dịch hiểu được kết thúc câu pháp cú!"
  },
  L1_2: {
    concept: "Thu nhận dòng năng lượng std::cin",
    explanation: `Trái ngược với std::cout dòng chảy hướng ngoại, std::cin (Character Input) là pháp khí thu nhận hành động từ thế giới loài người nạp qua phím gõ để truyền thẳng vào Biến bộ nhớ của bạn.
    
Cú pháp dòng nạp sử dụng toán tử lấy luồng '>>' (đầu nhọn chỉ về phía Biến nhận dòng năng lượng), ngược hoàn toàn so với toán tử đẩy luồng '<<' của std::cout. Khi vận hành cin, bộ đệm console sẽ tạm dừng hoạt động chờ người dùng truyền dữ liệu rồi mới đi tiếp hành trình.`,
    codeExample: `#include <iostream>

int main() {
    int mana;
    // Chờ người dùng nhập năng lượng tinh linh từ bàn phím
    std::cin >> mana;
    
    std::cout << "Nang luong tinh linh hien tai: " << mana << std::endl;
    return 0;
}`,
    proTip: "std::cin phân tích các khoảng trắng, tab, hoặc dòng mới dưới dạng ký tự phân tách dữ liệu. Hãy chú ý khi nhập chuỗi ký tự dài!"
  },
  L2_1: {
    concept: "Ma Trận Tái Sử Dụng: Hàm Tự Thiết Kế (Functions)",
    explanation: `Hàm (Function) là toán quy đóng gói một nhóm câu lệnh liên tục để thực hiện một ma pháp cụ thể. Nhờ có Hàm, dũng sĩ có thể dễ dàng tái triệu hồi phép lực ở nhiều nơi khác nhau mà không phải chép lặp code.

Mỗi Hàm sở hữu:
1. Kiểu dữ liệu trả về (Return Type): Loại quả ngọt ma thuật trả về sau cuộc chiến (VD: int, double, hoặc void nếu không trả về gì).
2. Tên hàm (Function Name): Pháp danh dùng để triệu gọi.
3. Danh sách tham số (Parameters): Năng lượng truyền dịch từ bên ngoài vào bên trong lõi hàm.
4. Thân hàm (Function Body): Nơi thực thi mệnh lệnh.

*Lưu ý cốt tủy:* Trình biên dịch đọc từ trên xuống dưới. Vì vậy dũng sĩ phải khai báo Nguyên mẫu Hàm (Function Prototype/Declaration) trước hàm main() để ghi nhận sự tồn tại của Hàm đó, trước khi viết Định nghĩa Hàm (Function Definition) chi tiết phía dưới.`,
    codeExample: `#include <iostream>

// Nguyên mẫu hàm (Thông báo với Compiler là phép thuật này tồn tại)
int HoiMau(int currentHp, int healAmount); 

int main() {
    int hp = 45;
    // Triệu gọi pháp thuật hồi máu
    hp = HoiMau(hp, 30);
    std::cout << "Mau sau khi hoi: " << hp << std::endl; 
    return 0;
}

// Định nghĩa chi tiết hành vi của phép thuật
int HoiMau(int currentHp, int healAmount) {
    return currentHp + healAmount; // Trả về tổng trị lượng máu
}`,
    proTip: "Tham số truyền vào hàm chỉ là bản sao giá trị (Pass-by-value) trừ khi bạn dùng tham chiếu (&) để kết nối trực tiếp biến gốc!"
  },
  L2_2: {
    concept: "Chung Chi Phép Thuật: Định vị bằng Kiểu dữ liệu số thực (double)",
    explanation: `Không phải mọi đại lượng trong thế giới RPG đều là số nguyên tròn trịa. Tỉ số chí mạng sát thương nhân gấp 2.5 lần, hay tọa độ thần hành đều cần những giá trị có phần thập phân lẻ xác thực.
    
Trong đại lục C++, kiểu số thực thực thi chính xác cao nhất là double (độ lớn 8 byte bộ nhớ, biểu đạt từ 15-17 số nghĩa chữ số chính xác thập phân). Tránh dùng kiểu float (chỉ có 4 byte) trừ khi bộ nhớ cực kỳ khan hiếm vì float dễ bị sai số làm tròn trong các phép toán sát thương nhạy cảm.`,
    codeExample: `#include <iostream>

int main() {
    // Định nghĩa chỉ số bạo kích sát thương lẻ bằng double
    double critMultiplier = 2.5;
    
    std::cout << "Super critical: " << critMultiplier << std::endl;
    return 0;
}`,
    proTip: "Khi viết các hằng số thực trong code, máy mặc nhiên hiểu đó là kiểu 'double'. Ví dụ, hằng số '2.5' luôn mặc định là double!"
  },
  L3_1: {
    concept: "Ma Trận Lỗi ngữ nghĩa (Semantic Errors)",
    explanation: `Trình biên dịch có thể phát hiện được Lỗi Cú Pháp (Syntax Errors) ngăn chương trình biên dịch. Nhưng hiểm họa đáng sợ nhất với mọi hiệp sĩ là Lỗi Ngữ Nghĩa (Semantic Errors).
    
Chương trình biên dịch hoàn toàn trơn tru không báo lỗi nào, nhưng khi chạy thực tế kết quả lại sai lệch hoàn toàn so với thiết kế (ví dụ: đáng lẽ nhân sát thương thì phép tính lại thành cộng, hay đi nhầm hướng di chuyển). Để khắc chế thần chú lỗi này, bạn cần dọn dẹp các toán tử bị đặt lệch hướng trong mã nguồn.`,
    codeExample: `#include <iostream>

int main() {
    int base = 40;
    int modifier = 3;
    
    // SAI LẦM NGỮ NGHĨA: Đáng lẽ nhân sát thương bạo kích thì viết nhầm thành cộng (+)
    // int damage = base + modifier;
    
    // TĨNH HÓA SỬA LỖI: Chuyển về đúng phép toán nhân (*)
    int damage = base * modifier;
    
    std::cout << "Sat thuong hien tai: " << damage << std::endl;
    return 0;
}`,
    proTip: "Luôn viết kiểm thử (Unit test) hoặc in log kiểm nghiệm giá trị các bước trung gian để phát hiện lỗi ngữ nghĩa nhanh chóng!"
  },
  L3_2: {
    concept: "Thiết Lập Khiên Cản: Ngoại lệ try-catch & lệnh throw",
    explanation: `Khi vận hành những phép thuật phức tạp đầy hung hiểm, các rủi ro hệ thống bất ngờ có thể xảy ra bất cứ lúc nào (như cạn kiệt bình Mana giữa chừng, chia cho số 0, hoặc tràn vùng nhớ). Nếu không kiểm soát, game sẽ crash lập tức, hủy diệt trải nghiệm của lính mới.

C++ cung cấp bộ khiên cản Ngoại lệ (Exception Handling):
1. Khối try: Bao bọc vùng mật mã có khả năng phát sinh hiểm họa.
2. Lệnh throw: Quăng ra tín hiệu cảnh báo/đối tượng lỗi khi điều kiện xấu xảy ra.
3. Khối catch: Đón đầu tín hiệu lỗi được ném ra để xử lý an toàn thay vì sập nát toàn diện.`,
    codeExample: `#include <iostream>
#include <string>

int main() {
    int manaPoint = 0;
    
    try {
        if (manaPoint == 0) {
            // Quăng ngoại lệ kiểu chuỗi
            throw std::string("Can kiet Mana!");
        }
        std::cout << "Niem chu thanh cong!" << std::endl;
    }
    catch (const std::string& errorMsg) {
        // Đón nhận lỗi an toàn và in thông báo cứu hộ
        std::cout << "Phat hien loi ma phap: " << errorMsg << std::endl;
    }
    
    return 0;
}`,
    proTip: "Nên bắt ngoại lệ bằng tham chiếu hằng (const Type&) để tránh chi phí sao chép đối tượng lỗi không cần thiết!"
  },
  L8_1: {
    concept: "Mạch Truyền Logic Rẽ Nhánh: Cấu trúc if-else",
    explanation: `Mọi cuộc hành trình vĩ đại đều đứng trước ngã rẽ cuộc đời. Cấu trúc điều kiện rẽ nhánh if-else cho phép dũng sĩ chỉ dẫn chương trình rẽ hướng đi dựa trên kết quả biểu thức logic (Đúng - true hoặc Sai - false).
    
Nếu điều kiện trong khối if thỏa mãn, chương trình thực hiện các lệnh trong if và bỏ qua else. Ngược lại, nếu biểu thức logic sai, khối code trong else sẽ được khởi phát thực thi.`,
    codeExample: `#include <iostream>

int main() {
    int level = 3;
    
    // Kiểm tra điều kiện đẳng cấp anh hùng
    if (level < 5) {
        std::cout << "Dung lai va rut lui!" << std::endl;
    } else {
        std::cout << "Tien len chien dau!" << std::endl;
    }
    
    return 0;
}`,
    proTip: "Hãy gom các điều kiện phức tạp thành các biến bool tự giải nghĩa (ví dụ: bool isWeak = level < 5) để mã nguồn sáng tỏ dễ đọc hơn!"
  },
  L8_2: {
    concept: "Xúc Xắc Định Mệnh: Thuật Toán Ngẫu Nhiên mt19937",
    explanation: `Trong RPG game, cơ hội rớt bảo đao hoàng kim hay tỉ lệ né chiêu đều cần một nguồn tạo số ngẫu nhiên thực sự chất lượng. C++ trước đây dùng hàm \`rand()\` nhưng thuật toán của nó rất yếu và dễ bị suy đoán trùng lặp.
    
C++11 mang đến thư viện tiêu chuẩn <random> với động cơ sinh số ngẫu nhiên lừng danh Mersenne Twister mã hiệu std::mt19937. Đây là động cơ sinh số giả ngẫu nhiên có độ dài chu kỳ cực lớn (2^19937 - 1) bảo đảm chất lượng phân phối đồng đều siêu đẳng. 

Để khởi chạy mt19937, chúng ta nạp hạt giống (seed) lấy từ thiết bị phần cứng thật thông qua std::random_device.`,
    codeExample: `#include <iostream>
#include <random> // Thư viện sinh ngẫu nhiên hiện đại

int main() {
    // 1. Tạo thiết bị nạp hạt giống phần cứng
    std::random_device rd; 
    
    // 2. Khởi tạo xúc xắc mt19937 nạp hạt giống rd()
    std::mt19937 generator(rd()); 
    
    std::cout << "Kich hoat thiet bi ngau nhien." << std::endl;
    return 0;
}`,
    proTip: "Hãy tránh việc khởi tạo đi khởi tạo lại đối tượng mt19937 trong vòng lặp! Hãy tạo nó một lần duy nhất rồi tái sử dụng để đạt hiệu năng tối đa."
  },
  L12_1: {
    concept: "Khoa Học Địa Chỉ RAM: Con Trỏ (Pointers) và Giải tham chiếu",
    explanation: `Mọi biến số khai báo đều được cấp phát định chế tại một ô nhớ vật lý xác định trên thanh RAM máy tính. Con Trỏ (Pointer) là biến đặc thù không chứa giá trị thông thường mà lưu địa chỉ ô nhớ vật lý của biến khác.
    
Cú pháp:
- Phép lấy địa chỉ '&': Toán tử đặt trước tên biến để tìm ra tọa độ vật lý của biến đó trong RAM.
- Khai báo con trỏ: Thêm dấu '*' vào kiểu dữ liệu (Ví dụ: int* ptr dùng để chỉ tới một biến int).
- Giải tham chiếu '*': Đặt dấu sao trước biến con trỏ để khai phóng giá trị cốt lõi nằm bên trong căn hộ địa chỉ mà con trỏ đang trỏ tới.`,
    codeExample: `#include <iostream>

int main() {
    int hp = 95;
    
    // Khai báo con trỏ ptr lưu địa chỉ vùng nhớ của biến hp
    int* ptr = &hp; 
    
    // Giải tham chiếu *ptr thu về trị thực của hp gián tiếp
    std::cout << "Linh hon chi diem: " << *ptr << std::endl;
    return 0;
}`,
    proTip: "Luôn khởi tạo con trỏ bằng giá trị 'nullptr' nếu chưa trỏ vào đâu để tránh biến con trỏ dọn rác lung tung phá hỏng hệ thống bộ nhớ!"
  },
  L12_2: {
    concept: "Bản Pháp Bảo Co Giãn: std::vector",
    explanation: `Mảng truyền thống trong C++ có nhược điểm chí mạng là kích cỡ cố định từ lúc tạo dựng, không thể co giãn. Nếu dũng sĩ lượm thêm ngọc bảo lúc hòm đồ đã đầy, mảng sẽ bị tràn gãy bộ nhớ cực nguy hiểm.
    
std::vector là cứu tinh lý thú đến từ Thư viện Tiêu chuẩn STL. Vector hoạt động như chiếc túi không gian vô tận tự động nới rộng hoặc thót nhỏ kích cỡ động khi bạn nạp thêm vật phẩm vào bằng hàm push_back(), quản lý mảng động bên dưới một cách an toàn tự rụng rác khi ra khỏi tầm vực.`,
    codeExample: `#include <iostream>
#include <vector> // Thư viện mảng động co giãn

int main() {
    // Khởi tạo vector chứa các số nguyên sát thương khí cụ
    std::vector<int> inventory;
    
    // Thêm các chỉ số sát thương vào cuối túi
    inventory.push_back(15);
    inventory.push_back(40);
    
    std::cout << "Tui phap bao co: " << inventory.size() << " mon do." << std::endl;
    return 0;
}`,
    proTip: "Để tối ưu hiệu năng và tránh việc vector tự cấp phát lại vùng nhớ liên tục khi phình to, hãy dùng hàm reserve() nếu đã biết trước sức chứa ước lượng!"
  },
  L14_1: {
    concept: "Bảo Hộ Thú Triệu Hồi: Thiết kế Lớp (Class) & Hàm dựng (Constructor)",
    explanation: `Lập trình Hướng đối tượng (OOP) cho phép dũng sĩ tạc tạo ra các "Bản vẽ Ma Pháp" gọi là Class đại diện cho thực thể đời thực. Một Class tích hợp:
- Thuộc tính (Member Variables): Các thuộc tính nội tại của thực thể.
- Phương thức (Member Functions): Các hành vi thực thể có thể thi triển.

Cổng Bảo hộ dữ liệu (Encapsulation):
- private: Khóa kín thuộc tính quan trọng chỉ cho phép nội bộ Class truy xuất, cản ma khí bóp méo giá trị linh tinh bên ngoài.
- public: Mở cổng giao dịch cho bên ngoài triệu gọi các kỹ năng tương tác.

Hàm dựng (Constructor): Hàm đặc biệt trùng tên với Class được triệu gọi tự động ban sơ khi dũng sĩ lập thệ tạo mới một thực thể đối tượng. Cú pháp khởi tạo nhanh thành viên (Member initializer list) ví dụ: 'ThuNuoi(int power) : sucManh(power) {}' là cách viết hiện đại và khuyến nghị cao nhất.`,
    codeExample: `#include <iostream>

class ThuNuoi {
private:
    int sucManh; // Khóa kín tăng độ an toàn cho RPG vật thể
    
public:
    // Hàm dựng nạp giá trị ban đầu dùng Member Initializer List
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
    proTip: "Luôn ưu tiên sử dụng Member Initializer List trong Constructor của Class vì nó giúp bỏ qua bước khởi tạo mặc định trung gian, tối ưu tốc độ CPU!"
  },
  L14_2: {
    concept: "Truyền Thuyết Thần Thú: Đa hình Kế Thừa (OOP Inheritance)",
    explanation: `Kế thừa (Inheritance) là đỉnh cao phép thuật OOP giúp một Class con (Derived Class) hấp thụ toàn bộ di sản thuộc tính và kỹ năng từ Class cha (Base Class), đồng thời thăng hoa nạp thêm các tuyệt kỹ mới cho riêng mình mà không cần viết lại mã từ đầu.
    
Cú pháp kế thừa an toàn bảo hộ phạm vi trong C++: 'class ThanThu : public ThuNuoi' để kế thừa dạng công khai (đa số trường hợp).`,
    codeExample: `#include <iostream>

class ThuNuoi {
protected:
    int sucManh; // Con cháu có thể kế thừa truy cập trực tiếp
public:
    ThuNuoi(int power) : sucManh(power) {}
    void Attack() {
        std::cout << "Beast tan cong: " << sucManh << " damage!" << std::endl;
    }
};

// Thần Thú kế thừa dũng mãnh từ ThuNuoi cha
class ThanThu : public ThuNuoi {
public:
    ThanThu(int power) : ThuNuoi(power) {} // Gọi hàm dựng cha để gán hp
    
    void PhunLua() {
        std::cout << "Phun lua huy diet ke dich!" << std::endl;
    }
};

int main() {
    ThanThu dragon(500);
    dragon.Attack();   // Sử dụng kỹ năng kế thừa từ cha
    dragon.PhunLua();  // Sử dụng chiêu thức thăng hoa riêng biệt
    return 0;
}`,
    proTip: "Khi dùng kế thừa, hãy dùng từ khóa 'protected' thay cho 'private' ở Class cha nếu bạn muốn các Class con kế thừa được quyền truy cập trực tiếp các nhân tố lưu trữ đó!"
  }
};
