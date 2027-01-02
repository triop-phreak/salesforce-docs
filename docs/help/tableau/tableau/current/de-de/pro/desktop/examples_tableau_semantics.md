---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b474060dde44c9a2783db36c331650d3aa836fcca68b38529ab6588bf2fc372
title: Tableau Semantics
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebaecc3c0dfc2b15f3ca4f9d0318428a2fa2f5157dcbee077b76099aeb1cde29
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Semantics

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Data Cloud und Tableau Next unterstützen die Erstellung semantischer Modelle mithilfe der [Tableau Semantics-Plattform](https://www.tableau.com/de-de/blog/what-is-tableau-semantics).Weitere Informationen finden Sie unter [Erstellen eines semantischen Modells in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) und [Informationen zu semantischen Modellen](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

Diese semantischen Modelle können in Data Cloud und Tableau Next direkt oder in Tableau als Datenquelle verwendet werden.

Der Tableau Semantics-Connector wurde mit Tableau Desktop 2025.2 veröffentlicht.Dieser Connector verbindet Tableau nahtlos mit Modellen von Tableau Semantics, die in Data Cloud oder Tableau Next erstellt wurden, und ist für Tableau Desktop und Tableau Cloud verfügbar.

## Herstellen einer Verbindung in Tableau Cloud oder Tableau Desktop

Führen Sie die folgenden Schritte aus, um in Tableau Cloud oder Tableau Desktop (Version 2025.2 und höher) eine Verbindung zu einem Tableau Semantics-Modell herzustellen.Die ersten Schritte sind die gleichen wie beim Data Cloud-Connector.

1. Wählen Sie das Menü **Daten** aus und klicken Sie dann auf **Neue Datenquelle**.(Wenn Sie Tableau Desktop gerade gestartet haben, ignorieren Sie diesen Schritt.)
2. Wählen Sie im Bereich **Verbindung** unter dem Abschnitt **Mit einem Server** den Punkt **Tableau Semantics** aus.
3. Melden Sie sich an und erlauben Sie den Zugriff, wenn Sie dazu aufgefordert werden.
    
    > [!TIP]
    > 
    > Die Instanz-URL sollte eine benannte URL sein, z. B. `https://mycompany.my.salesforce.com`, nicht `login.salesforce.com` oder eine URL mit dem Zusatz „lightning“.Ihre Instanz-URL finden Sie im Salesforce-Setup auf der Seite „Meine Domäne“.In Ihrer Salesforce-Organisation: Klicken Sie auf das **Zahnradsymbol** (Setup).Suchen Sie im Feld „Schnellsuche“ nach **Meine Domäne** und wählen Sie diese aus.Suchen Sie das aktuelle Feld **Meine Domänen-URL**.
4. Wählen Sie den Datenspeicherplatz aus.

## Herstellen einer Verbindung in Tableau Server

Folgen Sie den relevanten Schritten zum [Verbinden von Tableau Server mit der Salesforce Data Cloud](https://help.tableau.com/current/server/de-de/config_oauth_sfdc_cdp.htm).

## Verwenden des Tableau Semantics-Connectors

Ein semantisches Modell enthält definitionsgemäß mehr als nur die Daten.Die in dem Modell enthaltenen semantischen Informationen werden ebenfalls vom Connecter mithilfe semantischer Metadatenabfragen abgerufen.Semantische Abfragen verwenden eine Abfragesyntax, die nicht angibt, wie die Daten abgerufen werden sollen (welche Verknüpfungen verwendet werden sollen, wie aggregiert werden soll usw.), sondern fordern stattdessen die benötigten Daten an und überlassen den Rest dem semantischen Modell, aus dem sie stammen.

Extrakte sind für Tableau Semantics nicht verfügbar, da der Großteil der Funktionalität von dem Quelldatenmodell abhängt.

Semantische Connectoren funktionieren etwas anders als standardmäßige Connectoren.Bei Verwendung einer semantischen Datenquelle sind davon manche Tableau-Funktionen betroffen.Dies ist ähnlich wie die Einschränkungen oder Unterschiede in der Funktionalität beim [Verwenden von Cube-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) und resultiert daraus, dass die Steuerung durch die Quelltechnologie erfolgt.

Die meisten Funktionen sollten wie erwartet funktionieren, aber an einigen Stellen gibt es Unterschiede im Verhalten.Manchmal können Tableau-Funktionen oben auf dem semantischen Modell platziert werden, manchmal wird die Tableau-Funktionalität jedoch vollständig blockiert.

Viele semantische Funktionen funktionieren normal, einschließlich (aber nicht beschränkt auf):

- Partitionen
- Berechnete Felder – mit einigen Einschränkungen: ATTR- und Benutzerfunktionen sind nicht verfügbar
- Benutzerdefinierte Datumsangaben
- Duplizieren eines Feldes – Mit einigen Einschränkungen: Die Funktion „Kopie bearbeiten“ ist für Berechnungen aus dem semantischen Modell nicht verfügbar
- Eigenschaften eines Feldes – Konvertieren zwischen Kennzahl und Dimension, oder zwischen fortlaufend und diskret
- Geografische Felder
- Gruppen
- Ausblenden von Feldern
- Hierarchien
- Bildrolle für URL-Felder
- Organisieren des Datenbereichs nach Tabelle oder Ordnern
- Erneute Aliasierung („Re-Aliasing“) von Feldelementen
- Umbenennen von Feldern
- Sortieren
- Festlegen von Standardfarben und -formen
- Aufteilen von Feldern

Datenquellen, die den Tableau Semantics-Connector verwenden, können in Tableau Cloud oder Tableau Server veröffentlicht werden.

### Geschichtete Funktionalität

Tableau-Funktionalität kann manchmal oben auf der semantische Modellquelle geschichtet sein.Dies gilt normalerweise für Funktionen, die im semantischen Modell erstellt wurden, kann aber in Tableau geändert werden.

Zu den Funktionen, die ursprünglich im semantischen Modell erstellt, aber in Tableau erweitert (erstellt, bearbeitet oder geändert) werden können, gehören:

- **Feldbeschreibungen** können lokal bearbeitet oder erstellt werden.
- Die **Standardaggregation** wird dem semantischen Modell entnommen, kann aber in Tableau geändert werden.Dies wirkt sich nur auf die Standardaggregation aus, wenn das Feld in einer Tableau-Visualisierung verwendet wird.
- Die **Standardsortierung** wird, wie alle Sortierungen in einer Visualisierung, von Tableau durchgeführt und nicht zurück an die Quelle gesendet.
- Das **Zahlenformat** wird dem semantischen Modell entnommen, kann aber in Tableau geändert werden.
- Das **Ändern von Datentypen** kann zulässig sein, je nachdem, woher das Feld stammt:
    - Bei Feldern aus dem semantischen Modell müssen Benutzer alle Änderungen an Datentypen in der Quelle anstatt in Tableau vornehmen.
    - Für Felder, die in Tableau erstellt wurden, kann der Datentyp in Tableau geändert werden.
- **Parameter** aus der semantischen Modellquelle bleiben verfügbar, und neue Parameter können lokal in Tableau hinzugefügt werden.

Wenn diese semantischen Definitionen in dem zugrunde liegenden Modell geändert werden, werden die Aktualisierungen nicht in Tableau übertragen, da Tableau lokale Kontrolle beansprucht hat.Um wieder auf die Definitionen aus dem Quellmodell zurückzusetzen, müssen Sie die Definition löschen oder zurücksetzen (z. B. indem Sie die Sortierung löschen oder den Feldnamen zurücksetzen).In manchen Fällen (z. B. beim Abrufen einer Feldbeschreibung oder eines Parameters) können Sie die Feldbeschreibung oder den Parameter löschen und dann die Datenquelle aktualisieren oder neu laden.

### Vom semantischen Modell gesteuerte Funktionalität

Semantische Modelldefinitionen haben manchmal Vorrang und blockieren Tableau-Anpassungen.Dies gilt in der Regel für Semantics-spezifische Funktionen (wie z. B. das Ändern von Datentypen).Tableau respektiert die Definitionen des semantischen Modells und lässt keine lokalen Änderungen zu.

Funktionen, die bei Verwendung eines semantischen Connectors nicht verfügbar sind:

- **Sätze** können nicht in Tableau erstellt werden, Sätze, die im semantischen Modell wurden, sind in Tableau nicht verfügbar.
- **Kombinierte Felder** können nicht in Tableau erstellt werden, und kombinierte Felder, die im semantischen Modell erstellt wurden, sind in Tableau nicht verfügbar.
- Das **Ändern von Datentypen** kann zulässig sein, je nachdem, woher das Feld stammt:
    - Bei Feldern aus dem semantischen Modell müssen Benutzer alle Änderungen an Datentypen in der Quelle anstatt in Tableau vornehmen.
    - Für Felder, die in Tableau erstellt wurden, kann der Datentyp in Tableau geändert werden.
- **Benutzerdefinierte Kalender** sind nicht verfügbar.
- **Disaggregierte Kennzahlen** sind nicht verfügbar, da der semantische Connector aggregierte Daten an Tableau weiterleitet.
- Das **Anzeigen von zugrunde liegenden Daten** ist nicht verfügbar, da der semantische Connector aggregierte Daten an Tableau weiterleitet.
- **Datentransformations**\-Funktionen (wie Pivots) oder das Zusammenführen nicht übereinstimmender Felder nach einer Vereinigung sind nicht verfügbar.
- **Kontextfilter** können nicht erstellt werden, andere Filtertypen jedoch schon.
- Spezifische Berechnungen sind nicht verfügbar, einschließlich der **ATTR()**\-Funktion und **Benutzerfunktionen**.

Einige Funktionen von Datenquellen als Ganzes sind ebenfalls nicht verfügbar, darunter:

- Datenverschmelzung
- Extrahieren einer Datenquelle
- Ersetzen einer Datenquelle

Das es keine Sätze gibt, die über das hinausgehen, was man sich als Semantik vorstellen könnte oder was offensichtlich an Sätze gebunden ist, bringt einige Auswirkungen mit sich.Einige native Tableau-Funktionen basieren auf Sätzen im Hintergrund.Da Sätze für semantische Connectoren nicht verfügbar sind, stehen einige zusätzliche Funktionen in Tableau nicht zur Verfügung.Dazu gehören:

- Filteraktionen
    - Beachten Sie, dass Filteraktionen ihren eigenen zugrunde liegenden Satz erstellen können, dieser jedoch ungültig sein wird.
- Filteroptionen „Nur beibehalten“ / „Ausschließen“
- Verwenden einer Visualisierung als Filter in einem Dashboard
- Visualisierung in QuickInfo-Filtern