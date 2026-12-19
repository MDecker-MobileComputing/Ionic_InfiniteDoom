import {
  CommonModule,
  Component,
  FormsModule,
  Injectable,
  IonAvatar,
  IonButtons,
  IonContent,
  IonHeader,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgForOf,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-XNH5QB7E.js";
import "./chunk-7KHZWLKH.js";
import "./chunk-QLCAJFCE.js";
import "./chunk-IHOPRB3P.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-T2FIIJIV.js";
import "./chunk-ZMVAGDCU.js";
import "./chunk-VBQC5L3G.js";
import "./chunk-W5EWBYKJ.js";
import "./chunk-PHQPVYV3.js";
import "./chunk-HBKZNCG4.js";
import "./chunk-2CCKQYOY.js";
import "./chunk-AZ3CMDHS.js";
import "./chunk-YIJ2GSG3.js";
import "./chunk-QOS52VVY.js";
import "./chunk-QHYK3LJO.js";
import "./chunk-G5UKHE6E.js";
import "./chunk-2OV6U3YK.js";
import "./chunk-NZ66OLFN.js";
import "./chunk-VW6GZHYU.js";
import "./chunk-FOENDOOK.js";
import "./chunk-PAXKX5KU.js";

// src/app/nachrichten-service.ts
var _NachrichtenService = class _NachrichtenService {
  /**
   * Konstruktor, schreibt Anzahl der Ereignisse und Orte auf die Konsole.
   */
  constructor() {
    this.ARRAY_EREIGNIS = [
      "Altersarmut",
      "Amoklauf",
      "Ausgangs-Sperre",
      "\xC4rztemangel",
      "Ausschreitungen",
      "Bankrott",
      "Bildungsnotstand",
      "Busunfall",
      "Brandstiftung",
      "Chemie-Unfall",
      "Cyberangriff",
      "Doping-Skandal",
      "Drogenkriminalit\xE4t",
      "D\xFCrre",
      "Entf\xFChrung",
      "Erdbeben",
      "Erdrutsch",
      "Erpressung",
      "Explosion",
      "Finanzkrise",
      "Gasexplosion",
      "Gewaltserie",
      "Gefl\xFCgelpest",
      "Gro\xDFbrand",
      "Gro\xDFschadenslage",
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
      "\xD6lkatastrophe",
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
      "\xDCberfall",
      "\xDCberschwemmung",
      "Wahlmanipulation",
      "Waldbrand",
      "Waldsterben",
      "Wirtschaftskrise",
      "Vulkanausbruch"
    ];
    this.ARRAY_ORT = [
      "Baden-W\xFCrttemberg",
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
      "Th\xFCringen",
      "Albanien",
      // ab jetzt Nationen
      "Amerika",
      "Andorra",
      "Argentinien",
      "Armenien",
      "Belgien",
      "Bosnien und Herzegowina",
      "Bulgarien",
      "China",
      "D\xE4nemark",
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
      "\xD6sterreich",
      "Panama",
      "Polen",
      "Portugal",
      "Rum\xE4nien",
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
      "T\xFCrkei",
      "Ukraine",
      "Ungarn",
      "Vatikanstadt",
      "Vereinigtes K\xF6nigreich",
      "Wei\xDFrussland"
    ];
    console.log(`Anzahl Ereignisse: ${this.ARRAY_EREIGNIS.length}`);
    console.log(`Anzahl Orte      : ${this.ARRAY_ORT.length}`);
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
  erzeugeNachrichten(anzahl = 1) {
    const ergebnisArray = [];
    for (let i = 0; i < anzahl; i++) {
      const zufallsEreignis = this.zufallsAuswahlAusArray(this.ARRAY_EREIGNIS);
      const zufallsOrt = this.zufallsAuswahlAusArray(this.ARRAY_ORT);
      const nachricht = `${zufallsEreignis} in ${zufallsOrt}`;
      ergebnisArray.push(nachricht);
    }
    console.log(`${anzahl} Nachrichten erzeugt:`, anzahl);
    return ergebnisArray;
  }
  /**
   * Methode liefert ein zufälliges Element aus einem Array zurück.
   *
   * @param array Array aus dem ein zufälliges Element ausgewählt werden soll
   *
   * @returns Ein zufälliges Element aus dem übergebenen Array
   */
  zufallsAuswahlAusArray(array) {
    if (array.length === 0) {
      return "";
    }
    ;
    const index = Math.floor(Math.random() * array.length);
    return array[index];
  }
};
_NachrichtenService.\u0275fac = function NachrichtenService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _NachrichtenService)();
};
_NachrichtenService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NachrichtenService, factory: _NachrichtenService.\u0275fac, providedIn: "root" });
var NachrichtenService = _NachrichtenService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NachrichtenService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/home/home.page.ts
function HomePage_ion_item_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-avatar", 1);
    \u0275\u0275element(2, "img", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ion-label");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const nachricht_r1 = ctx.$implicit;
    const index_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", "https://picsum.photos/80/80?random=" + index_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(nachricht_r1);
  }
}
var _HomePage = class _HomePage {
  /**
   * Konstruktor für Dependency Injection.
   *
   * @param nachrichtenService Service für Erzeugung von schlechten Nachrichten
   */
  constructor(nachrichtenService) {
    this.nachrichtenService = nachrichtenService;
    this.nachrichtenArray = [];
  }
  /**
   * Lifecycle-Methode, die beim Initialisieren der Seite aufgerufen wird;
   * ruft Methode zum Erzeugen von schlechten Nachrichten auf.
   */
  ngOnInit() {
    this.nachrichtenErzeugen();
  }
  /**
   * Erzeugt weitere neue schlechte Nachrichten und fügt sie dem Member-Array hinzu
   */
  nachrichtenErzeugen() {
    const neueNachrichten = this.nachrichtenService.erzeugeNachrichten(25);
    this.nachrichtenArray.push(...neueNachrichten);
  }
  /**
   * Neue Nachrichten erzeugen, wenn der Nutzer weit genug gescrollt
   * hat, und warten dann eine bestimmte Zeitspanne lang.
   *
   * @param event Event-Objekt des Infinite-Scroll-Events. Wenn das
   *              Laden der neuen Daten abgeschlossen ist, dann muss
   *              die Methode `complete()` aufgerufen werden.
   */
  onIonInfinite(event) {
    const wartezeitMillisekunden = 5e3;
    this.nachrichtenErzeugen();
    setTimeout(() => {
      event.target.complete();
    }, wartezeitMillisekunden);
  }
};
_HomePage.\u0275fac = function HomePage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePage)(\u0275\u0275directiveInject(NachrichtenService));
};
_HomePage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home"]], standalone: false, decls: 12, vars: 4, consts: [[3, "translucent"], ["slot", "start"], [3, "fullscreen"], [4, "ngFor", "ngForOf"], ["threshold", "5%", 3, "ionInfinite"], ["loadingText", "Lade weitere Katastrophenmeldungen ...", "loadingSpinner", "bubbles"], ["alt", "avatar", 3, "src"]], template: function HomePage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-content")(8, "ion-list");
    \u0275\u0275template(9, HomePage_ion_item_9_Template, 5, 2, "ion-item", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ion-infinite-scroll", 4);
    \u0275\u0275listener("ionInfinite", function HomePage_Template_ion_infinite_scroll_ionInfinite_10_listener($event) {
      return ctx.onIonInfinite($event);
    });
    \u0275\u0275element(11, "ion-infinite-scroll-content", 5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Infinite Scrolling (", ctx.nachrichtenArray.length, ")");
    \u0275\u0275advance();
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx.nachrichtenArray);
  }
}, dependencies: [NgForOf, IonAvatar, IonButtons, IonContent, IonHeader, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonMenuButton, IonTitle, IonToolbar], styles: ["\n#container[_ngcontent-%COMP%] {\n  text-align: center;\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 50%;\n  transform: translateY(-50%);\n}\n#container[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 20px;\n  line-height: 26px;\n}\n#container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 22px;\n  color: #8c8c8c;\n  margin: 0;\n}\n#container[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n/*# sourceMappingURL=home.page.css.map */"] });
var HomePage = _HomePage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home", standalone: false, template: `<ion-header [translucent]="true">
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-menu-button></ion-menu-button>
    </ion-buttons>
    <ion-title>Infinite Scrolling ({{nachrichtenArray.length}})</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true">

  <ion-content>

    <ion-list>
      <ion-item *ngFor="let nachricht of nachrichtenArray; let index">
        <ion-avatar slot="start">
          <img [src]="'https://picsum.photos/80/80?random=' + index" alt="avatar" />
        </ion-avatar>
        <ion-label>{{ nachricht }}</ion-label>
      </ion-item>
    </ion-list>

    <ion-infinite-scroll (ionInfinite)="onIonInfinite($event)" threshold="5%">
      <ion-infinite-scroll-content loadingText="Lade weitere Katastrophenmeldungen ..."
                                   loadingSpinner="bubbles">
      </ion-infinite-scroll-content>
    </ion-infinite-scroll>

  </ion-content>

