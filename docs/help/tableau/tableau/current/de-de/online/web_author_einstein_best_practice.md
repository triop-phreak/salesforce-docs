---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93f40bbf577e9b6d8b5e41578d09d4232e4754d2939e22a3cd63364c4036e073
title: Best Practices für Tableau Agents
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/web_author_einstein_best_practice.md
canonical_url: https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58b9ef212e47ff1117a6349e5bfd8d326e1876f0aafa2828151314bf7b07a0ca
description: Frequently asked questions about using Tableau Agent.
products:
  - Data Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Best Practices für Tableau Agents

Tableau Agent versucht, sowohl die Absicht hinter Ihren Fragen als auch den Kontext Ihrer Daten und Ihres Unternehmens bestmöglich zu verstehen.Doch ohne für KI optimierte Daten kann Tableau Agent falsche Ergebnisse liefern.

In diesem Artikel werden einige Maßnahmen beschrieben, mit denen Sie sicherstellen können, dass Sie mit Tableau Agent optimale Ergebnisse erzielen.

## Allgemeine Informationen

### Verwenden Sie saubere, gut modellierte Daten

Schlecht aufbereitete Daten erschweren die Analyse. Tableau Agent ist für die Analyse ausgelegt, und nicht für die Bereinigung und Aufbereitung Ihrer Daten.

- **Ja**: Bereinigen Sie Ihre unaufbereiteten Daten und bereiten Sie sie vor der Analyse vor.Verwenden Sie [Tableau Agent in Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_einstein.htm), um Ihre Daten zu bereinigen.
    - **Nein**: Erwarten Sie nicht, dass ein Analyse-Agent die Datenvorbereitung durchführt.
- **Ja**: Verwenden Sie Beziehungen in der Datenmodellierung.
    - **Nein**: Verwenden Sie keine Datenverschmelzung.Tableau Agent versteht keine Verschmelzung und kann nur mit der primären Datenquelle verwendet werden.
- **Ja**: Verwenden Sie zertifizierte Datenquellen, und aktualisieren Sie sie für die KI-Nutzung.
- **Ja**: Blenden Sie nicht benötigte Felder aus.Wenn ein Feld nicht zum Erstellen von Visualisierungen verwendet werden soll, sollte es auch für Tableau Agent nicht sichtbar sein.

### Verwenden Sie eindeutige Feldnamen und Beschreibungen

Tableau Agent versteht Daten nicht auf die gleiche Weise wie ein Mensch.Ohne treffende Namen und Beschreibungen kann es sein, dass Tableau Agent ein Feld falsch interpretiert oder unklar ist, welches Feld abgefragt werden soll.Vermeiden Sie Unklarheiten darüber, wie Daten für eine Analyse verwendet werden.

- **Ja**: Verwenden Sie eindeutige, beschreibende und vollständige Feldnamen.
    - **Nein**: Vermeiden Sie Feldnamen wie „Alter“, wenn eine präzisere Bezeichnung wie „Alter des Falls bei Abschluss“ möglich ist.
    - **Nein**: Verwenden Sie keine Abkürzungen oder mehrdeutige Felder wie „P\_ID“ oder „Name“.
    - **Nicht empfohlen**: Doppelte Feldnamen oder zu ähnliche Namen verwenden.Zum Beispiel „Region1“, „Region1\_copy“.Verwenden Sie für jedes Feld einen eindeutigen Namen oder blenden Sie Duplikate aus, wenn diese in Ihrer Analyse nicht benötigt werden.
- **Ja**: Geben Sie eine Beschreibung an, die definiert, worum es sich bei dem Feld handelt.
- **Ja**: Geben Sie den geschäftlichen Kontext und die zu erwartenden Synonyme an.
    - **Nein**: Gehen Sie nicht davon aus, dass alle Benutzer ein Feld immer mit seiner offiziellen Bezeichnung benennen.
- **Ja**: Beschreiben Sie, wie das Feld normalerweise in der Analyse verwendet wird und wie es sich von ähnlichen Feldern unterscheidet.
    - **Nein**: Kopieren Sie keine Beschreibungen zwischen ähnlichen Feldern.
- **Ja**: Halten Sie die Beschreibungen der Salesforce-Standardfelder aktuell.
- **Ja**: Dokumentieren Sie unternehmensspezifische Geschäftslogik und Besonderheiten in den Daten (z. B. wie Nullwerte zu interpretieren sind oder wann „Rechnungsdatum“ anstelle von „Kaufdatum“ verwendet werden sollte).

### Erstellen von Geschäftseinstellungen

_Gilt nur für Tableau Agent in Dashboards in der Dashboard F&A-Funktion_

Damit Tableau Agent das Geschäftswissen Ihres Unternehmens berücksichtigt, können Sie geschäftliche Einstellungen definieren.Geschäftliche Einstellungen können beispielsweise Ihre unternehmensweiten Regeln, Terminologie und Geschäftslogik umfassen (z. B. die Definition von Geschäftsjahren oder Bestandsschwellenwerten).

