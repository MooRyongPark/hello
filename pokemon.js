const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const pokemon = require('pokemon');
const XLSX = require('xlsx');

const pokemonList = pokemon.all('ko');

if (pokemonList.length < 300) {
  throw new Error(`포켓몬 목록이 300마리보다 적습니다: ${pokemonList.length}마리`);
}

const shuffledPokemon = pokemonList.map((name, index) => ({
  id: index + 1,
  name
}));

for (let index = shuffledPokemon.length - 1; index > 0; index -= 1) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [shuffledPokemon[index], shuffledPokemon[randomIndex]] = [
    shuffledPokemon[randomIndex],
    shuffledPokemon[index]
  ];
}

const selectedPokemon = shuffledPokemon.slice(0, 300);
const folderPath = path.join(os.homedir(), 'Desktop', '포켓몬리스트');
const filePath = path.join(folderPath, '포켓몬 랜덤 300마리.xlsx');
const worksheet = XLSX.utils.aoa_to_sheet([
  ['순번', '도감 번호', '포켓몬 이름'],
  ...selectedPokemon.map((item, index) => [index + 1, item.id, item.name])
]);
worksheet['!cols'] = [{ wch: 8 }, { wch: 14 }, { wch: 24 }];

const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, '포켓몬 300마리');

fs.mkdirSync(folderPath, { recursive: true });
XLSX.writeFile(workbook, filePath);

console.log(`무작위 포켓몬 ${selectedPokemon.length}마리를 저장했습니다: ${filePath}`);