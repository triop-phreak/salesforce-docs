---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5a99b7148914647b07054cfe2b484e1f186ceafb20ad0034cac735535079bec
title: Erstellen von barrierefreien Datenansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36518a951522dc8739757b003de724bfd2dff325c894c30ea61e2fea322ac859
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von barrierefreien Datenansichten

Mit Tableau können Sie Dashboards erstellen, die den Web Content Accessibility Guidelines (Richtlinien für barrierefreie Webinhalte) (WCAG 2.2 AA) entsprechen. Dies ist nützlich, wenn Sie Ihre Dashboards für möglichst viele Personen zugänglich machen möchten oder wenn Ihre Tätigkeit den Anforderungen der [US Section 508](https://www.section508.gov/) oder anderen Gesetzen und Vorschriften zur Barrierefreiheit entsprechen muss. Dazu zählt das Erstellen von Ansichten, die für Benutzer zugänglich sind, die auf einen Screenreader, Braille-Tastaturen, Navigation ausschließlich per Tastatur usw. angewiesen sind.

## Ansichtssteuerungen, die Barrierefreiheit unterstützen

Sie können Tableau Desktop verwenden, um eine barrierefreie Ansicht zu erstellen, die Elemente enthält, die den Richtlinien für barrierefreie Webinhalte (Web Content Accessibility Guidelines, WCAG 2.2 AA) entsprechen, und diese Ansicht dann veröffentlichen und in eine Webseite einbetten, die ebenso WCAG 2.2 AA entspricht.

Das folgende Beispiel zeigt eine Ansicht mit einem Streudiagramm und verschiedenen Elementen, die die Barrierefreiheit verbessern. Weitere Informationen finden Sie unter [Best Practices für das Entwerfen von zugänglichen Ansichten](https://help.tableau.com/current/pro/desktop/de-de/accessibility_best_practice.htm) und [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/pro/desktop/de-de/accessibility_create_view.htm).

![Streudiagramm mit Textboxen barrierefreier Elemente, von 1 bis 8 numeriert](/tableau/current/de-de/pro/desktop/de-de/Img/accessibility_callout1.png)  
Titel (1), Filter mit einem einzelnen und mit mehreren Werten (2), kategorische Legenden (3), Bildunterschriften (4), Registerkarten (5), alternativer Text für visuelle Darstellungen (6), Palette für Farbenblinde (7), Fenster "Daten anzeigen" (8).  

**Hinweis:** Die Palette "Farbenblind" hilft Ihnen bei der Auswahl von Farben, die von Benutzern mit Sehschwäche erkannt werden. Wenn Sie verschiedenen Dimensionswerten Farben zuweisen, achten Sie auf ausreichend Kontrast und darauf, dass die Farben in Bezug auf die Helligkeit nicht zu nahe beieinander liegen.

## Zusätzliche Unterstützung für barrierefreie Ansichten

Zusätzlich zu den in der Abbildung gezeigten Steuerungen unterstützt Tableau außerdem die folgenden Funktionen, damit Sie barrierefreie Ansichten erstellen können:

- Tastaturnavigation
- Programmatischer Kontext für Hilfstechnologien (unter Verwendung von ARIA-Rollen)
- Ein Textäquivalent für Diagramme und Visualisierungen
- Einhaltung von Kontraststandards
- Authentifizierung bei der Anmeldung bei Tableau Server für eigebettete Ansichten
- Alternativer Text für Visualisierungen (Tableau Cloud ab Version 23.2)

**Hinweis:** Wenn Sie eine Datenquelle verwenden, die eine Authentifizierung erfordert, können Sie beim Veröffentlichen die Anmeldeinformationen für die Datenquelle einbetten, um zu verhindern, dass die Authentifizierungsseite angezeigt wird. Dadurch wird der Inhalt zugänglicher gemacht. Informationen über das Einbetten von Anmeldeinformationen für die Datenquelle finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm), "Festlegen des Authentifizierungstyps", Abschnitt "Eingebettetes Kennwort".

## Weitere Ressourcen

Die folgenden externen Ressourcen können Ihnen beim Design von barrierefreien Ansichten helfen.

- [Web Content Accessibility Guidelines (Richtlinien für barrierefreie Webinhalte)](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Tipps und Tools für Farbkontrast](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Farbkontrastanalyse](https://www.paciellogroup.com/resources/contrastanalyser/)

**Haftungsausschluss:** Bitte beachten Sie: Diese Links zu externen Websites werden so weit wie möglich richtig, aktuell und relevant gehalten. Tableau kann jedoch nicht die Richtigkeit oder Aktualität des Inhalts auf den Seiten dieser externen Anbieter gewährleisten. Bei Fragen zu den Inhalten wenden Sie sich direkt an die externe Website.

Informationen, Richtlinien und Beispiele zum Erstellen von barrierefreien Ansichten finden Sie in den folgenden Themen in diesem Abschnitt.

## Andere Artikel in diesem Abschnitt