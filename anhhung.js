
let name = "Nguyễn Minh Đăng";
let mssv = 87243020288;

document.write(
    "Tôi tên là " + name +
    " – MSSV: " + mssv +
    " sẽ quyết tâm trở thành 1 anh hùng JS"
);

let level = 1;
let xp = 0;
let skillPoint = 5;

level++;

xp = 150 * (level - 1) + 200;
skillPoint = skillPoint + xp / 10;

document.write("<br>" + name + " sẽ là Anh Hùng Javascript!");
document.write("<br>Cấp độ hiện tại của bạn là " + level);

let strength = 0.6 * skillPoint + 0.1 * xp;
let agility = 0.2 * skillPoint + 0.2 * xp;
let intel = 0.2 * skillPoint + 10 * level;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>Chỉ số agility của bạn là " + agility);
document.write("<br>Chỉ số intel của bạn là " + intel);

document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp 3! XP +200");

xp = xp + 200;

let newName = prompt("Bạn tên gì?", "");

if (name == newName) {
    console.log("Ghi log: Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
    intel += 5;
} else {
    console.log("Ghi log: Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
    intel -= 5;
}

let luachon = prompt(
    "Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn"
);

let phancap = "";

switch (luachon) {
    case "a":
        phancap = "Chiến Binh";
        strength += 15;
        agility -= 10;
        intel -= 5;
        break;

    case "b":
        phancap = "Sát Thủ";
        strength -= 15;
        agility += 10;
        intel += 5;
        break;

    case "c":
        phancap = "Thợ Săn";
        strength -= 15;
        intel += 15;
        break;

    default:
        phancap = "Chưa chọn phân cấp hợp lệ";
        break;
}

document.write("<br>Phân cấp của bạn: " + phancap);

document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp 4! XP +700");

xp = xp + 700;

document.write("<br>XP hiện tại: " + xp);
document.write("<br>Strength: " + strength);
document.write("<br>Agility: " + agility);
document.write("<br>Intel: " + intel);
