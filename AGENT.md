# WSC_SWPlugin_CmsGridBlocksSections

## Projektbeschreibung

Shopware 6.7 Plugin zur Bereitstellung flexibler CMS Grid-Layouts im Shopping Experience Builder.
Das Plugin bietet zwei Typen:

1. **Custom CMS Sections (Priorität):**
   Eigene Sektionstypen mit 2–6 Spalten. Innerhalb jeder Spalte können beliebig viele
   Standard-Blöcke übereinander platziert werden (natives Shopware-Verhalten für Sektionen).
   Pro Spalte sind Bootstrap-Klassen für Breite, Sichtbarkeit und Reihenfolge konfigurierbar.

2. **Custom CMS Blocks:**
   Eigene Blöcke mit 2–6 Slots (je ein CMS-Element pro Slot). Gedacht für einfachere
   Layouts, bei denen pro Spalte nur ein Element (Bild, Text, etc.) benötigt wird.
   Dieselben Konfigurationsoptionen wie bei den Sections.

### Gemeinsame Features beider Typen

- **Spaltenanzahl:** 2, 3, 4, 5, 6 Spalten
- **Bootstrap-Kompatibilität der Spalten:**
    - 2 Spalten → `col-12 col-md-6` (Bootstrap nativ: 12/2 = 6)
    - 3 Spalten → `col-12 col-md-4` (Bootstrap nativ: 12/3 = 4)
    - 4 Spalten → `col-12 col-md-3` (Bootstrap nativ: 12/4 = 3)
    - 5 Spalten → kein natives Bootstrap-col-* → für 5 spalten siehe Doku: https://getbootstrap.com/docs/5.3/layout/grid/#row-columns
    - 6 Spalten → `col-12 col-md-2` (Bootstrap nativ: 12/6 = 2, passt perfekt)
- **Pro-Spalte Bootstrap-Klassen (alle per Freitext-Eingabe im Admin):**
    - Breite: z.B. `col-12 col-md-6 col-lg-4`
    - Sichtbarkeit: z.B. `d-none d-md-flex`
    - Reihenfolge: z.B. `order-md-2`
- **Zeilen-Einstellungen:** `g-*` Gutter-Klasse, `align-items-*`, `justify-content-*`
- Konfiguration wird als `block.config` bzw. `section.config` in der DB gespeichert
  und im Twig-Template als CSS-Klassen ausgegeben – kein Inline-CSS

## Technologie-Stack

- Shopware: 6.7.x (Plugin-System, kein App/Meteor-SDK)
- PHP: 8.4+
- Admin: Classic Vue.js Plugin-Approach (`Shopware.Component.register`, `cmsService`)
- Frontend: Twig + SCSS (Bootstrap 5 Klassen des Shopware Storefronts)
- Plugin-Namespace: `WSC\WSCSWPluginCmsGridBlocksSections`
- Plugin-Klasse: `WSCSWPluginCmsGridBlocksSections`
- Lizenz: GPL-3.0-or-later
- Autor: Christian – web-seo-consulting.eu

## Verzeichnisse

- **Plugin-Quellcode (nur hier editieren):**
  ~/Entwicklungsumgebung/GitLab/SW-Plugins/wsc_swplugin_cmsgridblockssections

- **DDEV Test-Shop (nur lesen/testen, NIEMALS direkt editieren):**
  ~/Entwicklungsumgebung/ddev/sw6-plugin

- **Deployment-Zielpfad im DDEV-Shop:**
  ~/Entwicklungsumgebung/ddev/sw6-plugin/custom/plugins/wsc_swplugin_cmsgridblockssections
  Claude kopiert geänderte Dateien vom Plugin-Quellcode dorthin.
  Niemals direkt im DDEV-Shop editieren.

## DDEV-Befehle

Für ddev-Befehle immer zuerst in das DDEV-Verzeichnis wechseln:
```
cd ~/Entwicklungsumgebung/ddev/sw6-plugin
```

Nach Änderungen am Admin-JS muss ein Build ausgeführt werden:
```
ddev exec bin/console plugin:install --activate WSCSWPluginCmsGridBlocksSections
ddev exec bin/console assets:install
ddev exec npm --prefix vendor/shopware/administration/Resources/app/administration run build
```

## Ausgangsbasis: Shopware Standard-Plugin-Template

Das Plugin wird NICHT von Grund auf erstellt. Als Ausgangsbasis dient ein per
`bin/console plugin:create` generiertes Standard-Plugin.
Dieses Template enthält Verzeichnisse und Dateien, die für dieses Plugin nicht benötigt werden.

**Claude Code muss am Ende der Implementierung alle nicht benötigten Dateien und
Verzeichnisse aus dem Template entfernen**, die nicht zur unten definierten
Plugin-Struktur gehören (z.B. leere Migration-Ordner, nicht genutzte Controller,
überflüssige services.xml falls kein PHP-Service registriert wird, etc.).

## Fachliche Anforderungen

### A) Custom CMS Sections (Priorität)

Eine Section in Shopware ist ein horizontales Segment einer Seite. Sie enthält Spalten-Bereiche,
in die der Content-Redakteur beliebig viele Blöcke per Drag & Drop einsetzen kann.
Genau das wird hier genutzt: Jede Spalte ist ein eigenständiger Block-Container.

