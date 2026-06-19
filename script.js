function checkArmstrong() {
    let num = document.getElementById("number").value;
    let originalNum = num;
    let sum = 0;
    let digits = num.length;

    let temp = parseInt(num);

    while (temp > 0) {
        let digit = temp % 10;
        sum += digit ** digits;
        temp = Math.floor(temp / 10);
    }

    if (sum == originalNum) {
        document.getElementById("result").innerHTML =
            originalNum + " is an Armstrong Number";
    } else {
        document.getElementById("result").innerHTML =
            originalNum + " is not an Armstrong Number";
    }
}