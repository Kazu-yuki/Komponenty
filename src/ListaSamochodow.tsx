import type { Samochod } from './types/Samochod';
import KartaSamochodu from './KartaSamochodu';

interface ListaSamochodowProps {
    samochody: Samochod[];
    onEdytuj: (id: number) => void;
    onUsun: (id: number) => void;
    szczegolySamochodu: number | null;
    onWyswietlSzczegoly: (id: number) => void;
}

function ListaSamochodow({samochody, onEdytuj, onUsun, szczegolySamochodu, onWyswietlSzczegoly}: ListaSamochodowProps) {
    return (
        <div>
            {samochody.map((samochod) => (
                <KartaSamochodu key={samochod.id} samochod={samochod} onEdytuj={onEdytuj} onUsun={onUsun} wyswietlenieSzczegolow={szczegolySamochodu === samochod.id} onWyswietlSzczegoly={onWyswietlSzczegoly}
                />
            ))}
        </div>
    );
}

export default ListaSamochodow;
