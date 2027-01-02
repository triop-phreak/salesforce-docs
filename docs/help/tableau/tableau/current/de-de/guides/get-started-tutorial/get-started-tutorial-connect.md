---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52492fb56ea20084453ee0a5527aaba24f3d01501a6b80fa24c0335db74f71e7
title: "Schritt 1: Verbindung zu einer Beispiel-Datenquelle herstellen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/get-started-tutorial/get-started-tutorial-connect.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5d7b9e5d170f2efae7f07ca7e191aec05889a3534094c7a30bff7eddb2a41e4
description: "Tutorial step 1: connect to a sample data source in Tableau Desktop."
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 1: Eine Verbindung zu Ihren Daten herstellen

Ihre Vorgesetzte hat Sie gebeten, den Gesamtumsatz und die Rentabilität des Unternehmens zu untersuchen und wichtige Bereiche mit Verbesserungspotenzial zu ermitteln.Sie haben jede Menge Daten, wissen jedoch nicht, wo Sie anfangen sollen.Sie entscheiden sich dafür, zunächst die Tableau Desktop Free Edition herunterzuladen.

Zugehörige Ressourcen und Videos finden Sie unter [Herstellen einer Verbindung zu Daten mit Tableau Desktop](https://www.tableau.com/de-de/learn/tutorials/on-demand/connecting-data-tableau-desktop).

## Tableau Desktop öffnen und beginnen

Wenn Sie Tableau Desktop öffnen, sehen Sie als Erstes die [Startseite](https://help.tableau.com/current/pro/desktop/de-de/environment_startpage.htm).Hier wählen Sie den Connector aus, den Tableau für den Zugriff auf Ihre Daten benötigt.

![Die Tableau-Startseite](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Connect1.png)

Auf der Startseite können Sie zwischen verschiedenen Optionen wählen:

**1.****Tableau-Symbol**.Klicken Sie auf ![Ein Symbol des Tableau-Logos](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Connect2.png) oben links auf einer beliebigen Seite, um zwischen der Startseite und dem Arbeitsbereich für die Dokumenterstellung umzuschalten.

**2.****Verbindungsbereich**.

- Stellen Sie eine Verbindung zu Daten her, die in einer Datei gespeichert sind (z. B. Microsoft Excel, PDF, räumliche Dateien u.v.m.),
- Stellen Sie eine Verbindung zu Daten auf einer serverbasierten Plattform (z. B. Google Drive, Amazon Redshift, Oracle) oder in einer veröffentlichten Datenquelle in Tableau Cloud oder Tableau Server her.
- Stellen Sie eine Verbindung zu einer Datenquelle her, zu der Sie schon früher eine Verbindung hergestellt haben.

Tableau unterstützt Optionen für Verbindungen zu einer Vielzahl an Daten, die an den verschiedensten Orten gespeichert sind.Im Bereich Verbinden werden die häufigsten Verbindungsziele angezeigt. Mit den Links Mehr rufen Sie weitere Optionen ab.Weitere Informationen zum Herstellen einer Verbindung mit Datenquellen finden Sie in der [Lernbibliothek](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm) für dieses Tutorial.

**3.**Schnellstart-**Beschleuniger**: Vorgefertigte Vorlagen, die Sie mit Ihren eigenen Daten verbinden können.

**4.**Schnellstart-**Beispielarbeitsmappen**: Beispielarbeitsmappen, die im Lieferumfang von Tableau Desktop enthalten sind.

**5.****Öffnen**: Zuletzt geöffnete Arbeitsmappen.

**6.****Erkunden**: Hier finden Sie zusätzliche Ressourcen.

Klicken Sie im Bereich Verbinden unter Gespeicherte Datenquellen auf **Beispiel – Superstore**, um eine Verbindung zum Beispiel-Datensatz herzustellen.Der Superstore enthält Informationen zu Produkten, Kunden und Umsätzen, die Sie verwenden können, um wichtige Bereiche zu identifizieren, in denen es für dieses fiktive Handelsunternehmen noch Verbesserungspotenzial gibt.

Wenn Sie den Superstore-Datensatz herunterladen müssen, finden Sie ihn auf der Seite [Tableau Public-Beispieldaten](https://public.tableau.com/de-de/app/learn/sample-data). Verwenden Sie dann den Microsoft Excel-Connector.

!["Beispiel ‒ Superstore" unter "Gespeicherte Datenquellen" aufgeführt](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Connect_Superstore.png)

Nachdem Sie **Beispiel ‒ Superstore**ausgewählt haben, sieht Ihr Bildschirm in etwa so aus:

![Ein leeres Arbeitsblatt](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Connect4.png)

Weitere Informationen: Was macht Tableau mit Ihren Daten?

Sobald die Verbindung zu Ihren Daten steht, wird Folgendes in Tableau ausgeführt:

- Ein neues Arbeitsblatt wird geöffnet.In diesem leeren Bereich erstellen Sie Ihre erste Ansicht.
- Zeigt die Datenquelle an, mit der Sie verbunden sind.Wenn Sie mehrere Datenquellen verwenden, werden diese hier aufgelistet.
- In den **Datenbereich** links werden Spalten aus Ihrer Datenquelle eingefügt.Die Spalten werden in Form von Feldern hinzugefügt.
- Die Daten werden automatisch Datentypen (z. B. Datum, Zahl oder Zeichenfolge) und Rollen (Dimension oder Kennzeichen) zugewiesen.(Diese Begriffe werden später noch näher erläutert.)

Wenn Sie mehr Details zu Ihren Daten anzeigen möchten, wählen Sie unten links die Seite **Datenquelle** aus.Hier sehen Sie die ersten 1.000 Zeilen in Ihren Daten, und so mancher Analytiker wird schier verrückt: Felder sortieren oder ausblenden, Felder in mehrere Spalten aufteilen und Spaltenüberschriften umbenennen, und das alles, ohne die ursprünglichen Daten anzurühren.Alle Abläufe in Tableau bleiben auch in Tableau; Ihre Daten sind sicher.

Wenn Sie zum Prüfen der Details zur **Datenquelle** navigiert sind, gelangen Sie per Klick auf **Blatt 1** zu Ihrem Ausgangspunkt zurück.

Weitere Informationen zur Seite "Datenquelle" finden Sie in der [Lernbibliothek](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm).

Weitere Informationen: Bereiten Sie Ihre eigenen Daten vor.

Wenn Sie in Tableau eine Verbindung zu Ihren eigenen Daten herstellen, müssen Sie Ihre Daten ggf. zunächst vorbereiten.Dies ist erforderlich, da Tableau bestimmte Annahmen zu Ihren Daten aufstellt, damit diese fehlerfrei angezeigt werden und Sie problemlos damit arbeiten können.

Weitere Informationen zum Vorbereiten Ihrer Daten finden Sie in der [Lernbibliothek](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm) .

Weiter mit [Schritt 2: Erster Überblick per Drag & Drop](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-drag.htm)