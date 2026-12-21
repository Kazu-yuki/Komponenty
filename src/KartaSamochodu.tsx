import type { Samochod } from './types/Samochod';

interface KartaSamochoduProps {
    samochod: Samochod;
    onEdytuj: (id: number) => void;
    onUsun: (id: number) => void;
    wyswietlenieSzczegolow: boolean;
    onWyswietlSzczegoly: (id: number) => void;
}

function KartaSamochodu({ samochod, onEdytuj, onUsun, wyswietlenieSzczegolow, onWyswietlSzczegoly }: KartaSamochoduProps) {
    return (
        <div className="karta-samochodu">
            <h3>{samochod.marka} {samochod.model}</h3>
            <p>Rok produkcji: {samochod.rokProdukcji}</p>
            <p>Przebieg: {samochod.przebieg} km</p>
            <p>Cena: {samochod.cena} zł</p>
            <p>Status: {samochod.statusDostepnosci}</p>

            <button className="przycisk-edytuj" onClick={() => onEdytuj(samochod.id)}>Edytuj</button>
            <button className="przycisk-usun" onClick={() => onUsun(samochod.id)}>Usuń</button>

            <button className="przycisk-szczegoly" onClick={() => onWyswietlSzczegoly(samochod.id)}>
                {wyswietlenieSzczegolow ? 'Ukryj szczegóły' : 'Szczegóły'}
            </button>

            {wyswietlenieSzczegolow && (
                <div className="szczegoly-samochodu">
                    <p>Numer VIN: {samochod.vin}</p>
                    <p>Rodzaj paliwa: {samochod.rodzajPaliwa}</p>
                    <p>Opis: {samochod.opis}</p>
                </div>
            )}
        </div>
    );
}

export default KartaSamochodu;

