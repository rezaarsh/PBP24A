const library = require('lodash');

const motoGP = [
    {
        circuit: 'Losail',
        location: 'Qatar',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    },
    {
        circuit: 'Autodromo',
        location: 'Argentine',
        winner: {
            firstName: 'Cal',
            lastName: 'Crutchlow',
            country: 'UK'
        }
    },
    {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'Valentino',
            lastName: 'Rossi',
            country: 'Italy'
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    }
];

// .groupBy untuk mengelompokkan data berdasarkan kunci tertentu
const groupedByCountry = library.groupBy(motoGP, 'winner.country');

// Memodifikasi nilai dari setiap properti objek hasil groupBy.
const hasilAkhir = library.mapValues(groupedByCountry, (races, country) => {
    return {
        winningCircuits: races.map(race => ({
            name: `${race.winner.firstName} ${race.winner.lastName}`,
            winLocation: `${race.circuit}, ${race.location}`
        })),
        totalWins: races.length
    };
});

// JSON.stringify() mengubah objek JavaScript (hasilAkhir) menjadi string JSON
console.log(JSON.stringify(hasilAkhir, null, 2));