</ion-content>
`, styles: ["/* src/app/home/home.page.scss */\n#container {\n  text-align: center;\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 50%;\n  transform: translateY(-50%);\n}\n#container strong {\n  font-size: 20px;\n  line-height: 26px;\n}\n#container p {\n  font-size: 16px;\n  line-height: 22px;\n  color: #8c8c8c;\n  margin: 0;\n}\n#container a {\n  text-decoration: none;\n}\n/*# sourceMappingURL=home.page.css.map */\n"] }]
  }], () => [{ type: NachrichtenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/home/home.page.ts", lineNumber: 14 });
})();

// src/app/home/home-routing.module.ts
var routes = [
  {
    path: "",
    component: HomePage
  }
];
var _HomePageRoutingModule = class _HomePageRoutingModule {
};
_HomePageRoutingModule.\u0275fac = function HomePageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePageRoutingModule)();
};
_HomePageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HomePageRoutingModule });
_HomePageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var HomePageRoutingModule = _HomePageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/home/home.module.ts
var _HomePageModule = class _HomePageModule {
};
_HomePageModule.\u0275fac = function HomePageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePageModule)();
};
_HomePageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HomePageModule });
_HomePageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  HomePageRoutingModule
] });
var HomePageModule = _HomePageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        HomePageRoutingModule
      ],
      declarations: [HomePage]
    }]
  }], null, null);
})();
export {
  HomePageModule
};
//# debugId=02086a42-6447-503d-bc4c-a9fe734e91e0
//# sourceMappingURL=chunk-RSEVNIYZ.js.map
