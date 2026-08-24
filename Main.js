let StudentForm = document.getElementById("StudentForm");
let displaySection = document.getElementById("displaySection");

let arr = []

function display()
{
    displaySection.innerHTML = "";
    for(let i of arr)
    {
        displaySection.innerHTML+=`
            <div class = 'student-card'>
                <img src = '${i.avatar}'/>
                <h2>${i.name}</h2>
                <p>${i.age} | ${i.class}</p>
            </div>
        `
    }
}


function fun(e)
{
    e.preventDefault();
    let data = {
        name:e.target[0].value,
        avatar:e.target[1].value,
        age:e.target[2].value,
        class:e.target[3].value,
    }
    arr.push(data)
    display()
}



StudentForm.addEventListener("submit",fun);