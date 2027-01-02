---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d61ca6f4250a7893d02711455b3b438b278dc221651238baa07b7c20d6ff944
title: Zeitpläne für die Extraktaktualisierungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 561c57befa3f821fa95fe5366f1421dbec88a24e7ce747ba81bcd252a78d8314
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Zeitpläne für die Extraktaktualisierungen

Tableau Desktop\-Autoren und -Dateneigentümer können _Extrakte_ erstellen und veröffentlichen.Extrakte sind Kopien oder Teilmengen der ursprünglichen Daten.Da Extrakte in die Daten-Engine importiert werden, sind Arbeitsmappen, die eine Verbindung zu den Extrakten herstellen, für gewöhnlich schneller als jene, die eine Verbindung zu Live-Daten herstellen.Extrakte können auch die Funktion verbessern.

## Vor dem Aktualisieren von Extrakten

Wenn in Tableau 10.4 und früher (d. h. ein .tde-Extrakt) erstellte Extrakte aktualisiert werden, wird der Extrakt automatisch auf einen .hyper-Extrakt aktualisiert.Es gibt viele Vorteile für die Konvertierung in einen .hyper-Extrakt, Sie können jedoch anschließend den Extrakt nicht mit älteren Versionen von Tableau Desktop öffnen.Tableau 2024.2 ist die letzte Version, in der .tde-basierte Inhalte geöffnet werden können.Weitere Informationen finden Sie unter [Extrahieren des Upgrades in das .hyper-Format](https://help.tableau.com/current/server-linux/de-de/extracting_upgrade.htm).

## Einrichten von Aktualisierungszeitplänen

Als Server-Administrator können Sie die Planung von Extraktaktualisierungsaufgaben aktivieren und anschließend Zeitpläne erstellen, ändern und neu zuweisen.Auf dem Server geänderte, allgemeine Planungsoptionen sind als Teil des Veröffentlichungsprozesses verfügbar, wenn ein Tableau Desktop\-Benutzer einen Extrakt veröffentlicht.

Für die Zeitpläne gelten die folgenden Optionen:

Priorität

Die Priorität bestimmt die Reihenfolge, in der Aufgaben ausgeführt werden, wobei 0 die höchste Priorität und 100 die niedrigste Priorität ist.Standardmäßig ist die Priorität 50 festgelegt.

Ausführungsmodus

Der Ausführungsmodus gibt den Tableau Server-Hintergrundprozessen an, ob die Aktualisierungen parallel oder seriell ausgeführt werden sollen.Parallel ausgeführte Zeitpläne verwenden alle verfügbaren Hintergrundprozesse, während seriell ausgeführte Zeitpläne nur einen Hintergrundprozess ausführen.Allerdings kann ein Zeitplan eine oder mehrere Aktualisierungsaufgabe beinhalten und jede Aufgabe verwendet dabei nur einen Hintergrundprozess, unabhängig davon, ob der Ausführungsmodus parallel oder seriell ist.Das bedeutet, dass ein Zeitplan im parallelen Ausführungsmodus alle **verfügbaren** Hintergrundprozesse verwendet, um die enthaltenen Aufgaben parallel auszuführen, jede Aufgabe jedoch nur einen Hintergrundprozess verwenden wird.Ein serieller Zeitplan verwendet nur einen Hintergrundprozess, um eine Aufgabe nach der anderen auszuführen.

Standardmäßig ist der Ausführungsmodus "Parallel" festgelegt, sodass die Aktualisierungsaufgaben so rasch wie möglich erledigt werden.Sie können den Ausführungsmodus auf seriell (und eine niedrigere Priorität) festlegen, wenn Sie über einen sehr großen Zeitplan verfügen, der die Ausführung anderer Zeitpläne verhindert.

Häufigkeit

Sie können eine stündliche, tägliche, wöchentliche oder monatliche Frequenz festlegen.

Weitere Informationen finden Sie unter [Erstellen oder Ändern eines Zeitplans](https://help.tableau.com/current/server-linux/de-de/schedule_manage_create.htm).

## Manuelles Aktualisieren von Extrakten

In der Tableau Server-Webumgebung können sowohl Server- als auch Site-Administratoren bei Bedarf Extraktaktualisierungen auf der Seite Zeitpläne ausführen:

- Wählen Sie den Zeitplan aus und klicken Sie auf Aktionen > Jetzt ausführen.

Mit dem tabcmd-Befehl `refreshextracts` können Sie zudem die Extrakte über die Befehlszeile aktualisieren.Weitere Informationen hierzu finden Sie unter [tabcmd-Befehle](https://help.tableau.com/current/server-linux/de-de/tabcmd_cmd.htm)\-Befehle.

## Aktualisieren von Extrakten aus Tableau Desktop

Tableau Desktop\-Benutzer können Extrakte aktualisieren, die sie veröffentlichen und besitzen.Dazu haben sie die folgenden Möglichkeiten:

- At publish time (Zum Zeitpunkt der Veröffentlichung): Wenn ein Autor eine Arbeitsmappe oder Datenquelle veröffentlicht, die einen Extrakt verwendet, kann dieser Autor ihn zum Serveraktualisierungszeitplan hinzufügen.Bei der Aktualisierung kann es sich um eine vollständige oder inkrementelle Aktualisierung handeln.
    
    Inkrementelle Aktualisierungen verweisen auf eine Spalte im Extrakt mit den Datentypen Datum, Datum/Uhrzeit oder Ganzzahl, wie z. B. ein Zeitstempel.Tableau verwendet diese Spalte zum Ermitteln neuer Zeilen, die zum Extrakt hinzugefügt werden müssen.Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/help.htm#extracting_refresh.htm) und [Planen von Extraktaktualisierungen beim Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/help.htm#publish_workbooks_schedules.htm) in der Tableau-Hilfe.
- **Benutzeroberfläche:** In Tableau Desktop können Sie mithilfe der Befehle Aus Quelle aktualisieren, Daten aus Datei hinzufügen und Daten aus Datenquelle hinzufügen einen Zusatz hochladen oder einen Extrakt in Tableau Server aktualisieren.Dies ist hilfreich für Benutzer, wenn die Tableau Server-Anmeldeinformationen nicht für den Zugriff auf zugrunde liegende Daten ausreichen.Weitere Informationen finden Sie unter [Aktualisieren von Extrakten auf Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/help.htm#extracting_push.htm) in der Tableau-Hilfe.
- **Befehlszeilenprogramm für die Datenextraktion:** Das Befehlszeilenprogramm für die Datenextraktion wird zusammen mit Tableau Desktop installiert.Sie können sie für das Anfügen an einen oder das Aktualisieren von einem veröffentlichten Extrakt verwenden.Weitere Informationen finden Sie unter [Befehlszeilenprogramm für die Tableau-Datenextraktion](https://help.tableau.com/current/pro/desktop/de-de/help.htm#extracting_TDE.htm) in der Tableau-Hilfe.

## Andere Artikel in diesem Abschnitt