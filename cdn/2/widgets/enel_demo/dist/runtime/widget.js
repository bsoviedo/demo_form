System.register(["jimu-core"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/enel_demo/src/components/ActividadTable.tsx":
/*!*****************************************************************************!*\
  !*** ./your-extensions/widgets/enel_demo/src/components/ActividadTable.tsx ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");

const ActividadTable = ({ rows, onChange, }) => {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { border: "2px solid black" } },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: "grid", gridTemplateColumns: "50px 1fr 1fr 1fr" } }, ["", "Actividad", "Lugar / Instalación", "Procedimientos"].map((h, i) => (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: i, style: {
                backgroundColor: "#d6dce5",
                borderRight: i === 3 ? "none" : "1px solid black",
                borderBottom: "2px solid black",
                textAlign: "center",
                fontWeight: "bold",
                fontSize: 12,
                padding: 4,
            } }, h)))),
        rows.map((r, i) => (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: i, style: {
                display: "grid",
                gridTemplateColumns: "50px 1fr 1fr 1fr",
            } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: Object.assign(Object.assign({}, cell), { display: "flex", alignItems: "center", justifyContent: "center" }) }, i + 1),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: cell },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { value: r.actividad, onChange: (e) => onChange(i, { actividad: e.target.value }), style: inputCellStyle })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: cell },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { value: r.lugar, onChange: (e) => onChange(i, { lugar: e.target.value }), style: inputCellStyle })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: Object.assign(Object.assign({}, cell), { borderRight: "none" }) },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("textarea", { value: r.procedimientos, onChange: (e) => onChange(i, { procedimientos: e.target.value }), style: textareaCellStyle, rows: 1 })))))));
};
const cell = {
    borderRight: "1px solid black",
    borderBottom: "1px solid black",
    minHeight: 26,
    padding: 0,
};
const inputCellStyle = {
    width: "100%",
    height: "100%",
    border: "none",
    outline: "none",
    padding: "4px 6px",
    fontSize: 11,
    background: "transparent",
};
const textareaCellStyle = {
    width: "100%",
    height: "100%",
    border: "none",
    outline: "none",
    resize: "none",
    padding: "4px 6px",
    fontSize: 11,
    background: "transparent",
    overflow: "hidden",
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ActividadTable);


/***/ }),

/***/ "./your-extensions/widgets/enel_demo/src/components/CheckBoxEnel.tsx":
/*!***************************************************************************!*\
  !*** ./your-extensions/widgets/enel_demo/src/components/CheckBoxEnel.tsx ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");

const ChecklistBox = ({ title, options, values, onToggle }) => {
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { border: "2px solid #000" } },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                backgroundColor: "#d6dce5",
                fontWeight: "bold",
                textAlign: "center",
                borderBottom: "2px solid #000",
                padding: "4px 6px",
                fontSize: 12,
            } }, title),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                display: "grid",
                gridTemplateColumns: "1fr 28px",
                borderTop: "1px solid #000",
                borderLeft: "1px solid #000",
            } }, options.map(([key, label]) => {
            const checked = !!(values === null || values === void 0 ? void 0 : values[key]);
            return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.Fragment, { key: key },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { onClick: () => onToggle(key), style: {
                        padding: "4px 6px",
                        fontSize: 11,
                        display: "flex",
                        alignItems: "center",
                        cursor: "pointer",
                        borderRight: "1px solid #000",
                        borderBottom: "1px solid #000",
                        backgroundColor: "#fff",
                    } }, label),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("label", { style: {
                        height: 24,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "stretch",
                        // bordes uniformes
                        borderRight: "1px solid #000",
                        borderBottom: "1px solid #000",
                        backgroundColor: "#fff",
                    } },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { type: "checkbox", checked: checked, onChange: () => onToggle(key), style: {
                            display: "block",
                            width: "100%",
                            height: "100%",
                            margin: 0,
                            cursor: "pointer",
                            appearance: "none",
                            WebkitAppearance: "none",
                            backgroundColor: "#fff",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            backgroundSize: "70%",
                            backgroundImage: checked
                                ? `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='black' d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/></svg>")`
                                : "none",
                        } }))));
        }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ChecklistBox);


/***/ }),

/***/ "./your-extensions/widgets/enel_demo/src/runtime/Picture1.png":
/*!********************************************************************!*\
  !*** ./your-extensions/widgets/enel_demo/src/runtime/Picture1.png ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!******************************************************************!*\
  !*** ./your-extensions/widgets/enel_demo/src/runtime/widget.tsx ***!
  \******************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _Picture1_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Picture1.png */ "./your-extensions/widgets/enel_demo/src/runtime/Picture1.png");
/* harmony import */ var _Picture1_png__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_Picture1_png__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_CheckBoxEnel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/CheckBoxEnel */ "./your-extensions/widgets/enel_demo/src/components/CheckBoxEnel.tsx");
/* harmony import */ var _components_ActividadTable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/ActividadTable */ "./your-extensions/widgets/enel_demo/src/components/ActividadTable.tsx");




