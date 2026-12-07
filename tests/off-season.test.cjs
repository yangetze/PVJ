const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const read = file => readFileSync(join(__dirname, '..', file), 'utf8');

function renderSharedNavigation(pathname) {
    const header = {};
    const footer = {};
    const menu = { addEventListener() {}, querySelectorAll() { return []; } };
    vm.runInNewContext(read('config.js') + '\n' + read('components.js'), {
        window: { location: { pathname } },
        document: {
            querySelector: selector => selector === 'header' ? header : footer,
            getElementById: () => menu,
        },
    });
    return header.innerHTML + footer.innerHTML;
}

test('la portada muestra el cierre incluso sin JavaScript y no anuncia cupos', () => {
    const html = read('index.html');
    assert.match(html, /La edición 2026 ya terminó/);
    assert.doesNotMatch(html, /Registrarme Ahora|Apartar mi cupo|todavía hay campo|schema\.org\/InStock|"@type": "Event"/i);
    assert.match(html, /agosto de 2026/);
    for (const script of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        assert.doesNotThrow(() => JSON.parse(script[1]));
    }
});

test('la navegación compartida y sus alternativas sin JavaScript no enlazan al formulario anterior', () => {
    for (const file of ['index.html', 'pagos.html', 'donaciones.html', 'mercancia.html']) {
        const html = read(file);
        const fallback = html.match(/<noscript>\s*<nav[\s\S]*?<\/noscript>/)?.[0];
        assert.ok(fallback, file);
        const shared = renderSharedNavigation('/' + file);
        for (const nav of [fallback, shared]) {
            assert.doesNotMatch(nav, /docs\.google\.com\/forms|Inscribirme|Reportar Pago/i, file);
            assert.match(nav, /donaciones\.html/, file);
            assert.match(nav, /mercancia\.html/, file);
        }
    }
});

test('la URL de pagos y la redirección antigua llevan a un aviso, no a instrumentos de pago', () => {
    const html = read('pagos.html');
    assert.match(html, /No realices nuevos pagos de inscripción/);
    assert.match(html, /mailto:contacto@pvjcampamento\.com/);
    assert.doesNotMatch(html, /forms\.gle|data-copy|euroInput|Reportar mi pago/i);
    for (const id of ['calculadora', 'reportar', 'datos-pago']) assert.match(html, new RegExp('id="' + id + '"'));
    const calculator = read('calculadora.html');
    assert.match(calculator, /url=pagos\.html/);
    assert.match(calculator, /href="pagos\.html"/);
    assert.doesNotMatch(calculator, /euroInput|Tasa Euro BCV/i);
});
