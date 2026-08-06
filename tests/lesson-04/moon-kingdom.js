const characters = [
    {name: "An", level: 1, health: 100},
    {name: "Anh", level: 10, health: 1000},
    {name: "Hoa", level: 11, health: 2000},
    {name: "Binh", level: 13, health: 300}
    ];
// const charactersPowerUp = characters.map(chars => ({
//     name: chars.name.toUpperCase(),
//     level: chars.level * 2,
//     health: chars.health * 3
// }));

function createCharacters(characters) {
    return characters
    .map(chars => ({
        name: chars.name.toUpperCase(),
        level: chars.level * 2,
        health: chars.health * 3
    }));

}
const charactersPowerUp = createCharacters(characters);
console.log(charactersPowerUp);

const possibleWinners = characters.filter(chars => chars.health > 1000);
console.log(possibleWinners);



const players = [
    {name: "Mario", score: 1000},
    {name: "Luigi", score: 900},
    {name: "Peach", score: 850},
    {name: "Yoshi", score: 800},
    {name: "Phong", score: 500},  
];
// //Sắp xếp từ cao đến thấp
// players.sort((a, b) => b.score - a.score); 
// //Thêm huy chương
// const medals = ["🥇", "🥈", "🥉"];
// players.forEach((player, index) => {
//     const rank = index + 1;
//     const medal = index < 3 ? medals[index] : " ";
// console.log(`${medal} ${rank}. ${player.name} - ${player.score}pts`);
// });

function displayRanking(players) {
    //Sắp xếp từ cao đến thấp
const sortplayers = [...players].sort((a, b) => b.score - a.score); 
//Thêm huy chương
const medals = ["🥇", "🥈", "🥉"];
sortplayers.forEach((player, index) => {
    const rank = index + 1;
    const medal = index < 3 ? medals[index] : " ";
console.log(`${medal} ${rank}. ${player.name} - ${player.score}pts`);
});
}
displayRanking(players);


