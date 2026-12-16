type StatusDostepnosci = 'dostępny' | 'zarezerwowany' | 'sprzedany';

interface Samochod {
    id: number;
    marka: string;
    model: string;
    rokProdukcji: number;
    przebieg: number;
    cena: number;
    vin: string;
    rodzajPaliwa: string;
    statusDostepnosci: StatusDostepnosci;
    opis: string;
}

const samochody: Samochod[] = [
    {
        id: 1,
        marka: 'BMW',
        model: 'X1',
        rokProdukcji: 2023,
        przebieg: 16730,
        cena: 125000,
        vin: '123456789ABCDEFGH',
        rodzajPaliwa: 'Benzyna',
        statusDostepnosci: 'dostępny',
        opis: 'Stan idealny'
    },
    {
        id: 2,
        marka: 'BMW',
        model: 'F30',
        rokProdukcji: 2018,
        przebieg: 220000,
        cena: 55000,
        vin: 'ABCDEFGH123456789',
        rodzajPaliwa: 'Diesel',
        statusDostepnosci: 'zarezerwowany',
        opis: 'Sprawny, lekko uszkodzony'
    }
];

function OfertaSamochodow() {
    return (
        <div>
            <h2>Oferta samochodów</h2>
            {samochody.map((samochod) => (
                <div key={samochod.id} className="karta-samochodu">
                    <h3>{samochod.marka} {samochod.model}</h3>
                    <p>Rok produkcji: {samochod.rokProdukcji}</p>
                    <p>Przebieg: {samochod.przebieg} km</p>
                    <p>Cena: {samochod.cena} zł</p>
                    <p>Status: {samochod.statusDostepnosci}</p>
                </div>
            ))}
        </div>
    )
}

export default OfertaSamochodow;