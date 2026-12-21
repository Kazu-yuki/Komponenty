interface SortowanieSamochodowProps {
    sortowanie: string;
    onSortuj: (sortowanie: string) => void;
}

function SortowanieSamochodow({ sortowanie, onSortuj }: SortowanieSamochodowProps) {
    return (
        <select className="filtrowanie-statusu" value={sortowanie} onChange={(e) => onSortuj(e.target.value)}>
            <option value="brak">Domyślna kolejność</option>
            <option value="cena-rosnaco">Cena rosnąco</option>
            <option value="cena-malejaco">Cena malejąco</option>
            <option value="rokProdukcji-rosnaco">Rok produkcji rosnąco</option>
            <option value="rokProdukcji-malejaco">Rok produkcji malejąco</option>
        </select>
    );
}

export default SortowanieSamochodow;
