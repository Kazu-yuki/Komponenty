export type StatusDostepnosci = 'dostępny' | 'zarezerwowany' | 'sprzedany';

export interface Samochod {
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