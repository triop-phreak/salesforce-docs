---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b2bab9ec265f2103412e111b95e7648372c22e0805138859f6ac491052c942e
title: Tableau Server-Prozessstatus
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b5c21a4841f8454ea8f04ad66c716dd80c1db3259b0227205f9fbc82bcfcf52
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Prozessstatus

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Hinweis: Dieses Thema gilt nur für Tableau Server.

Wird Tableau Server ordnungsgemäß ausgeführt, wird für die meisten Prozesse „Aktiv“, „Ausgelastet“ oder „Passiv“ (Repository) angezeigt. Die folgende Liste enthält die möglichen Prozessstatus:

- Aktiv – Der Prozess wird wie erwartet ausgeführt. Einzelheiten zu den möglichen Aktiv-Status finden Sie unter „Dateispeicher“ in [Fehlerbehebung bei Serverprozessen](https://help.tableau.com/current/server/de-de/service_status_troubleshoot.htm).

- Ausgelastet – Der Prozess führt eine Aufgabe aus. Weitere Informationen finden Sie unter „Dateispeicher und Repository“ in [Fehlerbehebung bei Serverprozessen](https://help.tableau.com/current/server/de-de/service_status_troubleshoot.htm).

- Passiv – Das Repository befindet sich im passiven Modus.

- Nicht lizenziert – Der Prozess ist nicht lizenziert.

- Nicht ausgeführt – Der Prozess wird nicht ausgeführt. Die Auswirkungen dieses Status variieren je nach Prozess.

- Status nicht verfügbar – Tableau Server kann den Status des Prozesses nicht ermitteln.

Zur Ermittlung des Status von Prozessen rufen Sie die Statusseite für [Tableau Server](https://help.tableau.com/current/server/de-de/service_viewstatus.htm) oder für [Tableau Services Manager auf](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm). Diese Seiten enthalten die Tableau Server-Prozesse sowie Links zu Problemlösungsdokumenten, falls ein Prozess nicht wie erwartet ausgeführt wird. Wenn Sie den Mauszeiger über die Statusanzeige für einen Prozess bewegen, werden in einer Quickinfo der Knotenname und der Port angezeigt, auf dem der Prozess ausgeführt wird.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/de-de/blueprint/de-de/Img/bp_server_process_status_635x369.png)

Ab Version 2019.3 bietet das als Bestandteil von [Tableau Advanced Management](https://help.tableau.com/current/server/de-de/itm_intro.htm) lizenzierte [Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-intro.htm) in einer Webbenutzeroberfläche für alle Features, einschließlich des Prozessstatus, einen umfassenden Überblick über den Status von Tableau Server. Das Resource Monitoring Tool fragt standardmäßig alle 15 Sekunden die Seite http://{TableauServerUrl}/admin/systeminfo.xml von Tableau Server ab, um den Status zu ermitteln. Wenn der Server offline ist oder bei drei aufeinanderfolgenden Abfrageintervallen nicht innerhalb von 30 Sekunden antwortet, wird ein kritischer Vorfall erstellt. Weitere Informationen finden Sie unter [Umgebung nicht ausgeführt](https://help.tableau.com/current/server/de-de/rmt-incidents-environment-down.htm).

Zur Einbindung externer Unternehmensüberwachungstools für die Ermittlung des [Status](https://help.tableau.com/v0.0/api/tsm_api/en-us/docs/tsm-reference.htm#status) der einzelnen Prozesse verwenden Sie die TSM REST API.

BEST-PRACTICE-EMPFEHLUNG:

Im Falle eines Fehlers finden Sie unter [Fehlerbehebung bei Serverprozessen](https://help.tableau.com/current/server/de-de/service_status_troubleshoot.htm) in der Onlinehilfe entsprechende Informationen. Wenn Sie sich an den Tableau-Support wenden müssen, erstellen Sie einen Protokoll-Snapshot.