class Acount {
    id:number;
    userName:string;
    password:string;
    isLogin:boolean;
    role:string;

    constructor(id:number,userName:string,password:string,isLogin:boolean,role:string){
        this.id=id;
        this.userName=userName;
        this.password=password;
        this.isLogin=false; // mac dinh chua dang nhap
        this.role=role;
    }
    login():void{
        console.log("Phương thức để đăng nhập, sẽ được kế thừa và ghi đè trong lớp con");
    }
    logout():void{
        if (this.isLogin) {
            console.log("Đăng xuất thành công.");
            this.isLogin = false;
        } else {
            console.log("Bạn chưa đăng nhập,không thể đăng xuất.");
        }
    }
}

class User extends Acount {
    status:"active"|"banned";

    constructor(id:number,userName:string,password:string,isLogin:boolean,role:string,status:"active"|"banned"){
        super(id,userName,password,isLogin,role);
        this.status=status;
    }
    login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`Người dùng ${this.userName} đã đăng nhập thành công.`);
        } else if (this.status === "banned") {
            console.log(`Tài khoản ${this.userName} đã bị khóa.`);
        }
    }
}

const user1=new User(1,"A","1234",true,"user","active");
user1.login();
user1.logout();