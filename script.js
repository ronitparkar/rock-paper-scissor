let user = prompt("Enter S, P or R. S for scissor, P for paper , R for rock");
let random = Math.floor(Math.random() * 3);
let comp = ["R", "P", "S"][random]

const match = (comp, user) => {
  if (user == comp) {
    return "Match Draw";
  }
  else if (user == "R" && comp == "S") {
    return "You won";
  }
  else if (user == "R" && comp == "P") {
    return "Computer Win";
  }
  else if (user == "S" && comp == "P") {
    return "You won";
  }
  else if (user == "S" && comp == "R") {
    return "Computer Win";
  }
  else if (user == "P" && comp == "R") {
    return "You won";
  }
  else if (user == "P" && comp == "S") {
    return "Computer Win";
  }
}

let result = match(comp, user);

document.write(`CPU: ${comp} <br> USER:${user} <br> The winner is: ${result}`)