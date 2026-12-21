import { useState, useEffect } from 'react';
import type { Samochod, StatusDostepnosci } from './types/Samochod';

interface FormularzSamochoduProps {
    samochodDoEdycji: Samochod | null;
    onZapisz: (samochod: Omit<Samochod, 'id'>) => void;
}

function FormularzSamochodu({ samochodDoEdycji, onZapisz }: FormularzSamochoduProps) {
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

    useEffect(() => {
        if (samochodDoEdycji !== null) {
            setMarka(samochodDoEdycji.marka);
            setModel(samochodDoEdycji.model);
            setRokProdukcji(String(samochodDoEdycji.rokProdukcji));
            setPrzebieg(String(samochodDoEdycji.przebieg));
            setCena(String(samochodDoEdycji.cena));
            setVin(samochodDoEdycji.vin);
            setRodzajPaliwa(samochodDoEdycji.rodzajPaliwa);
            setStatusDostepnosci(samochodDoEdycji.statusDostepnosci);
            setOpis(samochodDoEdycji.opis);
            setBlad('');
        }
        else {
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
    }, [samochodDoEdycji]);


    const dodajSamochod = () => {
        if (!marka.trim() || !model.trim() || !rokProdukcji || !przebieg || !cena || !vin.trim() || !rodzajPaliwa.trim() || !opis.trim()) {
            setBlad('Aby dodać nowy samochód najpierw uzupełnij wszystkie pola');
            return;
        }

        const aktualnyRok = new Date().getFullYear();
        const rok = Number(rokProdukcji);
        const km = Number(przebieg);
        const kwota = Number(cena);
        const numerVin = vin.trim();

        if (!Number.isInteger(rok) || rok <= 0 || rok > aktualnyRok) {
            setBlad('Podaj poprawny rok produkcji');
            return;
        }

        if (!Number.isInteger(km) || km < 0) {
            setBlad('Przebieg musi być liczbą całkowitą większą lub równą 0');
            return;
        }

        if (!Number.isFinite(kwota) || kwota <= 0) {
            setBlad('Cena samochodu musi być większa od 0');
            return;
        }

        if (numerVin.length !== 17) {
            setBlad('Numer VIN samochodu musi składać się z dokładnie 17 znaków');
            return;
        }
        setBlad('');

        const nowySamochod: Omit<Samochod, 'id'> = {
            marka: marka.trim(),
            model: model.trim(),
            rokProdukcji: rok,
            przebieg: km,
            cena: kwota,
            vin: numerVin,
            rodzajPaliwa: rodzajPaliwa.trim(),
            statusDostepnosci: statusDostepnosci,
            opis: opis.trim()
        };

        onZapisz(nowySamochod);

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

    return (
        <form className="formularz-samochodu">
            <h3>{samochodDoEdycji !== null ? 'Edytuj samochód' : 'Dodaj samochód'}</h3>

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

            <button className="przycisk-dodaj" type="button" onClick={dodajSamochod}>
                {samochodDoEdycji !== null ? 'Zapisz zmiany' : 'Dodaj samochód'}
            </button>
        </form>
    );
}

export default FormularzSamochodu;
