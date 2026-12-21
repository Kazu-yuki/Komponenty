interface WyszukiwanieSamochodowProps {
    szukany: string;
    onSzukaj: (tekst: string) => void;
}

function WyszukiwanieSamochodow({ szukany, onSzukaj }: WyszukiwanieSamochodowProps) {
    return (
        <div className="wyszukiwanie-samochodow">
            <input type="text" placeholder="Wyszukaj samochód" value={szukany} onChange={(e) => onSzukaj(e.target.value)}/>
        </div>
    );
}

export default WyszukiwanieSamochodow;
