import { useState } from 'react';
import type { Samochod } from './types/Samochod';
import FormularzSamochodu from './FormularzSamochodu';
import ListaSamochodow from './ListaSamochodow';
import WyszukiwanieSamochodow from './WyszukiwanieSamochodow';
import FiltrowanieSamochodow from './FiltrowanieSamochodow';
import SortowanieSamochodow from './SortowanieSamochodow';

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

    const [edytowanySamochod, setEdytowanySamochod] = useState<Samochod | null>(null);
    const [szukany, setSzukany] = useState('');
    const [wybranyStatus, setWybranyStatus] = useState('wszystkie');
    const [sortowanie, setSortowanie] = useState('brak');
    const [szczegolySamochodu, setSzczegolySamochodu] = useState<number | null>(null);

    const zapiszSamochod = (nowySamochod: Omit<Samochod, 'id'>) => {
        if (edytowanySamochod !== null) {
            setSamochody(samochody.map((samochod) => samochod.id === edytowanySamochod.id ? {
                ...samochod,
                ...nowySamochod
            } : samochod));
            setEdytowanySamochod(null);
            return;
        }

        const samochod: Samochod = {
            id: samochody.length > 0 ? Math.max(...samochody.map((samochod) => samochod.id)) + 1 : 1,
            ...nowySamochod
        };
        setSamochody([...samochody, samochod]);
    };

    const edytujSamochod = (id: number) => {
        const samochod = samochody.find((s) => s.id === id);
        if (samochod) {
            setEdytowanySamochod(samochod);
        }
    };

    const usunSamochod = (id: number) => {
        if (edytowanySamochod !== null && edytowanySamochod.id === id) {
            setEdytowanySamochod(null);
        }
        setSamochody(samochody.filter((samochod) => samochod.id !== id));
    };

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

            <WyszukiwanieSamochodow szukany={szukany} onSzukaj={setSzukany}/>
            <FiltrowanieSamochodow wybranyStatus={wybranyStatus} onFiltruj={setWybranyStatus}/>
            <SortowanieSamochodow sortowanie={sortowanie} onSortuj={setSortowanie}/>
            <FormularzSamochodu samochodDoEdycji={edytowanySamochod} onZapisz={zapiszSamochod}/>
            <ListaSamochodow samochody={posortowaneSamochody} onEdytuj={edytujSamochod} onUsun={usunSamochod} szczegolySamochodu={szczegolySamochodu} onWyswietlSzczegoly={(id) => setSzczegolySamochodu(szczegolySamochodu === id ? null : id)}/>
        </div>
    )
}

export default OfertaSamochodow;