Ab Version 2026.3 kann Tableau Agent in Dashboards mit Tableau Knowledge integriert werden, um globale geschäftliche Einstellungen zu erfassen.Tableau Knowledge ist eine Unternehmenslösung für das Wissensmanagement, die KI-Agenten hilft, die Daten und den geschäftlichen Kontext Ihrer Organisation zu verstehen, indem sie Inhalte von Tableau Cloud und geschäftliches Wissen zu Live-Wissensgraphen verknüpft.Weitere Informationen finden Sie unter [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm).

Geschäftliche Einstellungen können auf zwei Ebenen konfiguriert werden:

- **Globale geschäftliche Einstellungen** (definiert in Tableau Knowledge):
    
    - Diese werden global für einen gesamten Wissensgraphen in Tableau Knowledge festgelegt.
    - Tableau Agent nutzt diese globalen Einstellungen beim Beantworten von Benutzerfragen, die über Funktionen zur natürlichen Sprachverarbeitung verarbeitet werden, sofern die Arbeitsmappe als Knoten im Wissensgraphen enthalten ist und dieser Graph der Standardgraph ist.
        
        **Hinweis**: In Tableau Knowledge festgelegte globale Einstellungen gelten während der Abfrageauswertung, werden jedoch bei der Abfrage oder Auflistung geschäftlicher Einstellungen direkt über Tableau Agent in Dashboard-F&A nicht angezeigt.Tableau Knowledge muss in den Site-Einstellungen aktiviert sein.Tableau Knowledge ist nur in Tableau Cloud verfügbar.Weitere Informationen finden Sie unter [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).

- **Geschäftliche Einstellungen auf Arbeitsmappenebene** (konfiguriert in den Arbeitsmappen-/Dashboard-Einstellungen):
    
    - Sie können hochgeladen oder direkt zu einer Arbeitsmappe in Tableau hinzugefügt werden.
    - Tableau Agent verwendet diese Einstellungen beim Beantworten von Benutzerabfragen zu Dashboards in dieser Arbeitsmappe.
    - Geschäftliche Einstellungen für Arbeitsmappen werden angezeigt, wenn die Liste der Einstellungen für diese Arbeitsmappe angefordert oder überprüft wird.
    - Tableau Knowledge nimmt diese geschäftlichen Einstellungen der Arbeitsmappe bei der Veröffentlichung automatisch auf und ordnet sie dem Arbeitsmappenknoten zu, sofern dieser im Wissensgraphen enthalten ist.
    - Wenn Sie unter Verwendung von Tableau Agent in Dashboard F&A nach einer Liste geschäftlicher Einstellungen fragen, gibt Tableau Agent nur die geschäftlichen Einstellungen auf Arbeitsmappenebene zurück.