Analog für 3col (+ col3-Felder), 4col (+ col4-Felder), 5col (+ col5-Felder), 6col (+ col6-Felder).

#### Section-Komponente im Admin (Twig-Template)

**Hinweis für Claude Code:** Die genaue Implementierung der Admin-Section-Komponente muss sich
an vorhandenen Shopware-Section-Komponenten orientieren (z.B. `sw-cms-section-default` in
`vendor/shopware/administration/Resources/app/administration/src/module/sw-cms/sections/`).
Diese Dateien im DDEV-Shop als Referenz lesen, bevor die Komponente implementiert wird.
Insbesondere die `sectionPosition`-Logik (wie Blöcke einer Spalte zugeordnet werden) ist
dort dokumentiert und muss exakt übernommen werden.
Siehe auch Shopware Doku: https://developer.shopware.com/docs/guides/plugins/plugins/

### B) Custom CMS Blocks

Ein Block hat feste Slots (eine Spalte = ein Slot = ein CMS-Element).
Gedacht für einfache Layouts ohne Mehrfach-Blöcke pro Spalte.

Analog für 3col (col1–col3), 4col (col1–col4), 5col (col1–col5), 6col (col1–col6).

Analog für 3col–6col mit entsprechend mehr Spalten-Divs.

## Implementierungsreihenfolge für Claude Code

1. **Template sichten:** Vom `create:plugin`-Template erzeugte Dateien prüfen,
   nicht benötigte Ordner/Dateien identifizieren (noch nicht löschen – erst am Ende)
2. **Plugin-Klasse** anpassen (Namespace, Klassen-Name, composer.json)
3. **Zuerst Custom Sections** implementieren (Priorität lt. Anforderung):
    - Shopware-Core-Sections als Referenz lesen:
      `vendor/shopware/administration/Resources/app/administration/src/module/sw-cms/sections/`
    - `wsc-grid-section-2col` vollständig implementieren (Admin-JS + Storefront-Twig)
    - 3col, 4col, 5col, 6col analog
4. **Dann Custom Blocks** implementieren:
    - `wsc-grid-block-2col` vollständig (Admin-JS + Config + Preview + Storefront-Twig)
    - 3col, 4col, 5col, 6col analog
5. **Snippets** anlegen (de-DE + en-GB + fr-FR)
6. **Template aufräumen:** Alle vom `create:plugin`-Template stammenden, nicht
   benötigten Dateien und Verzeichnisse entfernen (Migrations/, leere Controller/,
   überflüssige services.xml, etc.) – sodass nur die in der Plugin-Struktur oben
   definierten Dateien verbleiben
7Admin-Build + DDEV-Test

## Kritische Hinweise für Claude Code

- **Shopware-Core als Referenz lesen:** Vor der Implementierung der Admin-Section-Komponente
  immer die bestehenden Section-Typen in `vendor/shopware/administration/Resources/app/
  administration/src/module/sw-cms/sections/` lesen. Nur dort ist die korrekte
  Komponenten-Struktur für Sections (insb. der Block-Splitter per `sectionPosition`) sichtbar.

- **Section vs. Block:** Sections haben keine Slots im Shopware-Sinne. Blöcke werden per
  `sectionPosition` (Spalten-ID) einer Sektion zugeordnet. Dieser Wert muss im Admin-JS beim
  Hinzufügen eines Blocks zur Section korrekt gesetzt werden.

- **5-Spalten:** Bootstrap bietet kein natives `col-*` für 5 Spalten im 12er-Grid.
  Bitte hier die Doku von Bootstrap lesen: https://getbootstrap.com/docs/5.3/layout/grid/#row-columns

- **Admin-Build erforderlich:** Jede Änderung an Admin-JS-Dateien erfordert einen Build
  (`npm run build` im Administration-Verzeichnis oder via DDEV). Ohne Build sind Änderungen
  im Admin nicht sichtbar.

- **Kein PHP-CMS-Service nötig:** Blocks und Sections werden rein über JavaScript im Admin
  registriert. PHP wird nur für die Plugin-Klasse selbst benötigt.

- **Template-Naming ist exakt:** Storefront-Block-Templates müssen exakt dem Muster
  `cms-block-{blockName}.html.twig` folgen. Sections folgen dem Muster
  `cms-section-{sectionName}.html.twig`. Abweichungen führen zu nicht gerenderten Layouts.

- **Template aufräumen nicht vergessen:** Am Ende der Implementierung alle nicht benötigten
  Dateien aus dem `create:plugin`-Template entfernen, sodass nur die in der Plugin-Struktur
  oben definierten Dateien vorhanden sind.

## Verbotene Aktionen (projektspezifisch)

- NIEMALS Dateien direkt im DDEV-Shop bearbeiten
- NIEMALS Shopware-Migrationen ohne Bestätigung ausführen
- NIEMALS Block-/Section-Namen nach der ersten Verwendung umbenennen
  (bricht bestehende CMS-Layouts in der Datenbank)
- NIEMALS Inline-CSS für Grid-Layouts verwenden – ausschließlich Bootstrap-Klassen
  als CSS-Klassen-Strings ausgeben
- NIEMALS ohne vorherige Referenz-Lektüre der Core-Section-Komponenten
  mit der Section-Implementierung beginnen

## Die Grunderstellung ist abgeschlossen. Bitte immer auf meinen Prompt warten und nichts machen!