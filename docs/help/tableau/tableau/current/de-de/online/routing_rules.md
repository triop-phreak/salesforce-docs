---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58f020ed3bda861f5e2a04a5aed1dd282c89c5a63afd0d7baab0ddc5be0ba241
title: Verwalten von Routingregeln
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/de-de/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 101ecb68f713d5f79c9020cd679c485084889701ebfd55acd502ad24d3fec950
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Routingregeln

Routingregeln bestimmen, von welchem Tableau Bridge-Pool der Datenverkehr für bestimmte Domänen verarbeitet wird. Optional kann die Zuordnung zusätzlich anhand des zugehörigen Tableau-Projekts erfolgen.

**Hinweis:** Routingregeln ersetzen die Zulassungsliste privater Netzwerke und ermöglichen stattdessen domänen- und projektbasiertes Routing.Vorhandene Einträge in der Zulassungsliste werden in Routingregeln vom Typ **Zulassen** umgewandelt und denselben Pools zugewiesen. Sie müssen sie deshalb nicht erneut erstellen.

## Voraussetzungen

- Erstellen Sie vor der Erstellung einer Zulassungsregel mindestens einen nicht standardmäßigen Pool.
- Ermitteln Sie die Zieldomänen (z. B. myco.com, \*.myco.com, 172.16.0.0).

**Hinweis:** Tableau-eigene Domänen wie \*.tableau.com werden nicht unterstützt.

## Regelbedingungen

Jede Routingregel besteht aus drei konfigurierbaren Parametern:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Bedingung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschreibung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Erforderlich</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Regeltyp</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Zulassen</b> leitet den passenden Datenverkehr an einen bestimmten Pool weiter.<b>Blockieren</b> verhindert, dass Bridge Datenverkehr weiterleitet, der mit der Regel übereinstimmt.Blockierungsregeln werden keinem Pool zugewiesen.Regeln müssen eindeutig sein.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domäne</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der Domänenname oder die IP-Adresse, für die die Regel gilt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Projekt</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ein oder mehrere Tableau-Projekte (einschließlich verschachtelter Unterprojekte), für die die Regel gelten soll.Wenn Sie das Feld leer lassen, gilt die Regel für die Domäne in allen Projekten.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Optional</p></td></tr></tbody></table>

**Hinweis**: Jede Kombination von Regeln muss eindeutig sein.Bedingungen auf Projektebene gelten nur für Ressourcen, die über Tableau Desktop oder Tableau Prep veröffentlicht werden.Durch Webdokumenterstellung erzeugte Inhalte werden nur nach Domäne ausgewertet.

## Pools und Routingregeln

Bridge-Pools verteilen Live-Abfragen und Extraktaktualisierungen auf die ihnen zugewiesenen Bridge-Clients.Routingregeln bestimmen, an welchen Pool eine bestimmte Abfrage geleitet wird: Wenn eine Abfrage mit der Domäne (und dem Projekt, falls angegeben) einer Regel übereinstimmt, leitet Bridge sie an den Pool dieser Regel weiter, anstatt auf den Standardpool zurückzugreifen.

**Hinweis**: Erstellen Sie Ihre Zielpools vor dem Einrichten von Routingregeln.Eine **Zulassen**\-Regel erfordert zum Empfangen von Datenverkehr mindestens einen Pool, der nicht der Standardpool ist.

## Erstellen einer Routingregel

1. Wechseln Sie auf der Seite **Einstellungen** Ihrer Site zum Abschnitt **Routingregeln**.
2. Klicken Sie auf **\+ Routingregel hinzufügen**.
3. Wählen Sie für **Regeltyp** die Option **Zulassen** oder **Blockieren** aus.
4. Geben Sie unter **Regeldetails** in „Domäne“ die Domäne ein, auf die die Regel zutrifft.
5. (Optional) Wählen Sie unter **Projekt** ein oder mehrere Projekte aus, die Sie in den Geltungsbereich der Regel aufnehmen möchten.Verwenden Sie das Suchfeld, oder erweitern Sie ein Projekt und wählen Sie Unterprojekte oder Ordner aus.
    
    Um die Regel unabhängig vom Projekt auf die Domäne anzuwenden, lassen Sie **Projekt** leer.
