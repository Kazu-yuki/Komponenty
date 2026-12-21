interface FiltrowanieSamochodowProps {
    wybranyStatus: string;
    onFiltruj: (status: string) => void;
}

function FiltrowanieSamochodow({ wybranyStatus, onFiltruj }: FiltrowanieSamochodowProps) {
    return (
        <select className="filtrowanie-statusu" value={wybranyStatus} onChange={(e) => onFiltruj(e.target.value)}>
            <option value="wszystkie">Wszystkie statusy</option>
            <option value="dostępny">Dostępny</option>
            <option value="zarezerwowany">Zarezerwowany</option>
            <option value="sprzedany">Sprzedany</option>
        </select>
    );
}

export default FiltrowanieSamochodow;
