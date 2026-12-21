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
    const [edytowanySamochod, setEdytowanySamochod] = useState<number | null>(null);
    const [szukany, setSzukany] = useState('');
    const [wybranyStatus, setWybranyStatus] = useState('wszystkie');
    const [sortowanie, setSortowanie] = useState('brak');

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

        if (edytowanySamochod !== null) {
            setSamochody(samochody.map((samochod) => samochod.id === edytowanySamochod ? {
                ...samochod, 
                marka: marka,
                model: model,
                rokProdukcji: Number(rokProdukcji),
                przebieg: Number(przebieg),
                cena: Number(cena),
                vin: vin,
                rodzajPaliwa: rodzajPaliwa,
                statusDostepnosci: statusDostepnosci,
                opis: opis
            }: samochod));

            setEdytowanySamochod(null);
            setMarka('');
            setModel('');
            setRokProdukcji('');
            setPrzebieg('');
            setCena('');
            setVin('');
            setRodzajPaliwa('');
            setStatusDostepnosci('dostępny');
            setOpis('');

            return;
        }

        const nowySamochod: Samochod = {
            id: samochody.length > 0 ? Math.max(...samochody.map((samochod) => samochod.id)) + 1 : 1,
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
    };

    const edytujSamochod = (id: number) => {
        const samochod = samochody.find((s) => s.id === id);

        if (samochod) {
            setEdytowanySamochod(id);
            setMarka(samochod.marka);
            setModel(samochod.model);
            setRokProdukcji(String(samochod.rokProdukcji));
            setPrzebieg(String(samochod.przebieg));
            setCena(String(samochod.cena));
            setVin(samochod.vin);
            setRodzajPaliwa(samochod.rodzajPaliwa);
            setStatusDostepnosci(samochod.statusDostepnosci);
            setOpis(samochod.opis);
            setBlad('');
        }
    };

    const usunSamochod = (id: number) => {
        if (edytowanySamochod === id) {
            setEdytowanySamochod(null);
            setMarka('');
            setModel('');
            setRokProdukcji('');
            setPrzebieg('');
            setCena('');
            setVin('');
            setRodzajPaliwa('');
            setStatusDostepnosci('dostępny');
            setOpis('');
            setBlad('');
        }
        setSamochody(samochody.filter((samochod) => samochod.id !== id));
    }

    const wyszukiwanieFiltrowanie = samochody.filter((samochod) => (samochod.marka.toUpperCase().includes(szukany.toUpperCase()) || samochod.model.toUpperCase().includes(szukany.toUpperCase())) && (wybranyStatus === 'wszystkie' || samochod.statusDostepnosci === wybranyStatus));

    const posortowaneSamochody = [...wyszukiwanieFiltrowanie];
    if (sortowanie === 'cena-rosnaco') {
        posortowaneSamochody.sort((a, b) => a.cena - b.cena);
    }
    else if (sortowanie === 'cena-malejaco') {
        posortowaneSamochody.sort((a, b) => b.cena - a.cena);
    } 
    else if (sortowanie === 'rokProdukcji-rosnaco') {
        posortowaneSamochody.sort((a, b) => a.rokProdukcji - b.rokProdukcji);
    }
    else if (sortowanie === 'rokProdukcji-malejaco') {
        posortowaneSamochody.sort((a, b) => b.rokProdukcji - a.rokProdukcji);
    }

    return (
        <div>
            <h2>Oferta samochodów</h2>

            <div className="wyszukiwanie-samochodow">
                <input type="text" placeholder="Wyszukaj samochód" value={szukany} onChange={(e) => setSzukany(e.target.value)}/>
            </div>

            <select className="filtrowanie-statusu" value={wybranyStatus} onChange={(e) => setWybranyStatus(e.target.value)}>
                <option value="wszystkie">Wszystkie statusy</option>
                <option value="dostępny">Dostępny</option>
                <option value="zarezerwowany">Zarezerwowany</option>
                <option value="sprzedany">Sprzedany</option>
            </select>

            <select className="filtrowanie-statusu" value={sortowanie} onChange={(e) => setSortowanie(e.target.value)}>
                <option value="brak">Domyślna kolejność</option>
                <option value="cena-rosnaco">Cena rosnąco</option>
                <option value="cena-malejaco">Cena malejąco</option>
                <option value="rokProdukcji-rosnaco">Rok produkcji rosnąco</option>
                <option value="rokProdukcji-malejaco">Rok produkcji malejąco</option>
            </select>

            <form className="formularz-samochodu">
                <h3>{edytowanySamochod !== null ? 'Edytuj samochód' : 'Dodaj samochód'}</h3>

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

                <button className="przycisk-dodaj" type="button" onClick={dodajSamochod}>{edytowanySamochod !== null ? 'Zapisz zmiany' : 'Dodaj samochód'}</button>
            </form>


            {posortowaneSamochody.map((samochod) => (
                <div key={samochod.id} className="karta-samochodu">
                    <h3>{samochod.marka} {samochod.model}</h3>
                    <p>Rok produkcji: {samochod.rokProdukcji}</p>
                    <p>Przebieg: {samochod.przebieg} km</p>
                    <p>Cena: {samochod.cena} zł</p>
                    <p>Status: {samochod.statusDostepnosci}</p>
                    <button className="przycisk-edytuj" onClick={() => edytujSamochod(samochod.id)}>Edytuj</button>
                    <button className="przycisk-usun" onClick={() => usunSamochod(samochod.id)}>Usuń</button>
                </div>
            ))}
        </div>
    )
}

export default OfertaSamochodow;