6. Wenn Sie **Zulassen** ausgewählt haben, wählen Sie den **Pool** aus, der den jeweiligen Datenverkehr verarbeitet.
7. Klicken Sie auf **Save** (Speichern).

Wenn eine neue Regel mit einer bereits vorhandenen Regel identisch ist, wird sie nicht gespeichert.Bei der Regel wird ein Warnsymbol angezeigt, bis sie so geändert wird, dass sie sich eindeutig von der anderen unterschiedet.

![](/tableau/current/de-de/online/de-de/Img/routing_rule_441x449.png)

**Hinweis:** Projektbasierte Bedingungen gelten derzeit nur für mit Bridge verbundene Ressourcen, die über Tableau Desktop oder Prep veröffentlicht werden.Über die Webdokumenterstellung veröffentlichte Inhalte können nur nach Domäne gefiltert werden, da zum Zeitpunkt der Regelauswertung keine Projektinformationen für diese Inhalte verfügbar sind.

## Bearbeiten einer Routingregel

1.Suchen Sie in der Tabelle **Routingregeln** nach der Regel, die Sie ändern möchten.

2.Klicken Sie in der Spalte **Aktionen** auf das Bearbeitungssymbol.

3.Aktualisieren Sie den Regeltyp, die Domäne, die Projektauswahl oder den Pool, und klicken Sie dann auf **Speichern**.

Wenn die bearbeitete Regel ein Duplikat einer vorhandenen Regel ist, können Sie sie nicht speichern.Das Warnsymbol wird so lange angezeigt, bis Sie die Regel so ändern, dass sie eindeutig ist.

## Löschen einer Routingregel

Klicken Sie in der Spalte **Aktionen** auf das Löschsymbol neben der Regel.Sie können gelöschte Regeln nicht wiederherstellen.Der Datenverkehr folgt automatisch der nächsten passenden Regel oder wird an den Standard-Pool weitergeleitet.

**Hinweis:** Blockierungsregeln gelten für die gesamte Site.Es gibt keine Möglichkeit, eine Domäne nur für ausgewählte Projekte zu blockieren.

## Anzeigen und Organisieren von Routingregeln

Verwenden Sie das Dropdown-Menü **Ansicht nach** über der Tabelle der Routingregeln, um die Gruppierung der Regeln zu ändern.Regeln können gruppiert werden nach:

- **Routingregeln:** Zeigt pro Regel eine Zeile an und ist die Standardansicht.
- **Domänen:** Gruppiert Regeln nach Domäne und zeigt die Anzahl der Regeln für jede Domäne sowie einen Schnellzugriff an, über den eine weitere Regel zu dieser Domäne hinzugefügt werden kann.
- **Pools:** Gruppiert Regeln nach dem Pool, zu dem sie den Datenverkehr weiterleiten.
- **Regeltyp:** Gruppiert Regeln nach **Zulassen** oder **Blockieren**.

Wenn eine Regel mehr als ein Projekt enthält, klicken Sie auf das Symbol ⓘ neben der Regel, um die vollständige Liste der Projekte (und Unterprojekte) anzuzeigen, für die sie gilt.Ein Warnsymbol in der Spalte **Status** weist darauf hin, dass die Regel Aufmerksamkeit erfordert.Beispielsweise wird ein Warnsymbol angezeigt, wenn ein Projekt, auf das die Regel verweist, aus Ihrer Site gelöscht wurde.Bearbeiten Sie die Regel und aktualisieren oder entfernen Sie danach das betroffene Projekt.

## Migrieren über die Zulassungsliste für private Netzwerke

Routingregeln ersetzen die Zulassungsliste für private Netzwerkdomänen. Wenn Sie die Zulassungsliste verwendet haben, um Domänen Pools zuzuordnen, werden Ihre vorhandenen Einträge automatisch zu Routingregeln vom Typ **Zulassen**, die auf dieselben Pools verweisen.Sie müssen die Einträge nicht erneut erstellen.

