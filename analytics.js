let progressCirculars = document.querySelectorAll('.progress-circular');
let btns = document.querySelectorAll('button');
let inputs = document.querySelectorAll('input');
let values = document.querySelectorAll('.value');

let starts = [0, 0, 0, 0]; // Array to store the starting values for each chart

btns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        let start = starts[index]; // Get the starting value for the specific chart

        let progress = setInterval(() => {
            if (start < inputs[index].value) {
                start++;
                progressEND();
            } else {
                start--;
                progressEND();
            }

            function progressEND() {
                values[index].textContent = `${start}%`;
                progressCirculars[index].style.background = `conic-gradient(rgb(33, 128, 253) ${start * 3.6}deg, #ededed 0deg)`;
                if (start == inputs[index].value) {
                    clearInterval(progress);
                    inputs[index].value = "";
                }
            }
        }, 50);
    });
});


