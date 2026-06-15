const student = {
firstName: 'Alice',
lastName: 'Johnson',
age: 20,
grades: [88, 92, 79],
isEnrolled: true};
console.log(student);
student.email = 'hawash@example.com';
console.log(student.email);
student.age = 21;
student.isEnrolled = false;
console.log(student);
delete student.lastName;
console.log(student);
console.log(student.firstName);
console.log(student['email']);
for (let key in student) {
console.log(key , student[key])};
const {firstName, email} = student;
console.log(firstName, email);
const contact = {
['phone_' + firstName]: '055-123-4567'};
console.log(contact);
const address = { street: 'Main St', city: 'Hebron', zip: '12345' };
const newstudent = { ...student, ...address };
console.log(newstudent);