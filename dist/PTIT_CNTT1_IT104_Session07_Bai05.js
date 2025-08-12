"use strict";
class Acount {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false; // mac dinh chua dang nhap
        this.role = role;
    }
    login() {
        console.log("Phương thức để đăng nhập, sẽ được kế thừa và ghi đè trong lớp con");
    }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công.");
            this.isLogin = false;
        }
        else {
            console.log("Bạn chưa đăng nhập,không thể đăng xuất.");
        }
    }
}
class User extends Acount {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`Người dùng ${this.userName} đã đăng nhập thành công.`);
        }
        else if (this.status === "banned") {
            console.log(`Tài khoản ${this.userName} đã bị khóa.`);
        }
    }
}
const user1 = new User(1, "A", "1234", true, "user", "active");
user1.login();
user1.logout();
