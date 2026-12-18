import {
  BrowserModule,
  Component,
  IonApp,
  IonRouterOutlet,
  IonicModule,
  IonicRouteStrategy,
  NgModule,
  PreloadAllModules,
  RouteReuseStrategy,
  RouterModule,
  platformBrowser,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart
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

// src/app/app.component.ts
var _AppComponent = class _AppComponent {
  constructor() {
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: false, decls: 2, vars: 0, template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-app");
    \u0275\u0275element(1, "ion-router-outlet");
    \u0275\u0275elementEnd();
  }
}, dependencies: [IonApp, IonRouterOutlet], styles: ["\n/*# sourceMappingURL=app.component.css.map */"] });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: false, template: "<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>\n", styles: ["/* src/app/app.component.scss */\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 9 });
})();

// src/app/app-routing.module.ts
var routes = [
  {
    path: "home",
    loadChildren: () => import("./chunk-7KAKND4A.js").then((m) => m.HomePageModule)
  },
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full"
  }
];
var _AppRoutingModule = class _AppRoutingModule {
};
_AppRoutingModule.\u0275fac = function AppRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppRoutingModule)();
};
_AppRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppRoutingModule });
_AppRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }), RouterModule] });
var AppRoutingModule = _AppRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [
        RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
      ],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/app.module.ts
var _AppModule = class _AppModule {
};
_AppModule.\u0275fac = function AppModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppModule)();
};
_AppModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [AppComponent] });
_AppModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
], imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule] });
var AppModule = _AppModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppModule, [{
    type: NgModule,
    args: [{
      declarations: [AppComponent],
      imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule],
      providers: [
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
      ],
      bootstrap: [AppComponent]
    }]
  }], null, null);
})();

// src/main.ts
platformBrowser().bootstrapModule(AppModule).catch((err) => console.log(err));
//# debugId=75c04ffb-157b-5534-bc03-17d173d1bbbb
//# sourceMappingURL=main.js.map