Der **Standard-Pool** bleibt nach der Migration zwecks Abwärtskompatibilität verfügbar, ist aber nicht mehr die empfohlene Methode der Routing-Verwaltung.Wenn Sie mehr Kontrolle benötigen, erstellen Sie dedizierte Pools und legen Sie mithilfe von Routingregeln fest, welchen Domänen und gegebenenfalls Projekten diese zugeordnet werden.

## Projektbasiertes Routing

Wenn eine Routingregel eine Projektbedingung enthält, wertet Bridge das Projekt aus, das die abgefragte Datenquelle oder virtuelle Verbindung enthält.Bridge berücksichtigt dabei nicht das Projekt, in dem sich die Arbeitsmappe oder das Schema befindet, die bzw. das diese Verbindung verwendet.In den meisten Fällen befinden sich alle im selben Projekt.Unterschiede können jedoch beispielsweise dann auftreten, wenn eine Datenquelle zu einem bestimmten Projekt gehört, aber von Arbeitsmappen in anderen Projekten verwenden wird.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Inhaltstyp</td><td style="font-weight: bold;">Für das Routing verwendetes Projekt</td></tr><tr><td>Extraktaktualisierung für veröffentlichte Datenquellen (PDS) oder virtuelle Verbindungen (VConns)</td><td>PDS- oder VConn-Projekt</td></tr><tr><td>Arbeitsmappe mit einer Direktverbindung zu einem PDS</td><td>PDS-Projekt</td></tr><tr><td>Arbeitsmappe auf VConn (live)</td><td>VConn-Projekt</td></tr><tr><td>Arbeitsmappe → direkte Datenbank/Datei (EDS)</td><td>Arbeitsmappenprojekt</td></tr><tr><td>Schema auf PDS (live)</td><td>PDS-Projekt</td></tr><tr><td>Schema auf VConn (live)</td><td>VConn-Projekt</td></tr><tr><td>Schema → direkte Datenbank / Datei</td><td>Schemaprojekt</td></tr><tr><td>PDS mit einer Direktverbindung zu einer VConn</td><td>VConn-Projekt</td></tr><tr><td>Zusammenführbare Datenquelle (nicht im MVP)&nbsp;– PDS2 auf PDS1 (live)</td><td>PDS1-Projekt</td></tr><tr><td>Arbeitsmappe auf zusammenführbarer Datenquelle (PDS2 auf PDS1 live)</td><td>PDS1-Projekt</td></tr><tr><td>Schema auf zusammenführbarer Datenquelle</td><td>Nicht unterstützt</td></tr></tbody></table>

## Auswirkungen auf freigegebene Datenquellen

Wenn eine Datenquelle in einem freigegebenen oder zentralen Projekt (z. B. „BITeam“) von Arbeitsmappen in einem Projekt einer anderen Abteilung (z. B. „Finance“) verwendet wird, werden Abfragen an diese Datenquelle basierend auf dem freigegebenen Projekt weitergeleitet.Um Abfragen aus unterschiedlichen Abteilungen an unterschiedliche Pools weiterzuleiten, veröffentlichen Sie eine Kopie der Datenquelle im Projekt jeder Abteilung, anstatt eine Datenquelle für mehrere Projekte freizugeben.

## Einschränkungen

- Routingregeln unterstützen keine zusammenführbaren Datenquellen.Das Routingverhalten einer Arbeitsmappe, die auf einer zusammenführbaren Datenquelle basiert, ist nicht definiert.
- Bei durch Webdokumenterstellung erzeugten Inhalten erfolgt die Zuordnung zu Routingregeln nur anhand der Domäne.Projektbasierte Bedingungen sind nicht verfügbar.(siehe [Hinweis](#Note:)).
- Die Bearbeitung mehrerer Routingregeln auf einmal wird derzeit nicht unterstützt.So ist beispielsweise das gleichzeitige Ändern der Domäne oder des Pools bei mehreren Regeln nicht möglich.