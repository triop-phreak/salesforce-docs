---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be71aa26b80fa0af8180d8d8d51ee8cf2510a8c78b4ae5c71206487a1a2da989
title: "Schritt 8: Erkenntnisse mitteilen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fdb2d96e873deb7e0dca4e8991a7847fff2460461c39b146a6eece65c3db64e
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 8: Erkenntnisse mitteilen

Sie haben viel Arbeit – fantastische Arbeit – geleistet und dabei festgestellt, dass Burlington (North Carolina) etwas Aufmerksamkeit benötigt. Sie möchten diese Informationen an Ihre Teamkollegen weitergeben.

**Bevor Sie den Vorgang fortsetzen**, wählen Sie eine der folgenden Optionen:

- Wenn Sie oder Ihr Unternehmen nicht mit Tableau Cloud oder Tableau Server arbeiten oder mehr über eine kostenlose, alternative Freigabelösung erfahren möchten, lesen Sie [Mit Tableau Public](#Use_Tableau_Public).
    
    **Hinweis:** Wenn Sie die Tableau Desktop Free Edition verwenden und Ihr Unternehmen das Veröffentlichen von Inhalten in Tableau Public nicht zulässt, müssen Sie Tableau Desktop mit einer kostenpflichtigen Lizenz aktivieren, bevor Sie Ihre Arbeit freigeben oder veröffentlichen können.
- Wenn Sie oder Ihr Unternehmen mit Tableau Cloud oder Tableau Server arbeiten und wissen, welche Berechtigungen ihnen zugewiesen sind, lesen Sie [Mit Tableau Cloud oder Tableau Server](#Use_Tableau_Server).

## Mit Tableau Public

Ihre Story war ein Volltreffer. Sie werden sie auf Tableau Public veröffentlichen, sodass Ihr Team sie online lesen kann.

**Hinweis:** Beim Veröffentlichen in Tableau Public sind diese Ansichten, wie der Name schon sagt, öffentlich zugänglich. Dies bedeutet, dass Sie sowohl Ihre Ansichten als auch Ihre zugrunde liegenden Daten mit allen Personen teilen, die auf das Internet zugreifen können. Sollen vertrauliche Informationen mitgeteilt werden, sollten Sie sich eher für [Tableau Server](http://www.tableau.com/de-de/products/server) oder [Tableau Cloud](http://www.tableau.com/de-de/products/cloud-bi) entscheiden.

1. Wählen Sie **Server** > **Tableau Public** > **In Tableau Public speichern**.
2. Geben Sie Ihre Tableau Public-Anmeldeinformationen in das Dialogfeld ein.
    
    ![Der Tableau Public-Anmeldebildschirm](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Share7.png)
    
    Wenn Sie kein Tableau Public-Profil haben, klicken Sie auf **Jetzt kostenlos erstellen** und folgen Sie den Anweisungen.
3. Wenn dieses Dialogfeld angezeigt wird, öffnen Sie die Datenquellenseite. Ändern Sie in der rechten oberen Ecke den Typ der **Verbindung** von **Live** in **Extrakt**.
    
    ![Dialogfeld "Datenextrakt erforderlich" mit der Meldung "Beim Speichern der Arbeitsmappe ist ein Fehler aufgetreten"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Share10.png)
    
    Weitere Informationen: Warum mussten Sie einen Extrakt erstellen? Und was ist überhaupt ein Extrakt?
    
    Tableau Public unterstützt keine Live-Datenverbindungen, weshalb Sie vor dem Veröffentlichen einen Datenextrakt anlegen müssen.
    
    Datenextrakte sind gespeicherte Teilmengen einer Datenquelle, mit denen Sie eine Momentaufnahme der Daten in der Arbeitsmappe erzeugen, die Leistung verbessern oder Tableau-Funktionen nutzen können, die in den ursprünglichen Daten nicht verfügbar sind.
    
    **Weitere Informationen zum Arbeiten mit Extrakten** finden Sie in der Lernbibliothek (im oberen Menü).
4. Wählen Sie zum zweiten (und letzten) Mal **Server** > **Tableau Public** > **In Tableau Public speichern**.
5. Der Browser wird geöffnet; überprüfen Sie dort Ihre eingebettete Story. Beispiel:
    
    ![Visualisierung der Artikel mit niedriger Leistung im Süden, die in Tableau Public hochgeladen wurde](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Share8.png)
6. Klicken Sie auf **Details bearbeiten**, und aktualisieren Sie den Titel Ihrer Visualisierung, fügen Sie eine Beschreibung ein u. v. m.
7. Klicken Sie auf **Speichern**.
    
    Ihre Story befindet sich nun im Web.
8. Zum Weitergeben an Ihre Kollegen klicken Sie unten in der Visualisierung auf **Teilen**.  
    ![Das Dialogfeld zum Freigeben in Tableau Public](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Share9.png)
9. Wie möchten Sie Ihre Story weitergeben?
    1. Auf der Website einbetten: Kopieren Sie den **Einbettungscode**, und fügen Sie ihn in den HTML-Code Ihrer Webseite ein.
    2. Link senden: Kopieren Sie den **Link** und senden Sie ihn an Ihre Kollegen.
    3. Senden Sie eine E-Mail über Ihren standardmäßigen E-Mail-Client, indem Sie auf das E-Mail-Symbol klicken.
    4. Teilen Sie die Informationen auf Twitter oder Facebook, indem Sie auf das entsprechende Symbol klicken.

Nach Abschluss dieser Schritte gelangen Sie [hier](#Congrats,_you_did_it!) zum letzten Teil des Tutorials.

## Mit Tableau Cloud oder Tableau Server

Ihre Story war ein Volltreffer. Sie werden sie auf Tableau Server veröffentlichen, sodass Ihr Team sie online lesen kann.

### Veröffentlichen in Tableau Cloud oder Tableau Server

1. Wählen Sie **Server** > **Arbeitsmappe veröffentlichen** aus, oder klicken Sie in der Symbolleiste auf Teilen ![Das Symbol zum Freigeben](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/Share_Icon.png).
2. Klicken Sie unter **Schnellverbindung** auf **Tableau Cloud**, um eine Verbindung zu Tableau Cloud herzustellen, oder geben Sie im Dialogfeld den Namen (oder die IP-Adresse) des Tableau Servers ein, zu dem Sie eine Verbindung herstellen möchten, und klicken Sie dann auf Verbinden.
    
    ![Das Dialogfeld "Über Tableau Server oder Tableau Cloud freigeben"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_share1.png)
3. Geben Sie **Gewinne im Süden steigern** in das Feld "Name" ein.
4. Wenn Sie möchten, geben Sie zu Referenzzwecken eine Beschreibung ein (z. B. „Vorschläge zur Verbesserung der Gewinne im Süden“).
5. Klicken Sie unter **Blätter** auf **Bearbeiten**, und löschen Sie dann alle Blätter mit Ausnahme des Blatts **Improve Profits in the South** (Gewinne im Süden steigern).
    
    Weitere Informationen: Teilen Sie mehr als nur Ihre Story.
    
    Auf Wunsch können Sie alle Blätter in der Arbeitsmappe auf Tableau Server mit Ihren Kollegen teilen. Sie sollten jedoch gut überlegen, welche Blätter Sie für welche Kollegen freigeben.
    
    **Hinweis:** Der Administrator legt fest, welche Berechtigungen Sie tatsächlich erhalten.
    
    **Weitere Informationen zu den Tableau Server-Berechtigungen** finden Sie in der Lernbibliothek (im oberen Menü).
6. Klicken Sie auf **Veröffentlichen**.
    
    Tableau Server wird in Ihrem Internetbrowser geöffnet. Geben Sie Ihre Server-Anmeldeinformationen ein, wenn Sie dazu aufgefordert werden.
    
    Das Dialogfeld "Veröffentlichung abgeschlossen" zeigt Ihnen an, dass Ihre Story jetzt gelesen werden kann.
    
    ![Das Dialogfeld "Veröffentlichung abgeschlossen"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_share3.png)

Gute Arbeit! Sie haben Ihre Story erfolgreich mit Tableau Server veröffentlicht.

### Link zu Ihrer Arbeit senden

Geben Sie Ihre Arbeit an Ihre Teamkollegen weiter, damit diese online mit Ihrer Story interagieren können.

1. Navigieren Sie in Tableau Server zu der von Ihnen veröffentlichten Story "Improve Profits in the South" (Gewinne im Süden steigern). Der folgende Bildschirm (oder ähnlich) wird geöffnet:
    
    ![Story "Improve Profits in the South", die auf Tableau Server hochgeladen wird](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Share5.png)
    
    _Wenn Sie weitere Blätter aus Ihrer Arbeitsmappe veröffentlicht haben, werden diese neben "Gewinne im Süden" aufgeführt._
2. Klicken Sie auf **Gewinne im Süden veröffentlichen**.
3. Wählen Sie im Menü den Befehl **Freigeben**.
    
    ![Das Dialogfeld zum Freigeben](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Share4.png)
4. Wie möchten Sie Ihre Story weitergeben?
    1. Auf Ihrer Website einbetten: Kopieren Sie den **Einbettungscode** und fügen Sie ihn in den HTML-Code Ihrer Webseite ein.
    2. Link versenden: Kopieren Sie den **Link** und senden Sie ihn an Ihre Kollegen.
    3. E-Mail über den standardmäßigen E-Mail-Client senden: Klicken Sie auf das E-Mail-Symbol.

## Herzlichen Glückwunsch, Sie haben es geschafft!

Sie haben mit Tableau Desktop eine Ansicht Ihrer Produktdaten erstellt, die die Umsätze und Rentabilität der Produkte nach Region in einer Karte dargestellt, ein Dashboard mit Ihren Erkenntnissen aufgebaut, eine Story zur Präsentation entwickelt und Ihre Erkenntnisse im Web geteilt, sodass sich auch externe Teammitglieder informieren können.

**Sie sind ein Daten-Rockstar.**

Gut gemacht! Damit haben Sie die Tableau-Methode "Data Discovery" erfolgreich ausgeführt:

- Frage stellen

- Daten erfassen

- Daten strukturieren

- Daten untersuchen

- Einblicke mitteilen

Das ist der grundlegende Workflow, den Sie bei Ihrer Arbeit in Tableau ausführen, auch wenn Sie vermutlich in den einzelnen Phasen deutlich mehr Überarbeitungen und Änderungen vornehmen als in diesem Tutorial. So dürfte es beispielsweise einige Revisionsläufe lang dauern, bis Sie Ihre ursprüngliche Frage aus dem Allgemeinen (Was ist mit den Umsätzen los?) ins Besondere (Welcher Ort im Süden ist für die negativen Gewinne verantwortlich?) präzisiert haben.

Ihre Revisionen führen Sie vermutlich oft in unerwartete Richtungen. Das ist großartig – genau das soll ja passieren. Wir hoffen, dass Sie Möglichkeiten entdecken, die Sie beim ersten Blick auf Ihre Daten nicht geahnt haben.

Wenn Sie sich jetzt fit für die Arbeit mit Ihren Daten fühlen, dann legen Sie los und erkunden Sie Ihre Daten in Tableau. Doch wenn Sie sich zunächst noch besser informieren möchten, ist die Lernbibliothek genau das Richtige für Sie.

Weiter zur [Lernbibliothek](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm)