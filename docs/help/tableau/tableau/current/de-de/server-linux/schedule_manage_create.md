---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb366b278b1fe7fcfd58910827083b36944d624068e7440b7547cffef5ba973a
title: Erstellen oder Ändern eines Zeitplans
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a7eaf8e47afe46c5eb95817e050caa7c0478d3304f5662ca297f45537ee2bde
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen oder Ändern eines Zeitplans

Auf die Seite "Zeitpläne" können nur Tableau Server-Administratoren zugreifen. Sie enthält eine Liste der Zeitpläne mit Namen, Typ, Zweck (Bereich), Anzahl der Aufgaben, Verhalten (parallele oder serielle Verarbeitung) und dem geplanten Ausführungszeitpunkt.

**Anmerkung**: Wenn Sie auf einer oder mehreren Sites benutzerdefinierte Zeitpläne für Abonnements aktivieren, steuern die Benutzer auf diesen Sites die Zeitpläne für ihre Abonnements. Weitere Informationen finden Sie unter [Aktivieren von benutzerdefinierten Zeitplänen für Abonnements](https://help.tableau.com/current/server-linux/de-de/schedule_enable_custom.htm).

## So erstellen Sie einen neuen Zeitplan

1. Klicken Sie in einer Site auf Zeitpläne.
2. Klicken Sie auf **Neuer Zeitplan**.

![Ein Dialogfeld zum Erstellen eines Zeitplans mit Site-Status, Analyse und Einstellungen. Eine Liste mit Site-Statusoptionen umfasst ein Hintergrund-Dashboard, Statistiken zu nicht verwendeten Inhalten und eine anmeldebasierte Lizenznutzung.](/tableau/current/de-de/server-linux/de-de/Img/new-schedule-create.png)

4. Der Name für den Zeitplan sollte beschreibend sein.
5. Wählen Sie einen **Aufgabentyp**, der über den Zeitplan ausgeführt wird, d. h. entweder das Aktualisieren von Extrakten, das Ausführen von Schemata oder das Bereitstellen von Abonnements.
6. Sie müssen eine Standardpriorität von 1 bis 100 definieren, wobei der Wert 1 für die höchste Priorität steht. Diese Priorität wird standardmäßig den Aufgaben zugeordnet. Wenn zwei Aufgaben in der Warteschlange ausstehen, wertet der Hintergrundprozess die Aufgabenpriorität für Extraktaktualisierungen und -flüsse und die Zeitplanpriorität für Abonnements aus, um zu bestimmen, was zuerst ausgeführt werden muss. Weitere Informationen finden Sie unter [Priorisierung von geplanten Serveraufträgen](https://help.tableau.com/current/server-linux/de-de/task_prioritization.htm).
7. Ausführung: Wählen Sie aus, ob ein Zeitplan parallel oder seriell ausgeführt wird. Zeitpläne, die parallel ausgeführt werden, werden auf allen verfügbaren Hintergrundprozessen ausgeführt, sodass sie schneller abgeschlossen werden.
    
    **Hinweis**: Zeitpläne für dieselbe Arbeitsmappe werden immer seriell ausgeführt, auch wenn Sie diese Option auf parallel festlegen.
8. Schließen Sie die Definition des Zeitplans ab. Sie können einen stündlichen, täglichen, wöchentlichen oder monatlichen Zeitplan definieren. Die **Frequenz** wird automatisch auf Basis der Auswahl aufgefüllt, die Sie treffen.
    
    ![Ein Navigationsmenü mit Site-Status, Analyse und Einstellungen. Eine Liste mit Site-Statusoptionen umfasst ein Hintergrund-Dashboard, Statistiken zu nicht verwendeten Inhalten und eine anmeldebasierte Lizenznutzung.](/tableau/current/de-de/server-linux/de-de/Img/new-schedule-monthly.png)
9. Klicken Sie auf Erstellen.

## So bearbeiten Sie einen vorhandenen Zeitplan

1. Navigieren Sie zur Seite "Zeitpläne".
2. Wählen Sie einen vorhandenen Zeitplan, klicken Sie auf den Dropdown-Pfeil "Aktionen", und wählen Sie dann die Option **Einstellungen bearbeiten**.
    
    ![Eine Liste der geplanten Extraktaktualisierungen mit Optionen zum Bearbeiten der Einstellungen, zur sofortigen Ausführung, zum Umbenennen oder zum Löschen.](/tableau/current/de-de/server-linux/de-de/Img/sched8.png)
3. Schließen Sie das Bearbeiten des Zeitplans ab, und klicken Sie anschließend auf Speichern.

## Regeln zum Erstellen oder Ändern von Zeitplänen

Im Folgenden finden Sie Regeln, die Sie befolgen müssen, wenn Sie neue Zeitpläne erstellen oder vorhandene Zeitpläne ändern möchten.

**Hinweis:** Wenn Sie über vorhandene Zeitpläne verfügen, die diesen Regeln nicht entsprechen, müssen Sie diese entsprechend ändern. Wenn Sie dies nicht tun, so kann dies zu unerwartetem Verhalten führen und die Aufgaben werden möglicherweise nicht zum geplanten Zeitpunkt ausgeführt.

- Zeitpläne, die alle 15 oder 30 Minuten ausgeführt werden, müssen Start- und Endzeiten haben, die sich auf der Stunde befinden. Beispiele für die Stunden: 5:00 Uhr bis 6:00 Uhr.

- Tägliche Zeitpläne bei jeder Wiederholung müssen die gleiche Start- und Endminute haben. Zum Beispiel 10:35 Uhr bis 16:35 Uhr. Die Stunde darf abweichen. Wenn der tägliche Zeitplan jedoch nur einmal täglich ausgeführt wird, benötigt er nur eine Startzeit und keine Endzeit.

## Siehe auch

[Verwalten von Aufgaben](https://help.tableau.com/current/server-linux/de-de/task.htm)

[Zeitpläne für die Extraktaktualisierungen](https://help.tableau.com/current/server-linux/de-de/publish.htm)

[Planen von Schemaaufgaben](https://help.tableau.com/current/server-linux/de-de/prep_conductor_schedule_flow_task.htm)