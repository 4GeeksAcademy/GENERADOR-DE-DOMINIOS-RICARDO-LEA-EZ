let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
let extensions = ['.com', '.net', '.org'];

let lista = document.getElementById("dominios");

for (let p of pronoun) {
  for (let a of adj) {
    for (let n of noun) {
      for (let ext of extensions) {
        let item = document.createElement("li");
        item.textContent = `${p}${a}${n}${ext}`;
        lista.appendChild(item);
      }
    }
  }
}