Weitere Informationen finden Sie unter [Verbessern der Antwortqualität für Dashboard F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

Beachten Sie beim Erstellen Ihrer Datei mit geschäftlichen Einstellungen folgende Richtlinien:

- **Empfohlen**: Erstellen Sie klare, präzise und individuelle Einstellungen, die am Anfang jedes Einstellungselements mit einem Hashtag (#) gekennzeichnet sind.Tableau Agent liest diesen Zeileneintrag als Trennzeichen zwischen Einstellungen.Sie können zwischen diesem Trennzeichen eine oder mehrere zusätzliche Zeilen einfügen, um die geschäftliche Einstellung näher zu erläutern.
    
    Beispiel:
    
    \# Umsatz ist in US-Dollar angegeben
    
    Formatieren Sie mit einem Dollarzeichen ($), verwenden Sie Kommas als Tausendertrennzeichen.Geben Sie keine Cent an.
    
    - **Nicht empfohlen**: Erstellen Sie keine geschäftlichen Einstellungen auf Arbeitsmappenebene, die mit den in Tableau Knowledge definierten globalen geschäftlichen Einstellungen in Konflikt stehen.
        
        Tableau Agent kann sich bei der Beantwortung von Fragen sowohl auf globale geschäftliche Einstellungen als auch auf geschäftliche Einstellungen auf Arbeitsmappenebene beziehen.Widersprüchliche geschäftliche Einstellungen können Tableau Agent verwirren.
        
        **Hinweis**: Dies gilt nur, wenn Sie Tableau Knowledge verwenden und Ihre Arbeitsmappe als Knoten im Wissensgraphen enthalten ist.
    - **Nicht empfohlen**: Mehr als 50 Einstellungen oder über 8.000 Zeichen angeben.
        
        **Hinweis**: Die Begrenzung auf 8.000 Zeichen beginnt ab der ersten gültigen Kopfzeile mit Einstellungen und schließt Leerzeichen mit ein (ausgenommen Frontmatter).Wenn eine Datei länger als 8.000 Zeichen ist, werden die Einstellungen der Reihe nach bis zu diesem Grenzwert geladen.Außerdem darf die Gesamtdateigröße (einschließlich Frontmatter) 500 KB nicht überschreiten.
    - **Nicht empfohlen**: Komplexe Anweisungen hinzufügen.Teilen Sie Anweisungen stattdessen in einfache, eindeutige Präferenzen auf.
- **Empfohlen**: Beziehen Sie sich direkt auf exakte Feldnamen oder berechnete Felder in Ihrer Datenquelle, um zu klären, für welche Felder Ihre geschäftliche Einstellung gilt.
    
    - **Nicht empfohlen**: Verwenden Sie keine vagen oder mehrdeutigen Feldreferenzen, sodass Tableau Agent erraten muss, auf welches Feld oder welche Metrik Sie sich beziehen.
- **Empfohlen**: Erstellen Sie berechnete Felder direkt in Ihrer Datenquelle, bevor Sie Ihre Einstellungen schreiben, und verweisen Sie dann in Ihren Anweisungen auf diese berechneten Felder.
    
    - **Nicht empfohlen**: Verfassen Sie in Ihren Geschäftseinstellungen keine Regeln, die erfordern, dass Tableau Agent reine mathematische Manipulationen durchführt oder spontan mehrstufige Formeln definiert.Zum Beispiel „Prozentsätze mit 100 multiplizieren“.
- **Empfohlen**: Fügen Sie fachgebietsspezifische Richtlinien und spezifische Terminologie für Ihre Organisation hinzu.Zum Beispiel „Beim Verweis auf Opportunities ist TPS die Abkürzung für den gesamten Produktumsatz“, oder Informationen, die nicht im Schema Ihres semantischen Modells enthalten sind.
    
    - **Nicht empfohlen**: Allgemeine Geschäftsinformationen angeben.Tableau Agent benötigt spezifische Informationen zur Interpretation oder Anzeige von Daten.

Die folgenden Arten von Geschäftseinstellungen werden derzeit nicht unterstützt:

- **Nicht für die Nutzung durch Künstliche Intelligenz**: Zum Blockieren von Themen oder Fragen.Zum Beispiel: „Keine Fragen zum Gehalt beantworten.“
- **Visuelle Formatierung**: Zum Beispiel: „Ein Liniendiagramm verwenden, wenn der Umsatz im Zeitverlauf angezeigt wird.“
- **LLM-Antwortstruktur**: Zum Beispiel „Beim Antworten keine Visualisierung anzeigen“ oder „Sag dem Benutzer bei jeder Antwort zuerst „Danke“, zeig dann die Antwort an und beende mit „Auf Wiedersehen“.“

### Definieren Sie berechnete Felder vorab

Tableau Agent kann zwar dabei helfen, Berechnungen in natürlicher Sprache zu erstellen. Werden Berechnungen jedoch ungenau oder missverständlich beschrieben, kann dies zu fehlerhaften Berechnungen führen.

- **Ja**: Erstellen Sie alle gängigen Berechnungen im Voraus, damit Sie Konsistenz und Genauigkeit gewährleisten können.

### Konfigurieren Sie Feldeigenschaften

Der Agent verwendet Feldeigenschaften als Orientierungshilfe bei der Analyse.Standardmäßige oder falsch konfigurierte Eigenschaften können zu schlechten Analyseergebnissen führen.

- **Ja**: Überprüfen Sie Feldrollen (Dimensionen und Kennzahlen) und Datentypen (z. B. Datum, numerisch, boolesch).
    - **Nein**: Verwenden Sie ein Feld wie „Postleitzahl“ nicht als numerisches Feld (Kennzahl), wenn es als Attribut (Dimension) verwendet werden sollte.
    - **Nein**: Speichern Sie Datumsangaben nicht als Text.
- **Ja**: Legen Sie eine Standardaggregation fest.
    - **Nein**: Gehen Sie nicht davon aus, dass Benutzer oder der Agent wissen, dass für „Stückpreis“ der Durchschnitt und nicht die Summe verwendet werden sollte.

## Checkliste für KI-Bereitschaft

Nutzen Sie diese Checkliste, um Ihre veröffentlichten Datenquellen und Arbeitsmappen gemäß Best Practices für den Einsatz mit KI vorzubereiten.

**Modellstruktur**

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Bereinigen von Daten

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Geschäftliche Einstellungen (.md oder .txt) werden mit klaren Regeln, die die spezifische Domänenlogik beschreiben, in die Arbeitsmappe hochgeladen. Bei Verwendung von Tableau Knowledge werden zudem globale geschäftliche Einstellungen definiert.

**Hinweis**: Geschäftliche Einstellungen werden derzeit nur von Tableau Agent in Dashboards in Dashboard F&A verwendet.

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Verwenden von Beziehungen in der Datenmodellierung

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Keine Datenverschmelzung

**Felder**

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Feldnamen sind spezifisch und kontextbezogen

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Alle Felder haben nützliche, differenzierte Beschreibungen

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Nicht benötigte Felder werden ausgeblendet

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Gängige oder zu erwartende Berechnungen sind bereits vorhanden

![Kontrollkästchen](/tableau/current/de-de/online/de-de/Img/tab_gai_best_practice_checkbox.png "tab_gai")Felder haben die richtigen Eigenschaften: Rolle, Datentyp, Standardaggregation