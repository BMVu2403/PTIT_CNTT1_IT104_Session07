export{};

class Account {
    id: number;
    userName: string;
    password: string;
    isLogin: boolean;
    role: string;

    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    login(): void {
        console.log(`${this.userName} đăng nhập...`);
        this.isLogin = true;
    }

    logout(): void {
        if (this.isLogin) {
            console.log(`${this.userName} đã đăng xuất.`);
            this.isLogin = false;
        } else {
            console.log(`${this.userName} chưa đăng nhập.`);
        }
    }
}

class userAcc extends Account {
    status: "active" | "banned";

    constructor(id: number, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`${this.userName} đăng nhập thành công.`);
        } else {
            console.log(`Tài khoản ${this.userName} đã bị khóa.`);
        }
    }
}

class adminAcc extends Account {
    banUser(user: userAcc): void {
        user.status = "banned";
        console.log(`Người dùng ${user.userName} đã bị cấm.`);
    }
}

let user1 = new userAcc(1, "UserA", "123456", "user", "active");
user1.login();

let admin = new adminAcc(100, "Admin1", "admin123", "admin");
admin.login();

admin.banUser(user1);

user1.login();
