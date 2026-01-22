var userAccount = /** @class */ (function () {
    function userAccount(name, email, id) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    userAccount.prototype.getprofile = function () {
        return "Username: ".concat(this.name, ", Email: ").concat(this.email);
    };
    return userAccount;
}());
var acc = new userAccount("Reksa", "reksa@example.com", 1);
console.log("User Account Module Loaded");
var profile = acc.getprofile();
console.log(profile);