const Widget = (props) => {
    const [form, setForm] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState({
        empresaColaboradora: "",
        liderGrupoTecnico: "",
        areaTrabajo: {
            obraCivil: false,
            maniobras: false,
            proximidad: false,
            lineas: false,
            pruebas: false,
            montaje: false,
        },
        unidadOperativa: {
            uoc: false,
            uoat: false,
            uob: false,
            ocr: false,
            om: false,
        },
        fecha: "",
        tipoTrabajo: {
            desenergizada: false,
            energizada: false,
            proximidad: false,
            complejo: false,
        },
        metodoIntervencion: {
            despeje: false,
            arbol: false,
            canasta: false,
        },
        tipoRed: {
            aerea: false,
            subte: false,
            ap: false,
        },
        nivelTension: {
            bt: false,
            mt: false,
            at: false,
        },
    });
    const emit = (next) => {
        setForm(next);
        console.log("FORM =>", next);
    };
    const setText = (key) => (e) => {
        emit(Object.assign(Object.assign({}, form), { [key]: e.target.value }));
    };
    const setArea = (key) => (e) => {
        emit(Object.assign(Object.assign({}, form), { areaTrabajo: Object.assign(Object.assign({}, form.areaTrabajo), { [key]: e.target.checked }) }));
    };
    const setUnidad = (key) => (e) => {
        emit(Object.assign(Object.assign({}, form), { unidadOperativa: Object.assign(Object.assign({}, form.unidadOperativa), { [key]: e.target.checked }) }));
    };
    const [actividadRows, setActividadRows] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState(Array.from({ length: 5 }, () => ({
        actividad: "",
        lugar: "",
        procedimientos: "",
    })));
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: "widget-demo jimu-widget m-0", style: { backgroundColor: "#ffffff" } },
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                display: "grid",
                gridTemplateColumns: "0.4fr 2fr 0.4fr",
                gridTemplateRows: "auto",
                gap: "5px",
                /*     alignItems: "center",
                justifyItems: "stretch", */
                padding: "5px",
                //height: "10%",
            } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                    borderStyle: "solid",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("img", { src: (_Picture1_png__WEBPACK_IMPORTED_MODULE_1___default()), style: { width: "40%", height: "auto" } })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                    borderStyle: "solid",
                    textAlign: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    fontWeight: "bold",
                    backgroundColor: "#c0c0c1",
                } }, "AN\u00C1LISIS DE RIESGOS DE LA OPERACI\u00D3N"),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                    borderStyle: "solid",
                    textAlign: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                } }, "Versi\u00F3n 2 11/07/2025")),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                display: "grid",
                gridTemplateColumns: "0.6fr 0.6fr 1fr 0.6fr 0.6fr",
                gridTemplateRows: "auto",
                gap: "5px",
                /*     alignItems: "center",
                justifyItems: "stretch", */
                padding: "10px",
                height: "10%",
                marginTop: "1%",
            } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", null,
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        border: "1px solid #000",
                        borderBottom: "0px",
                        backgroundColor: "#d6dce5",
                        fontWeight: "bold",
                        textAlign: "center",
                    } }, "Empresa Colaboradora"),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { value: form.empresaColaboradora, onChange: setText("empresaColaboradora"), style: { width: "100%", padding: 6, border: "1px solid #000" } })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", null,
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        border: "1px solid #000",
                        borderBottom: "0px",
                        backgroundColor: "#d6dce5",
                        fontWeight: "bold",
                        textAlign: "center",
                    } },
                    "L\u00EDder Grupo T\u00E9cnico",
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { value: form.liderGrupoTecnico, onChange: setText("liderGrupoTecnico"), style: { width: "100%", padding: 6, border: "1px solid #000" } }))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { fontWeight: "bold" } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        border: "1px solid #000",
                        borderBottom: "0px",
                        backgroundColor: "#d6dce5",
                        fontWeight: "bold",
                        textAlign: "center",
                    } }, "\u00C1rea de Trabajo"),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(6, 1fr 34px)",
                        gap: 0,
                        border: "1px solid #000",
                    } }, [
                    ["obraCivil", "Obra civil"],
                    ["maniobras", "Maniobras"],
                    ["proximidad", "Proximidad"],
                    ["lineas", "Líneas"],
                    ["pruebas", "Pruebas"],
                    ["montaje", "Montaje"],
                ].map(([k, label]) => (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.Fragment, { key: k },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                            borderRight: "1px solid #000",
                            padding: "6px 8px",
                            display: "flex",
                            alignItems: "center",
                            fontSize: 12,
                            whiteSpace: "nowrap",
                        } }, label),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("label", { style: {
                            borderRight: "1px solid #000",
                            display: "flex",
                            alignItems: "stretch",
                            justifyContent: "stretch",
                            width: "100%",
                            height: "100%",
                            cursor: "pointer",
                        } },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { type: "checkbox", checked: form.areaTrabajo[k], onChange: setArea(k), style: {
                                width: "100%",
                                height: "100%",
                                margin: 0,
                                cursor: "pointer",
                                appearance: "none",
                                WebkitAppearance: "none",
                                border: 0,
                                backgroundColor: "#fff",
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "center",
                                backgroundSize: "70%",
                                backgroundImage: form.areaTrabajo[k]
                                    ? `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='black' d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/></svg>")`
                                    : "none",
                            } }))))))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { fontWeight: "bold" } },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        border: "1px solid #000",
                        borderBottom: "0px",
                        backgroundColor: "#d6dce5",
                        fontWeight: "bold",
                        textAlign: "center",
                    } }, "Unidad Operativa"),
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(5, 1fr 34px)",
                        gap: 0,
                        border: "1px solid #000",
                    } }, [
                    ["uoc", "UOC"],
                    ["uoat", "UOAT"],
                    ["uob", "UOB"],
                    ["ocr", "OCR"],
                    ["om", "O&M"],
                ].map(([k, label]) => (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.Fragment, { key: k },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                            borderRight: "1px solid #000",
                            padding: "6px 8px",
                            display: "flex",
                            alignItems: "center",
                            fontSize: 12,
                            whiteSpace: "nowrap",
                        } }, label),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("label", { style: {
                            borderRight: "1px solid #000",
                            display: "flex",
                            alignItems: "stretch",
                            justifyContent: "stretch",
                            width: "100%",
                            height: "100%",
                            cursor: "pointer",
                        } },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { type: "checkbox", checked: form.unidadOperativa[k], onChange: setUnidad(k), style: {
                                width: "100%",
                                height: "100%",
                                margin: 0,
                                cursor: "pointer",
                                appearance: "none",
                                WebkitAppearance: "none",
                                border: 0,
                                backgroundColor: "#fff",
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "center",
                                backgroundSize: "70%",
                                backgroundImage: form.unidadOperativa[k]
                                    ? `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='black' d='M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'/></svg>")`
                                    : "none",
                            } }))))))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", null,
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                        border: "1px solid #000",
                        borderBottom: "0px",
                        backgroundColor: "#d6dce5",
                        fontWeight: "bold",
                        textAlign: "center",
                    } },
                    "Fecha",
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("input", { type: "date", value: form.fecha, onChange: setText("fecha"), style: { width: "100%", padding: 6, border: "1px solid #000" } })))),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                display: "grid",
                gridTemplateColumns: "0.2fr 0.2fr 0.2fr 0.2fr 1.5fr",
                gap: 4,
                marginTop: 10,
            } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_components_CheckBoxEnel__WEBPACK_IMPORTED_MODULE_2__["default"], { title: "Tipo de Trabajo", options: [
                    ["desenergizada", "Desenergizada"],
                    ["energizada", "Energizada"],
                    ["proximidad", "Proximidad"],
                    ["complejo", "Trabajo Complejo"],
                ], values: form.tipoTrabajo, onToggle: (k) => emit(Object.assign(Object.assign({}, form), { tipoTrabajo: Object.assign(Object.assign({}, form.tipoTrabajo), { [k]: !form.tipoTrabajo[k] }) })) }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_components_CheckBoxEnel__WEBPACK_IMPORTED_MODULE_2__["default"], { title: "M\u00E9todo Intervenci\u00F3n", options: [
                    ["despeje", "Despeje"],
                    ["arbol", "Pos. en árbol"],
                    ["canasta", "Carro Canasta"],
                ], values: form.tipoTrabajo, onToggle: (k) => emit(Object.assign(Object.assign({}, form), { tipoTrabajo: Object.assign(Object.assign({}, form.tipoTrabajo), { [k]: !form.tipoTrabajo[k] }) })) }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_components_CheckBoxEnel__WEBPACK_IMPORTED_MODULE_2__["default"], { title: "Tipo Red", options: [
                    ["aerea", "Aérea"],
                    ["subte", "Subte"],
                    ["ap", "AP"],
                ], values: form.tipoTrabajo, onToggle: (k) => emit(Object.assign(Object.assign({}, form), { tipoTrabajo: Object.assign(Object.assign({}, form.tipoTrabajo), { [k]: !form.tipoTrabajo[k] }) })) }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_components_CheckBoxEnel__WEBPACK_IMPORTED_MODULE_2__["default"], { title: "Nivel Tensi\u00F3n", options: [
                    ["bt", "BT"],
                    ["mt", "MT"],
                    ["at", "AT"],
                ], values: form.tipoTrabajo, onToggle: (k) => emit(Object.assign(Object.assign({}, form), { tipoTrabajo: Object.assign(Object.assign({}, form.tipoTrabajo), { [k]: !form.tipoTrabajo[k] }) })) }),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(_components_ActividadTable__WEBPACK_IMPORTED_MODULE_3__["default"], { rows: actividadRows, onChange: (index, patch) => setActividadRows((prev) => prev.map((row, i) => (i === index ? Object.assign(Object.assign({}, row), patch) : row))) }),
            ";")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9lbmVsX2RlbW8vZGlzdC9ydW50aW1lL3dpZGdldC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQWtDO0FBSWxDLE1BQU0sY0FBYyxHQUFHLENBQUMsRUFDdEIsSUFBSSxFQUNKLFFBQVEsR0FJVCxFQUFFLEVBQUU7SUFDSCxPQUFPLENBQ0wsb0VBQUssS0FBSyxFQUFFLEVBQUUsTUFBTSxFQUFFLGlCQUFpQixFQUFFO1FBRXZDLG9FQUFLLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsbUJBQW1CLEVBQUUsa0JBQWtCLEVBQUUsSUFDckUsQ0FBQyxFQUFFLEVBQUUsV0FBVyxFQUFFLHFCQUFxQixFQUFFLGdCQUFnQixDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FDeEUsb0VBQ0UsR0FBRyxFQUFFLENBQUMsRUFDTixLQUFLLEVBQUU7Z0JBQ0wsZUFBZSxFQUFFLFNBQVM7Z0JBQzFCLFdBQVcsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLGlCQUFpQjtnQkFDakQsWUFBWSxFQUFFLGlCQUFpQjtnQkFDL0IsU0FBUyxFQUFFLFFBQVE7Z0JBQ25CLFVBQVUsRUFBRSxNQUFNO2dCQUNsQixRQUFRLEVBQUUsRUFBRTtnQkFDWixPQUFPLEVBQUUsQ0FBQzthQUNYLElBRUEsQ0FBQyxDQUNFLENBQ1AsQ0FBQyxDQUNFO1FBR0wsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQ2xCLG9FQUNFLEdBQUcsRUFBRSxDQUFDLEVBQ04sS0FBSyxFQUFFO2dCQUNMLE9BQU8sRUFBRSxNQUFNO2dCQUNmLG1CQUFtQixFQUFFLGtCQUFrQjthQUN4QztZQUVELG9FQUFLLEtBQUssa0NBQU8sSUFBSSxLQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsVUFBVSxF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Q0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLEtBQUssQ0FBQyxDQUFDLGlDQUFNLEdBQUcsR0FBSyxLQUFLLEVBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQ2pFLEdBRUg7Z0JBQ0ksQ0FLSSxDQUNQLENBQUM7QUFDSixDQUFDLENBQUM7QUFFRixpRUFBZSxNQUFNLEVBQUM7QUFFZCxTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9lbmVsX2RlbW8vc3JjL2NvbXBvbmVudHMvQWN0aXZpZGFkVGFibGUudHN4Iiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9lbmVsX2RlbW8vc3JjL2NvbXBvbmVudHMvQ2hlY2tCb3hFbmVsLnRzeCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvZW5lbF9kZW1vL3NyYy9ydW50aW1lL1BpY3R1cmUxLnBuZyIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvY29tcGF0IGdldCBkZWZhdWx0IGV4cG9ydCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9lbmVsX2RlbW8vc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBSZWFjdCB9IGZyb20gXCJqaW11LWNvcmVcIjtcclxuXHJcbnR5cGUgUm93ID0geyBhY3RpdmlkYWQ6IHN0cmluZzsgbHVnYXI6IHN0cmluZzsgcHJvY2VkaW1pZW50b3M6IHN0cmluZyB9O1xyXG5cclxuY29uc3QgQWN0aXZpZGFkVGFibGUgPSAoe1xyXG4gIHJvd3MsXHJcbiAgb25DaGFuZ2UsXHJcbn06IHtcclxuICByb3dzOiBSb3dbXTtcclxuICBvbkNoYW5nZTogKGluZGV4OiBudW1iZXIsIHBhdGNoOiBQYXJ0aWFsPFJvdz4pID0+IHZvaWQ7XHJcbn0pID0+IHtcclxuICByZXR1cm4gKFxyXG4gICAgPGRpdiBzdHlsZT17eyBib3JkZXI6IFwiMnB4IHNvbGlkIGJsYWNrXCIgfX0+XHJcbiAgICAgIHsvKiBIRUFERVIgKi99XHJcbiAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogXCJncmlkXCIsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IFwiNTBweCAxZnIgMWZyIDFmclwiIH19PlxyXG4gICAgICAgIHtbXCJcIiwgXCJBY3RpdmlkYWRcIiwgXCJMdWdhciAvIEluc3RhbGFjacOzblwiLCBcIlByb2NlZGltaWVudG9zXCJdLm1hcCgoaCwgaSkgPT4gKFxyXG4gICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICBrZXk9e2l9XHJcbiAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNkNmRjZTVcIixcclxuICAgICAgICAgICAgICBib3JkZXJSaWdodDogaSA9PT0gMyA/IFwibm9uZVwiIDogXCIxcHggc29saWQgYmxhY2tcIixcclxuICAgICAgICAgICAgICBib3JkZXJCb3R0b206IFwiMnB4IHNvbGlkIGJsYWNrXCIsXHJcbiAgICAgICAgICAgICAgdGV4dEFsaWduOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgICAgIGZvbnRXZWlnaHQ6IFwiYm9sZFwiLFxyXG4gICAgICAgICAgICAgIGZvbnRTaXplOiAxMixcclxuICAgICAgICAgICAgICBwYWRkaW5nOiA0LFxyXG4gICAgICAgICAgICB9fVxyXG4gICAgICAgICAgPlxyXG4gICAgICAgICAgICB7aH1cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICkpfVxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIHsvKiBGSUxBUyAqL31cclxuICAgICAge3Jvd3MubWFwKChyLCBpKSA9PiAoXHJcbiAgICAgICAgPGRpdlxyXG4gICAgICAgICAga2V5PXtpfVxyXG4gICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgZGlzcGxheTogXCJncmlkXCIsXHJcbiAgICAgICAgICAgIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IFwiNTBweCAxZnIgMWZyIDFmclwiLFxyXG4gICAgICAgICAgfX1cclxuICAgICAgICA+XHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IC4uLmNlbGwsIGRpc3BsYXk6IFwiZmxleFwiLCBhbGlnbkl0ZW1zOiBcImNlbnRlclwiLCBqdXN0aWZ5Q29udGVudDogXCJjZW50ZXJcIiB9fT5cclxuICAgICAgICAgICAge2kgKyAxfVxyXG4gICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17Y2VsbH0+XHJcbiAgICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICAgIHZhbHVlPXtyLmFjdGl2aWRhZH1cclxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IG9uQ2hhbmdlKGksIHsgYWN0aXZpZGFkOiBlLnRhcmdldC52YWx1ZSB9KX1cclxuICAgICAgICAgICAgICBzdHlsZT17aW5wdXRDZWxsU3R5bGV9XHJcbiAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXtjZWxsfT5cclxuICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgdmFsdWU9e3IubHVnYXJ9XHJcbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBvbkNoYW5nZShpLCB7IGx1Z2FyOiBlLnRhcmdldC52YWx1ZSB9KX1cclxuICAgICAgICAgICAgICBzdHlsZT17aW5wdXRDZWxsU3R5bGV9XHJcbiAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IC4uLmNlbGwsIGJvcmRlclJpZ2h0OiBcIm5vbmVcIiB9fT5cclxuICAgICAgICAgICAgPHRleHRhcmVhXHJcbiAgICAgICAgICAgICAgdmFsdWU9e3IucHJvY2VkaW1pZW50b3N9XHJcbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBvbkNoYW5nZShpLCB7IHByb2NlZGltaWVudG9zOiBlLnRhcmdldC52YWx1ZSB9KX1cclxuICAgICAgICAgICAgICBzdHlsZT17dGV4dGFyZWFDZWxsU3R5bGV9XHJcbiAgICAgICAgICAgICAgcm93cz17MX1cclxuICAgICAgICAgICAgLz5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICApKX1cclxuICAgIDwvZGl2PlxyXG4gICk7XHJcbn07XHJcblxyXG5jb25zdCBjZWxsOiBSZWFjdC5DU1NQcm9wZXJ0aWVzID0ge1xyXG4gIGJvcmRlclJpZ2h0OiBcIjFweCBzb2xpZCBibGFja1wiLFxyXG4gIGJvcmRlckJvdHRvbTogXCIxcHggc29saWQgYmxhY2tcIixcclxuICBtaW5IZWlnaHQ6IDI2LFxyXG4gIHBhZGRpbmc6IDAsXHJcbn07XHJcblxyXG5jb25zdCBpbnB1dENlbGxTdHlsZTogUmVhY3QuQ1NTUHJvcGVydGllcyA9IHtcclxuICB3aWR0aDogXCIxMDAlXCIsXHJcbiAgaGVpZ2h0OiBcIjEwMCVcIixcclxuICBib3JkZXI6IFwibm9uZVwiLFxyXG4gIG91dGxpbmU6IFwibm9uZVwiLFxyXG4gIHBhZGRpbmc6IFwiNHB4IDZweFwiLFxyXG4gIGZvbnRTaXplOiAxMSxcclxuICBiYWNrZ3JvdW5kOiBcInRyYW5zcGFyZW50XCIsXHJcbn07XHJcblxyXG5jb25zdCB0ZXh0YXJlYUNlbGxTdHlsZTogUmVhY3QuQ1NTUHJvcGVydGllcyA9IHtcclxuICB3aWR0aDogXCIxMDAlXCIsXHJcbiAgaGVpZ2h0OiBcIjEwMCVcIixcclxuICBib3JkZXI6IFwibm9uZVwiLFxyXG4gIG91dGxpbmU6IFwibm9uZVwiLFxyXG4gIHJlc2l6ZTogXCJub25lXCIsXHJcbiAgcGFkZGluZzogXCI0cHggNnB4XCIsXHJcbiAgZm9udFNpemU6IDExLFxyXG4gIGJhY2tncm91bmQ6IFwidHJhbnNwYXJlbnRcIixcclxuICBvdmVyZmxvdzogXCJoaWRkZW5cIixcclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IEFjdGl2aWRhZFRhYmxlO1xyXG4iLCJpbXBvcnQgeyBSZWFjdCB9IGZyb20gXCJqaW11LWNvcmVcIjtcclxuXHJcbnR5cGUgQ2hlY2tsaXN0Qm94UHJvcHMgPSB7XHJcbiAgdGl0bGU6IHN0cmluZztcclxuICBvcHRpb25zOiBbc3RyaW5nLCBzdHJpbmddW107XHJcbiAgdmFsdWVzOiBSZWNvcmQ8c3RyaW5nLCBib29sZWFuPjtcclxuICBvblRvZ2dsZTogKGtleTogc3RyaW5nKSA9PiB2b2lkO1xyXG59O1xyXG5cclxuY29uc3QgQ2hlY2tsaXN0Qm94ID0gKHsgdGl0bGUsIG9wdGlvbnMsIHZhbHVlcywgb25Ub2dnbGUgfTogQ2hlY2tsaXN0Qm94UHJvcHMpID0+IHtcclxuICByZXR1cm4gKFxyXG4gICAgPGRpdiBzdHlsZT17eyBib3JkZXI6IFwiMnB4IHNvbGlkICMwMDBcIiB9fT5cclxuICAgICAgey8qIFTDjVRVTE8gKi99XHJcbiAgICAgIDxkaXZcclxuICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNkNmRjZTVcIixcclxuICAgICAgICAgIGZvbnRXZWlnaHQ6IFwiYm9sZFwiLFxyXG4gICAgICAgICAgdGV4dEFsaWduOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgYm9yZGVyQm90dG9tOiBcIjJweCBzb2xpZCAjMDAwXCIsXHJcbiAgICAgICAgICBwYWRkaW5nOiBcIjRweCA2cHhcIixcclxuICAgICAgICAgIGZvbnRTaXplOiAxMixcclxuICAgICAgICB9fVxyXG4gICAgICA+XHJcbiAgICAgICAge3RpdGxlfVxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIHsvKiBDVUVSUE8gKi99XHJcbiAgICAgIDxkaXZcclxuICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgZGlzcGxheTogXCJncmlkXCIsXHJcbiAgICAgICAgICBncmlkVGVtcGxhdGVDb2x1bW5zOiBcIjFmciAyOHB4XCIsIFxyXG4gICAgICAgICAgYm9yZGVyVG9wOiBcIjFweCBzb2xpZCAjMDAwXCIsXHJcbiAgICAgICAgICBib3JkZXJMZWZ0OiBcIjFweCBzb2xpZCAjMDAwXCIsXHJcbiAgICAgICAgfX1cclxuICAgICAgPlxyXG4gICAgICAgIHtvcHRpb25zLm1hcCgoW2tleSwgbGFiZWxdKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCBjaGVja2VkID0gISF2YWx1ZXM/LltrZXldO1xyXG5cclxuICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgIDxSZWFjdC5GcmFnbWVudCBrZXk9e2tleX0+XHJcbiAgICAgICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gb25Ub2dnbGUoa2V5KX1cclxuICAgICAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IFwiNHB4IDZweFwiLFxyXG4gICAgICAgICAgICAgICAgICBmb250U2l6ZTogMTEsXHJcbiAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IFwiZmxleFwiLFxyXG4gICAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgICAgICAgICBjdXJzb3I6IFwicG9pbnRlclwiLFxyXG4gICAgICAgICAgICAgICAgICBib3JkZXJSaWdodDogXCIxcHggc29saWQgIzAwMFwiLFxyXG4gICAgICAgICAgICAgICAgICBib3JkZXJCb3R0b206IFwiMXB4IHNvbGlkICMwMDBcIixcclxuICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmZmZcIixcclxuICAgICAgICAgICAgICAgIH19XHJcbiAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAge2xhYmVsfVxyXG4gICAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgICA8bGFiZWxcclxuICAgICAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgIGhlaWdodDogMjQsXHJcbiAgICAgICAgICAgICAgICAgIGN1cnNvcjogXCJwb2ludGVyXCIsXHJcbiAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IFwiZmxleFwiLFxyXG4gICAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zOiBcInN0cmV0Y2hcIixcclxuICAgICAgICAgICAgICAgICAgLy8gYm9yZGVzIHVuaWZvcm1lc1xyXG4gICAgICAgICAgICAgICAgICBib3JkZXJSaWdodDogXCIxcHggc29saWQgIzAwMFwiLFxyXG4gICAgICAgICAgICAgICAgICBib3JkZXJCb3R0b206IFwiMXB4IHNvbGlkICMwMDBcIixcclxuICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmZmZcIixcclxuICAgICAgICAgICAgICAgIH19XHJcbiAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e2NoZWNrZWR9XHJcbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoKSA9PiBvblRvZ2dsZShrZXkpfVxyXG4gICAgICAgICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IFwiYmxvY2tcIixcclxuICAgICAgICAgICAgICAgICAgICB3aWR0aDogXCIxMDAlXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiBcIjEwMCVcIixcclxuICAgICAgICAgICAgICAgICAgICBtYXJnaW46IDAsXHJcbiAgICAgICAgICAgICAgICAgICAgY3Vyc29yOiBcInBvaW50ZXJcIixcclxuICAgICAgICAgICAgICAgICAgICBhcHBlYXJhbmNlOiBcIm5vbmVcIixcclxuICAgICAgICAgICAgICAgICAgICBXZWJraXRBcHBlYXJhbmNlOiBcIm5vbmVcIixcclxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiI2ZmZlwiLCBcclxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kUmVwZWF0OiBcIm5vLXJlcGVhdFwiLFxyXG4gICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmRQb3NpdGlvbjogXCJjZW50ZXJcIixcclxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kU2l6ZTogXCI3MCVcIixcclxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kSW1hZ2U6IGNoZWNrZWRcclxuICAgICAgICAgICAgICAgICAgICAgID8gYHVybChcImRhdGE6aW1hZ2Uvc3ZnK3htbDt1dGY4LDxzdmcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB2aWV3Qm94PScwIDAgMjQgMjQnPjxwYXRoIGZpbGw9J2JsYWNrJyBkPSdNOSAxNi4yIDQuOCAxMmwtMS40IDEuNEw5IDE5IDIxIDdsLTEuNC0xLjR6Jy8+PC9zdmc+XCIpYFxyXG4gICAgICAgICAgICAgICAgICAgICAgOiBcIm5vbmVcIixcclxuICAgICAgICAgICAgICAgICAgfX1cclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgICAgPC9SZWFjdC5GcmFnbWVudD5cclxuICAgICAgICAgICk7XHJcbiAgICAgICAgfSl9XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgKTtcclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IENoZWNrbGlzdEJveDtcclxuIiwibW9kdWxlLmV4cG9ydHMgPSBcImRhdGE6aW1hZ2UvcG5nO2Jhc2U2NCxpVkJPUncwS0dnb0FBQUFOU1VoRVVnQUFBRG9BQUFBN0NBWUFBQUFxNTVtTkFBQUFBWE5TUjBJQXJzNGM2UUFBQUFSblFVMUJBQUN4and2OFlRVUFBQUFKY0VoWmN3QUFEc1FBQUE3RUFaVXJEaHNBQUE3S1NVUkJWR2hEM1pwM2RGVlZ2b0MvZmZZNXR5UWhEWUpBYUVxUEdLcUlLTXRaSUtNOHNUMmZvMklaSy9JZWlvQ29RS1FHbEpaUUZCVmxHTXM0dzJDQkdldHo2Uk5HeFlaS0Mwb1RLUUloZEhLVGUrcCtmOXlibUp5UWtJVGtuL25XeWxvMzUvek9QdWU3djkzUEZTdmZXS1hPTzY4NTNTL3NSbnA2R3Y5T0tLVTRkS2lRelZ1Mkl0YXMrVXhkZGxsL2RGMzN4LzNiRUkyYWlDTkhqcXFtVGRQOTV4cUgwdU5FdjF6QmtWOTMwNkxieGVpOWJ3RE44RWMxQ2tJcHBmd0hHNFhUQi9sbCtYZ1dyUDRhRzBrencyTE0vY05KdjNrNmlNYXZUWnIvUUtNUU9jeStsOGVUcy9KYkJyVUxNcmVmUzBaU2lOd1hWbkJ5OVN6QTlWL1I0RFMrYVBRNEIxOTdna2tyMW5Oeko0TmhyVXdraWdlN1dMUkpDWkM3NURVaTc4NEJQUCtWRFVyamlwb25PZlRhWTB4NGZSM1hkNUJjbTJrU2RSVWU0SGd3cXF0TjgwU0QzTVhMS1hsL1hxUEtOcDZvZVpMQ3Z6ekd4RmMvWTJnN25SdmJXRVNkMzdvREJYaEtNVHJMSmlWa01HdnhNa28reUkrZmFYZ2FSOVE4UmRGZko1THo2bG9HdDlXNXVhMkpXVUd5REUvRnhyb3hXUlpoUTJmT29xV1VmclRRSDlZZ05MeW9YY3l4bFpQSmVlVVRCbWJxM05vK1ZsMnJhc2J3VkN5Slk3TnNOS2t6YjlGem1HdVcrTVBPbVlZVmRVbzU5ZFkwY3BaL3lDVXRkSWEzTjdIT2tFay9IcUFKeGFQZGJTeFBKeTl2TWZabkwvbkR6b21HRTNWTlRyODluWWt2dmt2UDVqcDNkVEN4YThpa0gwK0JMaFFUc20xTzJZSUY4K2ZqcnZ1elA2emVOSXlvYTFHOE9wZWNwYXZKYXFwelgwY1QyL0ZxTFZtR3EwQVhIcE42T0JTVkNoYk5tNFA3NVN2K3NIcHg3cUt1VGVTZHA1aXk5QzA2cE9xTTZHUmlPUjRLNFkrc0ZhNFNCSVJpVWsrSC9jV0NKWGx6Y0wvNXF6K3N6cHlicUhJby9XQU8wMTlZU2F0RXljak9KclpiV1ZJS0NNalluMUhMdTdrS3dwb2lwNGZOcmhPS3BmTm5vcjUvd3g5V0orby8xMVVPNW9mem1icjRGZEpDa2tlNm1uaGU1ZXFxYTNDd1ZQTG12aEJvR2kxREh0ZTFpcUJCbFh5TENsZXErSCs2Z05PT3h2VHZKZDJiUzBaTW5JWG9jVU9sNjJwTFBVVTk3UC9OWjlxaVA1Rm9TTVpkYU9LNWJwVk1GbGs2STlkNGZGZm9JSURXeVpKVlF6VmFCRjFjRVV1dlVnclhVNWdZNWFxNlVPaktLZjk4eXBGTS9VNmpUMHVEK3liTmh1N0R5dTlUVytvbDZueXlrSmtMWGtRSXdSTVhXVlVrQVlJU0ZtME5NSCs5U2FJZXUwWFVGZVFPQ05BK0dkN1k0U0dGd3ZNVWxxczRSUWdBMnhOa3AzdE11c2pFanM4SWRVMXh3cFpNWFM4WjBDYkFYUlBuUXRiVkZXOTNWdW9zNnE1OWpxZnpuOE4wWUZLMkJaNkQ1NU1VZ0NrTVJuNmR5RmM3ajJESVdQWnNUM0hwK2Fuc1BGTEt3Wk1tUXNTdUU0QlNIbzRYKzl5aGFaQy9YU1hKa0ZiNXVrWVhpaU9XenJUdk5BWmRrTUJ0RStaQ2x5c3IzTFZtYXRrOXhQQStmNUg1QzUrbjJGWThrVzJCNTFhUkxNTVFIczEwRzh1RnNxL1MwQVRmN2ozTjhZaEZXQmVFSklRa2hIVkI4K1F3Z3pza2twRWcyWDNDWlZPUlIwQXFaTHg0UndreWdpNlRlN3Q4dkt1RWxYT2ZnSjJmVnJwblRkUmExUHRpR2ZrTG51Rm9xVWRPdG8ydTNHclhHZ29JQ284MklaTk96VUlnSmJhS1owOVYvbXBzVDlFak00SFhod2hldWtMeCt3NWhUTWZsNjJNR1Ird0F1eU1TTFg2QjdVSExrTXZrM2g0Zjdpam1yVG5qWWRkbkZVcXJIamx0MnJScC9vTlYrT3BsRnVibGM2QllNYVdYVFFBSE4vN2daMElBSlVySERpUXh1cHZOcFMwRTdWTjB2anJvbGo5MGVhd1FISTI0WE5yS29GdFNsRGJKT2gvL0NqOGZkVGhFRXExQ05tMFR2ZGljT0Q3T3BnVThlbVZvdkxUWmh1MXI2SnFkRGFtdEt4ZnM0K3daL2ZaMW5zM1BaODlweGVTZU5vYXFXWkt5ak9Jd0tQVUVxYnJGb0ZZdWh5MGQ1d3hWUUFOS2JZLzhEUjc3U3cyNkpac01haDlpYjdFaUs5bmk4Z3ludkZNcXcvSUVtV0dIbk42S1ZRVW5lVy91V05qL1hlVWdIeldMYm5pRHBRdm04ZE14bDZtOUhFS2lhc2RURTY2S3pXRlBPWkt0aGRGS1kyVkZEQTBLQ3FNczI2Nng2V1NRVFVVZTEzZEw0dHBXSm1ZMXV5eTJKMmlYNERDcHQyREZocU44TlA4Uk9MalJIMVpPOWIzdXBsVXNuemVEYjM0MW1kWFhKVW16Y2M2U3llclFOYmpyWTQ5MWh5Q2dxZGljMWxlSGxZS2dvZEVtTmNDRW5vbyt6VFVNMTZ5Mkh5Z2pxTUcyMHpwUC8rQnh6eVd0R1B6WXM5RHlJbjlZTlJuZC9BOWVuWi9MbC90TmN2dTRKR2xPdlNVcm9vQW00UUFYWnFaZ2VaWDNFb1NBRXN2ajBNa29TUVlrRWoyckpJRHBRWmRraDhkN2FmejVxd09zeVJzTmhRWCtzRE9JRnJ6SDYvblRXYnZYWkdaZmwyVGRvUlpMeWhyUmhFQUlnZXQ2ZEdxWndyTURCZGQyUzQ0TlBSWGlkQTJPUldIMlJvM1RqanpEdzUwWjA0V3NKamJqZTJrcyszSS9uK1U5REVYYks4VlVMbXZiUjZ4Y01KV1BmNDZTMjljaFZkcG43RURxZzRpdk9kUENHaTJNVXViME1ia3pLNERyS3o4bzRldTlKYXc5QUlhc2ZLNG1URS9RUGRsbWJMYkdDNS92NDh1RkQ4UHgzZVhuZnhNOXVKbDNGay9qM1cwUmN2dDZOTlhyM3liOUNCUUtoWWNnUTdjUktIVFBZdWJGTGhlM2tGVTZIRTNBK3dlRHVIV3NTYVluNkpGbTgwaTJaTW4vN2VLSEpXTWdVZ1FWUll1K2VKdjNOaDltV2g5Rjg0RFZZSkpsdEcrWmprSndubllhQTQrUUZLemFMWWg0a3FaTlFsVHNFNFVRYkQ5Y2d1VnBkZWpqWTVpdW9HKzZ4VDBYR3Z4bHpWYThnbytnb21qa3hGRU00WEZlME1ieDZscjhXVkRRS2QxQUNBamdJblhGTzN0Z3hVN0Y4SzQ2eGFYUldCdjJWUGwwVVJNQ3Q4NmFNUndQMmpXQlNLbUpWM0lLS29xMnVlUXFNcE0wNW04SklJUy84WjRiQ21nall6Y002WUsxKytDbG53VHpMdE5aczhmQ2RHSjd2SzJiTlNFcHBLTlViQzJrVlRQdTFvUkVFY0ZnMFJiQndJN3A2SjB1aFlxaXN2dFFSbys4RzhzeXlTOElvSWxZVzJrb1VqQUphUERwcjRybkNnVDVsMnNVVzRyUER3bDBvUWhLamR0N3BoRXlKRXFCRUlyNDRxYldTS0V3aFVIdUR3WWRValNHLzgramtOa1RLblZHUWlOaDJBUW1qYnFUNHFoRi9sWUQyWUN5UWdnRXNLZFlNTFdmcEdNVGwvY09CQ21PMnJnSytyWU9NN2haTVlMWUxvV0laNmUyT1pVaXRuaWZ0ZEdnVmFKaTlMZ3hpRXZ1TEQ5ZnVZWUtuY1RybnVUSmtiZHhQR0t6TUM1N3JxNmFVR2lhUnFrbnVLMkxKQ3ZWb2JCVThzR09FcVJRQ0UzanVyWXVhZElxcjY2aWZFUGw3RWloc0RCNGVyTkJzeENNR3pzYWJjRDlsV0txTmtYTklQR0dLVXdkZVRPSFR0c3MrZEhBMEdvdksrS0xaQ2xpRDZrTFJaRWJZdm11QUozVGRYcTNESU9uV0hzUWRoeDM4UlQwYjVQQTFhMWR3bDRwUVp3cXV4VTFvYUd3aGM3Y3pRRlNESGgwekNpMGdRLzZ3ODRnQ2lBREpQN25OS1krY0FPL25MQll1czBnVUl2Qld4T3h1ZHltMGhUMjJZbm9HaFFUNG9uMVFUSUNEdThOOWVpZUdDSGlhcngvSUlpR0ltZ1kvTEVMaExWWWxkV2xyR1VlWTVKSzA4a3JDQkxRRkkrTkhvRzhZcVEvREtvVkJaQWhVdjR3azJuM1hzT1BSVkdXYlRjSXl1b3pxd2tvOFNRNUd4SzQrNE1JdDc0ZlpmejZNR08vTVdncUl1VDBjRWlRcW53emJGZGhNUjZDVG1rYUE1dGJXUEZKZzFiOUUxVkNRNEhVeWQ4YXhIVmRKbzYrQjMzUVEvRTZWWldhaTVWaDBvYlBaZnE5UTlsWWFQTHlUcDFBTmJLR0JtL3VDZkQzZ21KS1RJdGpFWWNWVzRvcGpqbzgyVWZEVTE3NVRNY2oxdkE5QlVNdUNCTVdNY3RZQjNSMk5CUm9Pb3QrREZKaU9UejU4TjBZVjQ2cFVhZjZNMlhvWVpyZFBvL2NQdzdoMjRNMnIrMk1WZU9Lc2dJbzlUVFdIQTZnNDZFaHNCVU02cERJN0VzRVNjSXFYNnhyS0k2ckJDeDBRSkVWTHE1UVVxempxZ2tOUU5OWnNqM0U4YWpENUlmdUpIalZPQkExZjBWbkZ3VUlKTkhzanJuazN2RTcxaDJ3K052UE9zRjR1U0wrTm16U2VwMjFPNC9qS29IU0pEZDFEckw0VXB2MndaTHkvYUl5UExScU94eFp3K0pNb0JCUzQ0VWRJUW9qRGxORzNrcDQ2UGhhL2RpamRxSUFvVlNhM3pXZkdjTXY1OU85Tm0vOG9oT09sKzk0a0NJZC9xdWp6cTFkRFBKL0YyTFd4UzRwMGoyRHBLQ3BLSzdTdTZyNFdOczB0VW1sZVc4WkFvVXVKUy90RExIM2xNMlVFVGVST0d3Q2FBRi82Qm1wdlNoQU9KMldkeTlnK3EzOStYQzN4YW85T3FINE81V3BmUlI1QTJCT2Y0OXJXcFNnVldpVGZtTDVMSnZYL2hZa2hDQWhGSVN5RjhSbHgxRVlVdktubjBQc09PWXdmY1NOTkxrK0IyUXN0amJVVFJRZ29TbHQ3bC9NOUQvMDR4KzdMUDY1VHlja1k3dnRsdU5oT2dyTE8vdFFIM1ZBQmdJMENRZktNeWlBa09ZU2NTQTVxQUd4MlpRdUpTL3ZEckdseUNiM2dldEl2bkVLeU5qT2ZtMnBmcy9vYkVRT3MvdjUvMmJLbXo5d1N4ZURvWmsyVWZmTTdjNlBBbGJ0a1NocE1LeTFTd2diRlg5ZnM3Tlk1NlA5Z2lHWmlrNU5iRFJONC9VOUNYeHowT2FwKy8rRHRKdG5nSkhvTC9LczFGOFU0T1IrZGp3L2l1bXJ0M0JITjUwaExSMmkxZXphK1FsSUFhajRXL0hmdmlBcFlodG5ycWZRTk1IZjl5WHdyLzAycys0ZVFzWnRNeUdRWEttYzJsTDNxbHVSbE5aMGVuQXhrNGQxNDlXdE5wOGUwZ25YM011WFk3a3F2bWRVdVJhNENpelhRMnFDTi9jbnNHYWZ6ZlE3cmlEamxobjFsdVNjUlFIUzJ0RmwxRE04ZVUwWGxoZlkvS3RRMWxxMk9nSzZ4dHUvSnZEeEhwc1p0dytrNWUxUFF5alZIMVluemwwVUlPMThzaDU2am9sWGQrS0ZMUzdyaWlRaFdiOFdFWlR3endOaDN0OXRNV1A0WmJTNll6YUV6djEzeEEwakNwQitQaGVOWHNMalY1N1BzNXM5dmoxcUVOVHFKaHVVOEdGaEFxdDMyc3k0cFQrWmQ4NkdjTVA4eExiaFJBR2FkcVQzNk1XTXV5S1RSUnM5Tmh6WENkWXlzMEVKbnh3T3MyS2J6ZFNiZXRQMnJ0bVEwTXdmVm04YVZoVGd2Q3o2alhtR2h5OXZRZDVHajAzSFk1T0ttZ2hLK0xRb2dWZC9jcGh5UXpZZDdwMExUVnI0dzg2SmhoY0ZhSm5OZ0xHTEdUV2dCZk0yd0pZVHNueHU3Q2NvWWUyUk1DOXZkWmg4WFhjNlA1QUh5VFcvQXF3UGpTTUtrTm1MeThjdFptVC9ER2IvQU50T1NRSytOaHVVOE1YUk1Nc0tISEt1N1ViWEIvTWdwVTJsbUlhaThVUUJNbnR6eGRnRjNOYzNqYWUraDkwUnZWdzJLT0diRXlHZTMrd3c2ZXJPWkkzSWc1UjIvaElhak1ZVkJXamJqeXNmWGNEdDJTbk0rQTcybEVnU0RjWDNKME1zMnVEeStKQUx1R2prZkVnLzMzOWxnM0p1VThDNnNHc3Q3OHdaeTlzL2xkSXBGWDRxTW5sb2NFZjZqVjRFemJ2NW94c2NFWWxFVkVKQ2d2OTQ0N0I3SFp0WDVMTnJ6MzU2ZHU5Sysxc21RVVpuZjFTaklEWnZLVkRkTDh6eUgyODhsQVhSVXhCdXVER3lOdncvV3ZUeURCM2JxVjBBQUFBQVNVVk9SSzVDWUlJPVwiIiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuX193ZWJwYWNrX3JlcXVpcmVfXy5uID0gKG1vZHVsZSkgPT4ge1xuXHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cblx0XHQoKSA9PiAobW9kdWxlWydkZWZhdWx0J10pIDpcblx0XHQoKSA9PiAobW9kdWxlKTtcblx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgeyBhOiBnZXR0ZXIgfSk7XG5cdHJldHVybiBnZXR0ZXI7XG59OyIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiaW1wb3J0IHsgUmVhY3QsIHR5cGUgQWxsV2lkZ2V0UHJvcHMgfSBmcm9tIFwiamltdS1jb3JlXCI7XHJcbmltcG9ydCB7IHR5cGUgSU1Db25maWcgfSBmcm9tIFwiLi4vY29uZmlnXCI7XHJcbmltcG9ydCBQaWN0dXJlMSBmcm9tIFwiLi9QaWN0dXJlMS5wbmdcIjtcclxuaW1wb3J0IENoZWNrbGlzdEJveCBmcm9tIFwiLi4vY29tcG9uZW50cy9DaGVja0JveEVuZWxcIjtcclxuaW1wb3J0IEFjdGl2aWRhZFRhYmxlIGZyb20gXCIuLi9jb21wb25lbnRzL0FjdGl2aWRhZFRhYmxlXCI7XHJcblxyXG50eXBlIEZvcm1TdGF0ZSA9IHtcclxuICB0aXBvVHJhYmFqbzoge1xyXG4gICAgZGVzZW5lcmdpemFkYTogYm9vbGVhbjtcclxuICAgIGVuZXJnaXphZGE6IGJvb2xlYW47XHJcbiAgICBwcm94aW1pZGFkOiBib29sZWFuO1xyXG4gICAgY29tcGxlam86IGJvb2xlYW47XHJcbiAgfTtcclxuICBtZXRvZG9JbnRlcnZlbmNpb246IHtcclxuICAgIGRlc3BlamU6IGJvb2xlYW47XHJcbiAgICBhcmJvbDogYm9vbGVhbjtcclxuICAgIGNhbmFzdGE6IGJvb2xlYW47XHJcbiAgfTtcclxuICB0aXBvUmVkOiB7XHJcbiAgICBhZXJlYTogYm9vbGVhbjtcclxuICAgIHN1YnRlOiBib29sZWFuO1xyXG4gICAgYXA6IGJvb2xlYW47XHJcbiAgfTtcclxuICBuaXZlbFRlbnNpb246IHtcclxuICAgIGJ0OiBib29sZWFuO1xyXG4gICAgbXQ6IGJvb2xlYW47XHJcbiAgICBhdDogYm9vbGVhbjtcclxuICB9O1xyXG59O1xyXG5cclxuXHJcbmNvbnN0IFdpZGdldCA9IChwcm9wczogQWxsV2lkZ2V0UHJvcHM8SU1Db25maWc+KSA9PiB7XHJcbiAgY29uc3QgW2Zvcm0sIHNldEZvcm1dID0gUmVhY3QudXNlU3RhdGU8Rm9ybVN0YXRlPih7XHJcbiAgICBlbXByZXNhQ29sYWJvcmFkb3JhOiBcIlwiLFxyXG4gICAgbGlkZXJHcnVwb1RlY25pY286IFwiXCIsXHJcbiAgICBhcmVhVHJhYmFqbzoge1xyXG4gICAgICBvYnJhQ2l2aWw6IGZhbHNlLFxyXG4gICAgICBtYW5pb2JyYXM6IGZhbHNlLFxyXG4gICAgICBwcm94aW1pZGFkOiBmYWxzZSxcclxuICAgICAgbGluZWFzOiBmYWxzZSxcclxuICAgICAgcHJ1ZWJhczogZmFsc2UsXHJcbiAgICAgIG1vbnRhamU6IGZhbHNlLFxyXG4gICAgfSxcclxuICAgIHVuaWRhZE9wZXJhdGl2YToge1xyXG4gICAgICB1b2M6IGZhbHNlLFxyXG4gICAgICB1b2F0OiBmYWxzZSxcclxuICAgICAgdW9iOiBmYWxzZSxcclxuICAgICAgb2NyOiBmYWxzZSxcclxuICAgICAgb206IGZhbHNlLFxyXG4gICAgfSxcclxuICAgIGZlY2hhOiBcIlwiLFxyXG4gICAgdGlwb1RyYWJham86IHtcclxuICAgIGRlc2VuZXJnaXphZGE6IGZhbHNlLFxyXG4gICAgZW5lcmdpemFkYTogZmFsc2UsXHJcbiAgICBwcm94aW1pZGFkOiBmYWxzZSxcclxuICAgIGNvbXBsZWpvOiBmYWxzZSxcclxuICB9LFxyXG4gIG1ldG9kb0ludGVydmVuY2lvbjoge1xyXG4gICAgZGVzcGVqZTogZmFsc2UsXHJcbiAgICBhcmJvbDogZmFsc2UsXHJcbiAgICBjYW5hc3RhOiBmYWxzZSxcclxuICB9LFxyXG4gIHRpcG9SZWQ6IHtcclxuICAgIGFlcmVhOiBmYWxzZSxcclxuICAgIHN1YnRlOiBmYWxzZSxcclxuICAgIGFwOiBmYWxzZSxcclxuICB9LFxyXG4gIG5pdmVsVGVuc2lvbjoge1xyXG4gICAgYnQ6IGZhbHNlLFxyXG4gICAgbXQ6IGZhbHNlLFxyXG4gICAgYXQ6IGZhbHNlLFxyXG4gIH0sXHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IGVtaXQgPSAobmV4dDogRm9ybVN0YXRlKSA9PiB7XHJcbiAgICBzZXRGb3JtKG5leHQpO1xyXG4gICAgY29uc29sZS5sb2coXCJGT1JNID0+XCIsIG5leHQpO1xyXG5cclxuXHJcbiAgfTtcclxuXHJcbiAgY29uc3Qgc2V0VGV4dCA9XHJcbiAgICAoXHJcbiAgICAgIGtleToga2V5b2YgUGljazxcclxuICAgICAgICBGb3JtU3RhdGUsXHJcbiAgICAgICAgXCJlbXByZXNhQ29sYWJvcmFkb3JhXCIgfCBcImxpZGVyR3J1cG9UZWNuaWNvXCIgfCBcImZlY2hhXCJcclxuICAgICAgPlxyXG4gICAgKSA9PlxyXG4gICAgKGU6IFJlYWN0LkNoYW5nZUV2ZW50PEhUTUxJbnB1dEVsZW1lbnQ+KSA9PiB7XHJcbiAgICAgIGVtaXQoeyAuLi5mb3JtLCBba2V5XTogZS50YXJnZXQudmFsdWUgfSk7XHJcbiAgICB9O1xyXG5cclxuICBjb25zdCBzZXRBcmVhID1cclxuICAgIChrZXk6IGtleW9mIEZvcm1TdGF0ZVtcImFyZWFUcmFiYWpvXCJdKSA9PlxyXG4gICAgKGU6IFJlYWN0LkNoYW5nZUV2ZW50PEhUTUxJbnB1dEVsZW1lbnQ+KSA9PiB7XHJcbiAgICAgIGVtaXQoe1xyXG4gICAgICAgIC4uLmZvcm0sXHJcbiAgICAgICAgYXJlYVRyYWJham86IHsgLi4uZm9ybS5hcmVhVHJhYmFqbywgW2tleV06IGUudGFyZ2V0LmNoZWNrZWQgfSxcclxuICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuICBjb25zdCBzZXRVbmlkYWQgPVxyXG4gICAgKGtleToga2V5b2YgRm9ybVN0YXRlW1widW5pZGFkT3BlcmF0aXZhXCJdKSA9PlxyXG4gICAgKGU6IFJlYWN0LkNoYW5nZUV2ZW50PEhUTUxJbnB1dEVsZW1lbnQ+KSA9PiB7XHJcbiAgICAgIGVtaXQoe1xyXG4gICAgICAgIC4uLmZvcm0sXHJcbiAgICAgICAgdW5pZGFkT3BlcmF0aXZhOiB7IC4uLmZvcm0udW5pZGFkT3BlcmF0aXZhLCBba2V5XTogZS50YXJnZXQuY2hlY2tlZCB9LFxyXG4gICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgY29uc3QgW2FjdGl2aWRhZFJvd3MsIHNldEFjdGl2aWRhZFJvd3NdID0gUmVhY3QudXNlU3RhdGUoXHJcbiAgQXJyYXkuZnJvbSh7IGxlbmd0aDogNSB9LCAoKSA9PiAoe1xyXG4gICAgYWN0aXZpZGFkOiBcIlwiLFxyXG4gICAgbHVnYXI6IFwiXCIsXHJcbiAgICBwcm9jZWRpbWllbnRvczogXCJcIixcclxuICB9KSlcclxuKTtcclxuXHJcblxyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPGRpdlxyXG4gICAgICBjbGFzc05hbWU9XCJ3aWRnZXQtZGVtbyBqaW11LXdpZGdldCBtLTBcIlxyXG4gICAgICBzdHlsZT17eyBiYWNrZ3JvdW5kQ29sb3I6IFwiI2ZmZmZmZlwiIH19XHJcbiAgICA+XHJcbiAgICAgIDxkaXZcclxuICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgZGlzcGxheTogXCJncmlkXCIsXHJcbiAgICAgICAgICBncmlkVGVtcGxhdGVDb2x1bW5zOiBcIjAuNGZyIDJmciAwLjRmclwiLFxyXG4gICAgICAgICAgZ3JpZFRlbXBsYXRlUm93czogXCJhdXRvXCIsXHJcbiAgICAgICAgICBnYXA6IFwiNXB4XCIsXHJcbiAgICAgICAgICAvKiAgICAgYWxpZ25JdGVtczogXCJjZW50ZXJcIixcclxuICAgICAgICAgIGp1c3RpZnlJdGVtczogXCJzdHJldGNoXCIsICovXHJcbiAgICAgICAgICBwYWRkaW5nOiBcIjVweFwiLFxyXG4gICAgICAgICAgLy9oZWlnaHQ6IFwiMTAlXCIsXHJcbiAgICAgICAgfX1cclxuICAgICAgPlxyXG4gICAgICAgIDxkaXZcclxuICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgIGJvcmRlclN0eWxlOiBcInNvbGlkXCIsXHJcbiAgICAgICAgICAgIGRpc3BsYXk6IFwiZmxleFwiLFxyXG4gICAgICAgICAgICBqdXN0aWZ5Q29udGVudDogXCJjZW50ZXJcIixcclxuICAgICAgICAgICAgYWxpZ25JdGVtczogXCJjZW50ZXJcIixcclxuICAgICAgICAgIH19XHJcbiAgICAgICAgPlxyXG4gICAgICAgICAgPGltZyBzcmM9e1BpY3R1cmUxfSBzdHlsZT17eyB3aWR0aDogXCI0MCVcIiwgaGVpZ2h0OiBcImF1dG9cIiB9fSAvPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDxkaXZcclxuICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgIGJvcmRlclN0eWxlOiBcInNvbGlkXCIsXHJcbiAgICAgICAgICAgIHRleHRBbGlnbjogXCJjZW50ZXJcIixcclxuICAgICAgICAgICAganVzdGlmeUNvbnRlbnQ6IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICAgIGFsaWduSXRlbXM6IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICAgIGRpc3BsYXk6IFwiZmxleFwiLFxyXG4gICAgICAgICAgICBmb250V2VpZ2h0OiBcImJvbGRcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNjMGMwYzFcIixcclxuICAgICAgICAgIH19XHJcbiAgICAgICAgPlxyXG4gICAgICAgICAgQU7DgUxJU0lTIERFIFJJRVNHT1MgREUgTEEgT1BFUkFDScOTTlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDxkaXZcclxuICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgIGJvcmRlclN0eWxlOiBcInNvbGlkXCIsXHJcbiAgICAgICAgICAgIHRleHRBbGlnbjogXCJjZW50ZXJcIixcclxuICAgICAgICAgICAganVzdGlmeUNvbnRlbnQ6IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICAgIGFsaWduSXRlbXM6IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICAgIGRpc3BsYXk6IFwiZmxleFwiLFxyXG4gICAgICAgICAgfX1cclxuICAgICAgICA+XHJcbiAgICAgICAgICBWZXJzacOzbiAyIDExLzA3LzIwMjVcclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIDxkaXZcclxuICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgZGlzcGxheTogXCJncmlkXCIsXHJcbiAgICAgICAgICBncmlkVGVtcGxhdGVDb2x1bW5zOiBcIjAuNmZyIDAuNmZyIDFmciAwLjZmciAwLjZmclwiLFxyXG4gICAgICAgICAgZ3JpZFRlbXBsYXRlUm93czogXCJhdXRvXCIsXHJcbiAgICAgICAgICBnYXA6IFwiNXB4XCIsXHJcbiAgICAgICAgICAvKiAgICAgYWxpZ25JdGVtczogXCJjZW50ZXJcIixcclxuICAgICAgICAgIGp1c3RpZnlJdGVtczogXCJzdHJldGNoXCIsICovXHJcbiAgICAgICAgICBwYWRkaW5nOiBcIjEwcHhcIixcclxuICAgICAgICAgIGhlaWdodDogXCIxMCVcIixcclxuICAgICAgICAgIG1hcmdpblRvcDogXCIxJVwiLFxyXG4gICAgICAgIH19XHJcbiAgICAgID5cclxuICAgICAgICB7LyogRW1wcmVzYSAqL31cclxuICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgIGJvcmRlcjogXCIxcHggc29saWQgIzAwMFwiLFxyXG4gICAgICAgICAgICAgIGJvcmRlckJvdHRvbTogXCIwcHhcIixcclxuICAgICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiI2Q2ZGNlNVwiLFxyXG4gICAgICAgICAgICAgIGZvbnRXZWlnaHQ6IFwiYm9sZFwiLFxyXG4gICAgICAgICAgICAgIHRleHRBbGlnbjogXCJjZW50ZXJcIixcclxuICAgICAgICAgICAgfX1cclxuICAgICAgICAgID5cclxuICAgICAgICAgICAgRW1wcmVzYSBDb2xhYm9yYWRvcmFcclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8aW5wdXRcclxuICAgICAgICAgICAgICB2YWx1ZT17Zm9ybS5lbXByZXNhQ29sYWJvcmFkb3JhfVxyXG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXtzZXRUZXh0KFwiZW1wcmVzYUNvbGFib3JhZG9yYVwiKX1cclxuICAgICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IFwiMTAwJVwiLCBwYWRkaW5nOiA2LCBib3JkZXI6IFwiMXB4IHNvbGlkICMwMDBcIiB9fVxyXG4gICAgICAgICAgICAvPlxyXG4gICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICB7LyogTMOtZGVyICovfVxyXG4gICAgICAgIDxkaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2XHJcbiAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgYm9yZGVyOiBcIjFweCBzb2xpZCAjMDAwXCIsXHJcbiAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBcIjBweFwiLFxyXG4gICAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogXCIjZDZkY2U1XCIsXHJcbiAgICAgICAgICAgICAgZm9udFdlaWdodDogXCJib2xkXCIsXHJcbiAgICAgICAgICAgICAgdGV4dEFsaWduOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgIH19XHJcbiAgICAgICAgICA+XHJcbiAgICAgICAgICBMw61kZXIgR3J1cG8gVMOpY25pY29cclxuICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICB2YWx1ZT17Zm9ybS5saWRlckdydXBvVGVjbmljb31cclxuICAgICAgICAgICAgb25DaGFuZ2U9e3NldFRleHQoXCJsaWRlckdydXBvVGVjbmljb1wiKX1cclxuICAgICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IFwiMTAwJVwiLCBwYWRkaW5nOiA2LCBib3JkZXI6IFwiMXB4IHNvbGlkICMwMDBcIiB9fVxyXG4gICAgICAgICAgLz5cclxuICAgICAgICA8L2Rpdj5cclxuPC9kaXY+XHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250V2VpZ2h0OiBcImJvbGRcIiB9fT5cclxuICAgICAgICAgICAgIDxkaXZcclxuICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICBib3JkZXI6IFwiMXB4IHNvbGlkICMwMDBcIixcclxuICAgICAgICAgICAgICBib3JkZXJCb3R0b206IFwiMHB4XCIsXHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNkNmRjZTVcIixcclxuICAgICAgICAgICAgICBmb250V2VpZ2h0OiBcImJvbGRcIixcclxuICAgICAgICAgICAgICB0ZXh0QWxpZ246IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICAgIH19XHJcbiAgICAgICAgICA+w4FyZWEgZGUgVHJhYmFqbzwvZGl2PlxyXG4gICAgICAgICA8ZGl2XHJcbiAgc3R5bGU9e3tcclxuICAgIGRpc3BsYXk6IFwiZ3JpZFwiLFxyXG4gICAgZ3JpZFRlbXBsYXRlQ29sdW1uczogXCJyZXBlYXQoNiwgMWZyIDM0cHgpXCIsIFxyXG4gICAgZ2FwOiAwLFxyXG4gICAgYm9yZGVyOiBcIjFweCBzb2xpZCAjMDAwXCIsXHJcbiAgfX1cclxuPlxyXG4gIHtbXHJcbiAgICBbXCJvYnJhQ2l2aWxcIiwgXCJPYnJhIGNpdmlsXCJdLFxyXG4gICAgW1wibWFuaW9icmFzXCIsIFwiTWFuaW9icmFzXCJdLFxyXG4gICAgW1wicHJveGltaWRhZFwiLCBcIlByb3hpbWlkYWRcIl0sXHJcbiAgICBbXCJsaW5lYXNcIiwgXCJMw61uZWFzXCJdLFxyXG4gICAgW1wicHJ1ZWJhc1wiLCBcIlBydWViYXNcIl0sXHJcbiAgICBbXCJtb250YWplXCIsIFwiTW9udGFqZVwiXSxcclxuICBdLm1hcCgoW2ssIGxhYmVsXSkgPT4gKFxyXG4gICAgPFJlYWN0LkZyYWdtZW50IGtleT17a30+XHJcbiAgICAgIHsvKiBDRUxEQSBMQUJFTCAqL31cclxuICAgICAgPGRpdlxyXG4gICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICBib3JkZXJSaWdodDogXCIxcHggc29saWQgIzAwMFwiLFxyXG4gICAgICAgICAgcGFkZGluZzogXCI2cHggOHB4XCIsXHJcbiAgICAgICAgICBkaXNwbGF5OiBcImZsZXhcIixcclxuICAgICAgICAgIGFsaWduSXRlbXM6IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICBmb250U2l6ZTogMTIsXHJcbiAgICAgICAgICB3aGl0ZVNwYWNlOiBcIm5vd3JhcFwiLFxyXG4gICAgICAgIH19XHJcbiAgICAgID5cclxuICAgICAgICB7bGFiZWx9XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgey8qIENFTERBIENIRUNLIChDVUFEUk8gR1JBTkRFKSAqL31cclxuICAgICAgPGxhYmVsXHJcbiAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgIGJvcmRlclJpZ2h0OiBcIjFweCBzb2xpZCAjMDAwXCIsXHJcbiAgICAgICAgICBkaXNwbGF5OiBcImZsZXhcIixcclxuICAgICAgICAgIGFsaWduSXRlbXM6IFwic3RyZXRjaFwiLFxyXG4gICAgICAgICAganVzdGlmeUNvbnRlbnQ6IFwic3RyZXRjaFwiLFxyXG4gICAgICAgICAgd2lkdGg6IFwiMTAwJVwiLFxyXG4gICAgICAgICAgaGVpZ2h0OiBcIjEwMCVcIixcclxuICAgICAgICAgIGN1cnNvcjogXCJwb2ludGVyXCIsXHJcbiAgICAgICAgfX1cclxuICAgICAgPlxyXG4gICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcclxuICAgICAgICAgIGNoZWNrZWQ9e2Zvcm0uYXJlYVRyYWJham9bayBhcyBrZXlvZiBGb3JtU3RhdGVbXCJhcmVhVHJhYmFqb1wiXV19XHJcbiAgICAgICAgICBvbkNoYW5nZT17c2V0QXJlYShrIGFzIGtleW9mIEZvcm1TdGF0ZVtcImFyZWFUcmFiYWpvXCJdKX1cclxuICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgIHdpZHRoOiBcIjEwMCVcIixcclxuICAgICAgICAgICAgaGVpZ2h0OiBcIjEwMCVcIixcclxuICAgICAgICAgICAgbWFyZ2luOiAwLFxyXG4gICAgICAgICAgICBjdXJzb3I6IFwicG9pbnRlclwiLFxyXG4gICAgICAgICAgICBhcHBlYXJhbmNlOiBcIm5vbmVcIiwgICAgICAgICBcclxuICAgICAgICAgICAgV2Via2l0QXBwZWFyYW5jZTogXCJub25lXCIsXHJcbiAgICAgICAgICAgIGJvcmRlcjogMCwgICAgICAgICAgICAgICAgICBcclxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmZmZcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZFJlcGVhdDogXCJuby1yZXBlYXRcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZFBvc2l0aW9uOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgICBiYWNrZ3JvdW5kU2l6ZTogXCI3MCVcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZEltYWdlOiBmb3JtLmFyZWFUcmFiYWpvW2sgYXMga2V5b2YgRm9ybVN0YXRlW1wiYXJlYVRyYWJham9cIl1dXHJcbiAgICAgICAgICAgICAgPyBgdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO3V0ZjgsPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCc+PHBhdGggZmlsbD0nYmxhY2snIGQ9J005IDE2LjIgNC44IDEybC0xLjQgMS40TDkgMTkgMjEgN2wtMS40LTEuNHonLz48L3N2Zz5cIilgXHJcbiAgICAgICAgICAgICAgOiBcIm5vbmVcIixcclxuICAgICAgICAgIH19XHJcbiAgICAgICAgLz5cclxuICAgICAgPC9sYWJlbD5cclxuICAgIDwvUmVhY3QuRnJhZ21lbnQ+XHJcbiAgKSl9XHJcbjwvZGl2PlxyXG5cclxuICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250V2VpZ2h0OiBcImJvbGRcIiB9fT5cclxuICAgICAgICAgICAgICAgICAgICAgIDxkaXZcclxuICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICBib3JkZXI6IFwiMXB4IHNvbGlkICMwMDBcIixcclxuICAgICAgICAgICAgICBib3JkZXJCb3R0b206IFwiMHB4XCIsXHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNkNmRjZTVcIixcclxuICAgICAgICAgICAgICBmb250V2VpZ2h0OiBcImJvbGRcIixcclxuICAgICAgICAgICAgICB0ZXh0QWxpZ246IFwiY2VudGVyXCIsXHJcbiAgICAgICAgICAgfX1cclxuICAgICAgICAgID5VbmlkYWQgT3BlcmF0aXZhPC9kaXY+XHJcbiAgICAgICAgICA8ZGl2XHJcbiAgc3R5bGU9e3tcclxuICAgIGRpc3BsYXk6IFwiZ3JpZFwiLFxyXG4gICAgZ3JpZFRlbXBsYXRlQ29sdW1uczogXCJyZXBlYXQoNSwgMWZyIDM0cHgpXCIsXHJcbiAgICBnYXA6IDAsXHJcbiAgICBib3JkZXI6IFwiMXB4IHNvbGlkICMwMDBcIixcclxuICB9fVxyXG4+XHJcbiAge1tcclxuICAgIFtcInVvY1wiLCBcIlVPQ1wiXSxcclxuICAgIFtcInVvYXRcIiwgXCJVT0FUXCJdLFxyXG4gICAgW1widW9iXCIsIFwiVU9CXCJdLFxyXG4gICAgW1wib2NyXCIsIFwiT0NSXCJdLFxyXG4gICAgW1wib21cIiwgXCJPJk1cIl0sXHJcbiAgXS5tYXAoKFtrLCBsYWJlbF0pID0+IChcclxuICAgIDxSZWFjdC5GcmFnbWVudCBrZXk9e2t9PlxyXG4gICAgICB7LyogQ0VMREEgTEFCRUwgKi99XHJcbiAgICAgIDxkaXZcclxuICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgYm9yZGVyUmlnaHQ6IFwiMXB4IHNvbGlkICMwMDBcIixcclxuICAgICAgICAgIHBhZGRpbmc6IFwiNnB4IDhweFwiLFxyXG4gICAgICAgICAgZGlzcGxheTogXCJmbGV4XCIsXHJcbiAgICAgICAgICBhbGlnbkl0ZW1zOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgZm9udFNpemU6IDEyLFxyXG4gICAgICAgICAgd2hpdGVTcGFjZTogXCJub3dyYXBcIixcclxuICAgICAgICB9fVxyXG4gICAgICA+XHJcbiAgICAgICAge2xhYmVsfVxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIHsvKiBDRUxEQSBDSEVDSyAoQ1VBRFJPIEdSQU5ERSkgKi99XHJcbiAgICAgIDxsYWJlbFxyXG4gICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICBib3JkZXJSaWdodDogXCIxcHggc29saWQgIzAwMFwiLFxyXG4gICAgICAgICAgZGlzcGxheTogXCJmbGV4XCIsXHJcbiAgICAgICAgICBhbGlnbkl0ZW1zOiBcInN0cmV0Y2hcIixcclxuICAgICAgICAgIGp1c3RpZnlDb250ZW50OiBcInN0cmV0Y2hcIixcclxuICAgICAgICAgIHdpZHRoOiBcIjEwMCVcIixcclxuICAgICAgICAgIGhlaWdodDogXCIxMDAlXCIsXHJcbiAgICAgICAgICBjdXJzb3I6IFwicG9pbnRlclwiLFxyXG4gICAgICAgIH19XHJcbiAgICAgID5cclxuICAgICAgICA8aW5wdXRcclxuICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXHJcbiAgICAgICAgICBjaGVja2VkPXtcclxuICAgICAgICAgICAgZm9ybS51bmlkYWRPcGVyYXRpdmFbayBhcyBrZXlvZiBGb3JtU3RhdGVbXCJ1bmlkYWRPcGVyYXRpdmFcIl1dXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBvbkNoYW5nZT17c2V0VW5pZGFkKGsgYXMga2V5b2YgRm9ybVN0YXRlW1widW5pZGFkT3BlcmF0aXZhXCJdKX1cclxuICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgIHdpZHRoOiBcIjEwMCVcIixcclxuICAgICAgICAgICAgaGVpZ2h0OiBcIjEwMCVcIixcclxuICAgICAgICAgICAgbWFyZ2luOiAwLFxyXG4gICAgICAgICAgICBjdXJzb3I6IFwicG9pbnRlclwiLFxyXG4gICAgICAgICAgICBhcHBlYXJhbmNlOiBcIm5vbmVcIixcclxuICAgICAgICAgICAgV2Via2l0QXBwZWFyYW5jZTogXCJub25lXCIsXHJcbiAgICAgICAgICAgIGJvcmRlcjogMCxcclxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmZmZcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZFJlcGVhdDogXCJuby1yZXBlYXRcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZFBvc2l0aW9uOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgICBiYWNrZ3JvdW5kU2l6ZTogXCI3MCVcIixcclxuICAgICAgICAgICAgYmFja2dyb3VuZEltYWdlOlxyXG4gICAgICAgICAgICAgIGZvcm0udW5pZGFkT3BlcmF0aXZhW2sgYXMga2V5b2YgRm9ybVN0YXRlW1widW5pZGFkT3BlcmF0aXZhXCJdXVxyXG4gICAgICAgICAgICAgICAgPyBgdXJsKFwiZGF0YTppbWFnZS9zdmcreG1sO3V0ZjgsPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCc+PHBhdGggZmlsbD0nYmxhY2snIGQ9J005IDE2LjIgNC44IDEybC0xLjQgMS40TDkgMTkgMjEgN2wtMS40LTEuNHonLz48L3N2Zz5cIilgXHJcbiAgICAgICAgICAgICAgICA6IFwibm9uZVwiLFxyXG4gICAgICAgICAgfX1cclxuICAgICAgICAvPlxyXG4gICAgICA8L2xhYmVsPlxyXG4gICAgPC9SZWFjdC5GcmFnbWVudD5cclxuICApKX1cclxuPC9kaXY+XHJcblxyXG4gICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICB7LyogRmVjaGEgKi99XHJcbiAgICAgICAgPGRpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICA8ZGl2XHJcbiAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgYm9yZGVyOiBcIjFweCBzb2xpZCAjMDAwXCIsXHJcbiAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBcIjBweFwiLFxyXG4gICAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogXCIjZDZkY2U1XCIsXHJcbiAgICAgICAgICAgICAgZm9udFdlaWdodDogXCJib2xkXCIsXHJcbiAgICAgICAgICAgICAgdGV4dEFsaWduOiBcImNlbnRlclwiLFxyXG4gICAgICAgICAgIH19XHJcbiAgICAgICAgICA+XHJcblxyXG4gICAgICAgICAgRmVjaGFcclxuICAgICAgICAgIDxpbnB1dFxyXG4gICAgICAgICAgICB0eXBlPVwiZGF0ZVwiXHJcbiAgICAgICAgICAgIHZhbHVlPXtmb3JtLmZlY2hhfVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17c2V0VGV4dChcImZlY2hhXCIpfVxyXG4gICAgICAgICAgICBzdHlsZT17eyB3aWR0aDogXCIxMDAlXCIsIHBhZGRpbmc6IDYsIGJvcmRlcjogXCIxcHggc29saWQgIzAwMFwiIH19XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgPGRpdlxyXG4gIHN0eWxlPXt7XHJcbiAgICBkaXNwbGF5OiBcImdyaWRcIixcclxuICAgIGdyaWRUZW1wbGF0ZUNvbHVtbnM6IFwiMC4yZnIgMC4yZnIgMC4yZnIgMC4yZnIgMS41ZnJcIixcclxuICAgIGdhcDogNCxcclxuICAgIG1hcmdpblRvcDogMTAsXHJcbiAgfX1cclxuPlxyXG4gIHsvKiBUSVBPIERFIFRSQUJBSk8gKi99XHJcbiAgPENoZWNrbGlzdEJveFxyXG4gICAgdGl0bGU9XCJUaXBvIGRlIFRyYWJham9cIlxyXG4gICAgb3B0aW9ucz17W1xyXG4gICAgICBbXCJkZXNlbmVyZ2l6YWRhXCIsIFwiRGVzZW5lcmdpemFkYVwiXSxcclxuICAgICAgW1wiZW5lcmdpemFkYVwiLCBcIkVuZXJnaXphZGFcIl0sXHJcbiAgICAgIFtcInByb3hpbWlkYWRcIiwgXCJQcm94aW1pZGFkXCJdLFxyXG4gICAgICBbXCJjb21wbGVqb1wiLCBcIlRyYWJham8gQ29tcGxlam9cIl0sXHJcbiAgICBdfVxyXG4gICAgICB2YWx1ZXM9e2Zvcm0udGlwb1RyYWJham99XHJcbiAgb25Ub2dnbGU9eyhrKSA9PlxyXG4gICAgZW1pdCh7XHJcbiAgICAgIC4uLmZvcm0sXHJcbiAgICAgIHRpcG9UcmFiYWpvOiB7IC4uLmZvcm0udGlwb1RyYWJham8sIFtrXTogIWZvcm0udGlwb1RyYWJham9ba10gfSxcclxuICAgIH0pXHJcbiAgfVxyXG4gIC8+XHJcblxyXG4gIHsvKiBNw4lUT0RPIERFIElOVEVSVkVOQ0nDk04gKi99XHJcbiAgPENoZWNrbGlzdEJveFxyXG4gICAgdGl0bGU9XCJNw6l0b2RvIEludGVydmVuY2nDs25cIlxyXG4gICAgb3B0aW9ucz17W1xyXG4gICAgICBbXCJkZXNwZWplXCIsIFwiRGVzcGVqZVwiXSxcclxuICAgICAgW1wiYXJib2xcIiwgXCJQb3MuIGVuIMOhcmJvbFwiXSxcclxuICAgICAgW1wiY2FuYXN0YVwiLCBcIkNhcnJvIENhbmFzdGFcIl0sXHJcbiAgICBdfVxyXG4gICAgICB2YWx1ZXM9e2Zvcm0udGlwb1RyYWJham99XHJcbiAgb25Ub2dnbGU9eyhrKSA9PlxyXG4gICAgZW1pdCh7XHJcbiAgICAgIC4uLmZvcm0sXHJcbiAgICAgIHRpcG9UcmFiYWpvOiB7IC4uLmZvcm0udGlwb1RyYWJham8sIFtrXTogIWZvcm0udGlwb1RyYWJham9ba10gfSxcclxuICAgIH0pXHJcbiAgfVxyXG4gIC8+XHJcblxyXG4gIHsvKiBUSVBPIFJFRCAqL31cclxuICA8Q2hlY2tsaXN0Qm94XHJcbiAgICB0aXRsZT1cIlRpcG8gUmVkXCJcclxuICAgIG9wdGlvbnM9e1tcclxuICAgICAgW1wiYWVyZWFcIiwgXCJBw6lyZWFcIl0sXHJcbiAgICAgIFtcInN1YnRlXCIsIFwiU3VidGVcIl0sXHJcbiAgICAgIFtcImFwXCIsIFwiQVBcIl0sXHJcbiAgICBdfVxyXG4gICAgICB2YWx1ZXM9e2Zvcm0udGlwb1RyYWJham99XHJcbiAgb25Ub2dnbGU9eyhrKSA9PlxyXG4gICAgZW1pdCh7XHJcbiAgICAgIC4uLmZvcm0sXHJcbiAgICAgIHRpcG9UcmFiYWpvOiB7IC4uLmZvcm0udGlwb1RyYWJham8sIFtrXTogIWZvcm0udGlwb1RyYWJham9ba10gfSxcclxuICAgIH0pXHJcbiAgfVxyXG4gIC8+XHJcblxyXG4gIHsvKiBOSVZFTCBURU5TScOTTiAqL31cclxuICA8Q2hlY2tsaXN0Qm94XHJcbiAgICB0aXRsZT1cIk5pdmVsIFRlbnNpw7NuXCJcclxuICAgIG9wdGlvbnM9e1tcclxuICAgICAgW1wiYnRcIiwgXCJCVFwiXSxcclxuICAgICAgW1wibXRcIiwgXCJNVFwiXSxcclxuICAgICAgW1wiYXRcIiwgXCJBVFwiXSxcclxuICAgIF19XHJcbiAgICAgIHZhbHVlcz17Zm9ybS50aXBvVHJhYmFqb31cclxuICBvblRvZ2dsZT17KGspID0+XHJcbiAgICBlbWl0KHtcclxuICAgICAgLi4uZm9ybSxcclxuICAgICAgdGlwb1RyYWJham86IHsgLi4uZm9ybS50aXBvVHJhYmFqbywgW2tdOiAhZm9ybS50aXBvVHJhYmFqb1trXSB9LFxyXG4gICAgfSlcclxuICB9XHJcbiAgLz5cclxuXHJcbiAgey8qIFRBQkxBIEFDVElWSURBRCAqL31cclxuPEFjdGl2aWRhZFRhYmxlXHJcbiAgcm93cz17YWN0aXZpZGFkUm93c31cclxuICBvbkNoYW5nZT17KGluZGV4LCBwYXRjaCkgPT5cclxuICAgIHNldEFjdGl2aWRhZFJvd3MoKHByZXYpID0+XHJcbiAgICAgIHByZXYubWFwKChyb3csIGkpID0+IChpID09PSBpbmRleCA/IHsgLi4ucm93LCAuLi5wYXRjaCB9IDogcm93KSlcclxuICAgIClcclxuICB9XHJcbi8+O1xyXG48L2Rpdj5cclxuXHJcblxyXG5cclxuICAgICAgXHJcbiAgICA8L2Rpdj5cclxuICApO1xyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgV2lkZ2V0O1xyXG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9