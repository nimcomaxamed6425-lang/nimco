// 1
student={
    name:"Ali",
    age:20,
    major:"computer science",
    grade:"B"
};
console.log(student)
// 2
car={
    bard:"Toyota",
    model:"corolla",
    color:"blue",
    year:2023
};
console.log(car.bard)
console.log(car.model)
// 3
book={
    title:"The Great Gatsby",
    author:"F. Scott Fitzgerald",
    pages:180,
    genre:"Fiction"
};
console.log(book["title"])
console.log(book["author"])
// 4
student2={
    name:"Ali",
    age:20,
    major:"computer science",
    grade:"B"
};
student2.age=21;
student2.grade="A";
console.log(student2)
// 5
customer={
    name:"hodan",
    phone:"0612345678",
    city:"mogadishu"
};
customer["city"]="hargeisa";;
console.log(customer)
// 6
student3={
    name:"Amina",
    major:"Data science",
};
student3.nationality="somali";
student3["phonenumber"]="0615555555"
console.log(student3)
// 7
student4={
    name:"ahmed",
    age:22,
    major:"Information Technology",
    greet:function(){
        console.log("hello, my name is"+this.name);
    }
};
student4.greet();
// 8
bankAccount={
    holderName:"Mohamed",
    balance:2500,
    showBalance:function(){
        console.log(this.holderName);
        console.log(this.balance)
    }
};
bankAccount.showBalance();
// 9
product={
    name:"laptop",
    price:750,
    quantity:10,
    calculateTotal:function(){
        return this.price*this.quantity
    }
};
product.calculateTotal();
// 10
employee={
    name:"Fatima",
    position:"Developer",
    department:"IT",
    salary:900
};
for(key in employee){
    console.log(key +":"+employee[key]);
}
// 11
student5={
    name:"hassan",
    age:21,
    major:"computer science",
    grade:"A"                
};
console.log(Object.keys(student5))
// 12
student6={
    name:"Maryan",
    age:20,
    major:"Data science",
    grade:"B"
};
console.log(Object.values(student6))
// 13
product2={
    name:"phone",
    price:350,
    category:"Electronics",
    stock:20
};
console.log(Object.entries(product2))
// 14
student7={
    name:"Ahmed",
    age:21,
    major:"computer science",
    courses:["javascript","python","SQL"]
};
console.log(student7.name);
console.log(student7.courses);
// 15
employee2={
    name:"Hodan",
    position:"Data Analyst",
    skills:["python","SQL","Excel","PowerBI"]
};
console.log(employee2.name);
console.log(employee2.skills);
// 16
restaurant={
    name:"Hodan Restaurant",
    location:"mogadishu",
    menu:["Rice","Pasta","Chicken","Fish"]
};
console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[1]);
// 17
student8={
    name:"Amina",
    courses:["statistics","python","machine learning","Database"]
};
student8.courses.push("NLP");
student8.courses[3]="SQL";
console.log(student8);
// 18
student9={
    name:"ABDULLAHI",
    address:{
        city:"mogadishu",
        district:"Hodan",
        street:"makaar"
    }
};
console.log(student9.name);
console.log(student9.address.city);
// 19
customer2={
    namee:"Khadra",
    account:{
        accountNumber:"ACC5001",
        accountType:"Savings",
        balance:3200
    }
};
console.log(customer2.name);
console.log(customer2.account.balance);
// 20
employee3={
    name:"Hassan",
    position:"IT MANAGER",
    contact:{
        phone:"0611122334",
        email:"Hassan@company.com"
    }
};
employee3.contact.phone="0613670123";
console.log(employee3.contact);
// 21
stuDent={
    name:"mohamed",
    studentId:"S001",
    courses:["javascrip","Database","Network"],
    address:{
        city:"mogadishu",
        district:"wadajir"
    }
};
console.log(stuDent.name);
console.log(stuDent.courses[1]);
console.log(stuDent.address.city);
// 22
product3={
    name:"laptop",
    price:900,
    features:["8GB RAM","256GB SSD","Core i5"],
    supplier:{
        name:"SomTech",
        country:"Somalia"
    }
};
console.log(product3.name);
console.log(product3.features);
console.log(product3.supplier.name);
// 23
function Student(name, age, major){
    this.name=name;
    this.age=age;
    this.major=major;
}
studentN=new Student("Ali",20,"Computer science");
studeNT=new Student("Amina",22,"Data science");
console.log(studentN);
console.log(studeNT)
// 24
class cars{ 
  constructor(brad, year){
    this.brad=brad;
    this.year=year;
  }
  showinfo(){
    console.log(this.brad);
    console.log(this.year);
  }
}
car1=new cars("toyota",2022);
car2=new cars("BMW",2024);
car1.showinfo();
car2.showinfo();
// 25
studentJSON=`{"name":"Ahmed","age":21,"major":
"Computer Science","courses":["JavaScript","Python","SQL"]}`;
student= JSON.parse(studentJSON);
console.log(student.name);
console.log(student.courses);
student.university="Jamhuriya University";
updateData=JSON.stringify(student);
console.log(updateData);