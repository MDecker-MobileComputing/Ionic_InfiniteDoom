import { Injectable } from '@angular/core';


/**
 * Service, der zufällige schlechte Nachrichten erzeugt.
 */
@Injectable({
  providedIn: 'root'
})
export class NachrichtenService {

  /** Schlimme Ereignisse in alphabetischer Reihenfolge */
  readonly ARRAY_EREIGNIS = [ "Altersarmut",
                              "Amoklauf",
                              "Ausgangs-Sperre",
                              "Ärztemangel",
                              "Ausschreitungen",
                              "Bankrott",
                              "Bildungsnotstand",
                              "Busunfall",
                              "Brandstiftung",
                              "Chemie-Unfall",
                              "Cyberangriff",
                              "Doping-Skandal",
                              "Drogenkriminalität",
                              "Dürre",
                              "Entführung",
                              "Erdbeben",
                              "Erdrutsch",
                              "Erpressung",
                              "Explosion",
                              "Finanzkrise",
                              "Gasexplosion",
                              "Gewaltserie",
                              "Geflügelpest",
                              "Großbrand",
                              "Großschadenslage",
                              "Hausbesetzung",
                              "Handwerkermangel",
                              "Hitzewelle",
                              "Korruption",
                              "Lawine",
                              "Lebensmittelskandal",
                              "Lehrermangel",
                              "Massenkarambolage",
                              "Massenpanik",
                              "Mord",
                              "Ölkatastrophe",
                              "Regierungskrise",
                              "Rinderwahn",
                              "Rohstoffknappheit",
                              "Schiffskollision",
                              "Skandal",
                              "Smog-Alarm",
                              "Studierendenproteste",
                              "Stromausfall",
                              "Tierseuche",
                              "Unwetter",
                              "Überfall",
                              "Überschwemmung",
                              "Wahlmanipulation",
                              "Waldbrand",
                              "Waldsterben",
                              "Wirtschaftskrise",
                              "Vulkanausbruch"
                           ];


  /** Array mit verschiedenen Orten; zuerst die deutschen Bundesländer, dann Nationen. */
  readonly ARRAY_ORT = [ "Baden-Württemberg",
                         "Bayern",
                         "Bremen",
                         "Berlin",
                         "Brandenburg",
                         "Hamburg",
                         "Hessen",
                         "Mecklenburg-Vorpommern",
                         "Niedersachsen",
                         "Nordrhein-Westfalen",
                         "Rheinland-Pfalz",
                         "Saarland",
                         "Sachsen",
                         "Sachsen-Anhalt",
                         "Schleswig-Holstein",
                         "Thüringen",
                         "Albanien", // ab jetzt Nationen
                         "Amerika",
                         "Andorra",
                         "Argentinien",
                         "Armenien",
                         "Belgien",
                         "Bosnien und Herzegowina",
                         "Bulgarien",
                         "China",
                         "Dänemark",
                         "Estland",
                         "Finnland",
                         "Frankreich",
                         "Griechenland",
                         "Irland",
                         "Island",
                         "Italien",
                         "Japan",
                         "Kanada",
                         "Kosovo",
                         "Kroatien",
                         "Lettland",
                         "Liechtenstein",
                         "Litauen",
                         "Luxemburg",
                         "Malta",
                         "Mazedonien",
                         "Moldawien",
                         "Monaco",
                         "Montenegro",
                         "Niederlande",
                         "Norwegen",
                         "Österreich",
                         "Panama",
                         "Polen",
                         "Portugal",
                         "Rumänien",
                         "Russland",
                         "San Marino",
                         "Schweden",
                         "Schweiz",
                         "Serbien",
                         "Singapur",
                         "Slowakei",
                         "Slowenien",
                         "Spanien",
                         "Taiwan",
                         "Tschechien",
                         "Türkei",
                         "Ukraine",
                         "Ungarn",
                         "Vatikanstadt",
                         "Vereinigtes Königreich",
                         "Weißrussland"
                       ];

  /**
   * Konstruktor, schreibt Anzahl der Ereignisse und Orte auf die Konsole.
   */
  constructor() {

    console.log( `Anzahl Ereignisse: ${this.ARRAY_EREIGNIS.length}` );
    console.log( `Anzahl Orte      : ${this.ARRAY_ORT.length}`      );
  }


  /**
   * Erzeugt eine oder mehrere zufällige Nachrichten.
   *
   * @param anzahl Anzahl zu erzeugender Nachrichten, Defaultwert: 1
   *
   * @returns Array mit zufällig erzeugten Nachrichten.
   *          Die Nachrichten entsprechen dem Muster ">Ereignis< in >Ort<",
   *          z.B. "Alterarmut in Bayern".
   */
  public erzeugeNachrichten( anzahl: number = 1 ): string[] {

    const ergebnisArray: string[] = [];

    for ( let i = 0; i < anzahl; i++ ) {

      const zufallsEreignis = this.zufallsAuswahlAusArray( this.ARRAY_EREIGNIS );

      const zufallsOrt = this.zufallsAuswahlAusArray( this.ARRAY_ORT );

      const nachricht = `${zufallsEreignis} in ${zufallsOrt}`;

      ergebnisArray.push( nachricht );
    }

    console.log( `${anzahl} Nachrichten erzeugt:`, anzahl );

    return ergebnisArray;
  }


  /**
   * Methode liefert ein zufälliges Element aus einem Array zurück.
   * 
   * @param array Array aus dem ein zufälliges Element ausgewählt werden soll
   * 
   * @returns Ein zufälliges Element aus dem übergebenen Array 
   */
  private zufallsAuswahlAusArray( array: string[] ): string {

    if ( array.length === 0 ) { return "" };

    const index = Math.floor( Math.random() * array.length );
    return array[ index ];
  }

}
