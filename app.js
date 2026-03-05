let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
let dom = ["com", "es"]

for (let i = 0; i < adj.length; i++) {
    for (let j = 0; j < pronoun.length; j++) {
        for (let k = 0; k < noun.length; k++) {
            for (let l = 0 ;l< dom.length; l++)
            console.log(pronoun[j] + adj[i] + noun[k] + "." + dom[l]);
        }
    }
}