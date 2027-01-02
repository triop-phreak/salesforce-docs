---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11155eefdf1c9a9660b055d5e0d031012bdad0b9dd3920d8839fbc7e20033d4d
title: "Schritt 3: Erstellen von Zeitplänen für Schemaaufgaben"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43dedcd4993cf92464bb6648b8e09a10df1fcb2d7574446344937327c6ccb7c2
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 3: Erstellen von Zeitplänen für Schemaaufgaben

## Erstellen eines neuen Zeitplans:

1. Klicken Sie auf der Registerkarte **Zeitpläne** auf **Neuer Zeitplan**.
    
    ![Auf der Registerkarte „Zeitpläne“ in Tableau Server oder Tableau Cloud wird die Schaltfläche „Neue Zeitpläne“ angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_schedules.png)
2. Geben Sie im Dialogfeld **Neuer Zeitplan** die folgenden Informationen ein und klicken Sie auf **Erstellen**.
    
    - **Name:** Geben Sie einen beschreibenden Namen für den Zeitplan ein. In der Regel enthält dieser die Beschreibung der Zeitplanhäufigkeit.
    - **Typ:** Wählen Sie "Schema“ als Aufgabentyp aus.
    - **Priorität:** Sie können eine Standardpriorität von 1 bis 100 definieren, wobei 1 die höchste Priorität ist. Dieser Wert wird standardmäßig den Aufgaben zugewiesen. Wenn in der Warteschlange zwei Aufgaben ausstehen, wird zuerst die Aufgabe mit der höheren Priorität ausgeführt. Wenn keine Aufgabenpriorität zugewiesen ist, wird standardmäßig der Wert „0“ verwendet, was die höchste Priorität ist. Nur Administratoren können die Aufgabenpriorität ändern. Weitere Informationen finden Sie unter [Priorisierung von geplanten Serveraufträgen](https://help.tableau.com/current/server/de-de/task_prioritization.htm).
    - **Ausführung:** Wählen Sie aus, ob ein Zeitplan parallel oder seriell ausgeführt wird. Parallel ausgeführte Zeitpläne werden für alle verfügbaren Prozesse der Hintergrundprozesskomponente ausgeführt, damit sie schneller abgeschlossen werden können.
    - Verknüpfte Aufgaben (ab Version 2021.3): Aktivieren Sie das Kontrollkästchen, wenn der Zeitplan verwendet werden kann, um Schemas so zu planen, dass sie nacheinander ausgeführt werden. Verknüpfte Aufgaben erfordern eine parallele Ausführungsmethode.
        
        Ab Version 2022.1 ist diese Option standardmäßig aktiviert. In früheren Versionen muss der Server-Administrator zunächst verknüpfte Aufgaben für den Server aktivieren, bevor Sie Zeitpläne zur Unterstützung verknüpfter Aufgaben konfigurieren können. Weitere Informationen finden Sie unter [Schritt 2: Konfigurieren von Schemaeinstellungen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/prep_conductor_configure_server_site_settings.htm).
    - **Häufigkeit:** Sie können einen stündlichen, täglichen, wöchentlichen oder monatlichen Zeitplan definieren.
        
        ![Das Dialogfeld „Zeitplan erstellen“ auf Tableau Server.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_new_schedule.png)

## Nächster Schritt

[Schritt 4: Liste der sicheren Eingabe- und Ausgabespeicherorte](https://help.tableau.com/current/server-linux/de-de/prep_conductor_configure_network_shares.htm)

### Wer kann dies tun?

Tableau Server-Administratoren können Zeitpläne erstellen und ändern. Zeitpläne werden auf Serverebene erstellt und gelten für alle Sites auf einem Server.