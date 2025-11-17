
var values = "FHROIUOUJFIJ647490jdldkfuudjlkjjh@!#$%&*(&%$$&"
var passsword = ""
for (let i = 0; i < 12; i++) {
    randomNum = Math.floor(Math.random() * values.length)
    passsword = passsword + values[randomNum]
}
console.log(passsword);
