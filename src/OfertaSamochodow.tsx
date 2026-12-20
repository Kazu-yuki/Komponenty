import { useState } from 'react';
import type { Samochod, StatusDostepnosci } from './types/Samochod';


function OfertaSamochodow() {
    const [samochody, setSamochody] = useState<Samochod[]>([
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
    ]);

    const [marka, setMarka] = useState('');
    const [model, setModel] = useState('');
    const [rokProdukcji, setRokProdukcji] = useState('');
    const [przebieg, setPrzebieg] = useState('');
    const [cena, setCena] = useState('');
    const [vin, setVin] = useState('');
    const [rodzajPaliwa, setRodzajPaliwa] = useState('');
    const [statusDostepnosci, setStatusDostepnosci] = useState<StatusDostepnosci>('dostępny');
    const [opis, setOpis] = useState('');
    const [blad, setBlad] = useState('');

    const dodajSamochod = () => {
        if (!marka || !model || !rokProdukcji || !przebieg || !cena || !vin || !rodzajPaliwa || !opis)
        {
            setBlad('Aby dodać nowy samochód najpierw uzupełnij wszystkie pola');
            return;
        }
        setBlad('');

        const aktualnyRok = new Date().getFullYear();
        if (Number(rokProdukcji) > aktualnyRok) {
            setBlad('Rok produkcji nie może być z przyszłości');
            return;
        }

        if (Number(przebieg) < 0) {
            setBlad('Przebieg samochodu nie może być liczbą ujemną');
            return;
        }

        if (Number(cena) <= 0) {
            setBlad('Cena samochodu nie może być mniejsza niż 0');
                return;
        }

        if (vin.length !== 17) {
            setBlad('Numer VIN samochodu musi składać się z dokładnie 17 znaków');
            return;
        }

        if (marka && model && rokProdukcji && przebieg && cena && vin && rodzajPaliwa && opis) {
            const nowySamochod: Samochod = {
                id: samochody.length + 1,
                marka: marka,
                model: model,
                rokProdukcji: Number(rokProdukcji),
                przebieg: Number(przebieg),
                cena: Number(cena),
                vin: vin,
                rodzajPaliwa: rodzajPaliwa,
                statusDostepnosci: statusDostepnosci,
                opis: opis
            };
            setSamochody([...samochody, nowySamochod]);

            setMarka('');
            setModel('');
            setRokProdukcji('');
            setPrzebieg('');
            setCena('');
            setVin('');
            setRodzajPaliwa('');
            setStatusDostepnosci('dostępny');
            setOpis('');
        }
    };

    return (
        <div>
            <h2>Oferta samochodów</h2>

            <form className="formularz-samochodu">
                <h3>Dodaj samochód</h3>

                {blad && <p>{blad}</p>}

                <div className="pola-formularza">
                    <div className="pole-formularza">
                        <label>Marka</label>
                        <input type="text" value={marka} onChange={(e) => setMarka(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Model</label>
                        <input type="text" value={model} onChange={(e) => setModel(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Rok produkcji</label>
                        <input type="number" value={rokProdukcji} onChange={(e) => setRokProdukcji(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Przebieg (km)</label>
                        <input type="number" value={przebieg} onChange={(e) => setPrzebieg(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Cena (zł)</label>
                        <input type="number" value={cena} onChange={(e) => setCena(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Numer VIN</label>
                        <input type="text" value={vin} onChange={(e) => setVin(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Rodzaj paliwa</label>
                        <input type="text" value={rodzajPaliwa} onChange={(e) => setRodzajPaliwa(e.target.value)} />
                    </div>

                    <div className="pole-formularza">
                        <label>Status dostępności</label>
                        <select value={statusDostepnosci} onChange={(e) => setStatusDostepnosci(e.target.value as StatusDostepnosci)}>
                            <option value="dostępny">Dostępny</option>
                            <option value="zarezerwowany">Zarezerwowany</option>
                            <option value="sprzedany">Sprzedany</option>
                        </select>
                    </div>

                    <div className="pole-formularza pole-opis">
                        <label>Opis</label>
                        <textarea value={opis} onChange={(e) => setOpis(e.target.value)} />
                    </div>
                </div>

                <button className="przycisk-dodaj" type="button" onClick={dodajSamochod}>Dodaj samochód</button>
            </form>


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