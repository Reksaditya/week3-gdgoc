class userAccount {
  readonly id: number;
  name: string;
  email: string;

  constructor(name: string, email: string, id: number) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  getprofile(): string {
    return `Username: ${this.name}, Email: ${this.email}`;
  }
}

const acc = new userAccount("Reksa", "reksa@example.com", 1);
console.log("User Account Module Loaded");
const profile = acc.getprofile();
console.log(profile);