---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 030866e798d8025c0f9818d9b30a81bf0cc4bed92a00349c4f9314b53d58b51b
title: Aktualisieren von Daten gemäß Zeitplan
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/schedule_add.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b94e65cb0ccbaa17228fadb7323a8fbafb3a76bc9dac2adf1dec7dd9219b454e
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Daten gemäß Zeitplan

Sie können Aktualisierungsaufgaben für veröffentlichte Extraktdatenquellen und veröffentlichte Arbeitsmappen planen, die eine Verbindung zu Extrakten herstellen.Auf der Seite Zeitpläne können Tableau Server-Administratoren neue Zeitpläne erstellen.Weitere Informationen finden Sie unter [Erstellen oder Ändern eines Zeitplans](https://help.tableau.com/v0.0/server/de-de/schedule_manage_create.htm).

Informationen zum Aktualisieren von Schema-Ausgaben finden Sie unter [](https://help.tableau.com/current/server/de-de/prep_conductor_schedule_flow_task.htm)[Planen von Schemaaufgaben](https://help.tableau.com/v0.0/server/de-de/prep_conductor_schedule_flow_task.htm).

Um unnötige geplante Aktualisierungen zu vermeiden, sollten Sie Benutzern die Berechtigung geben, bei Bedarf einen Extrakt zu aktualisieren.Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/server/de-de/permissions_capabilities.htm) für Arbeitsmappen oder Datenquellen.

1. Wenn Sie bei Tableau Server angemeldet sind, wählen Sie im linken Navigationsbereich Durchsuchen und anschließend, je nach Art des zu aktualisierenden Inhalts, Alle Arbeitsmappen oder Alle Datenquellen aus dem Dropdown-Menü aus.
2. Aktivieren Sie das Kontrollkästchen für die zu aktualisierende Arbeitsmappe oder Datenquelle und wählen Sie dann Aktionen > Extraktaktualisierung aus.
3. Wählen Sie im Dialogfeld „Extrakt erstellen“ die Registerkarte Empfohlen aus und führen Sie die folgenden Schritte aus:
    
    1. Wählen Sie den gewünschten Zeitplan aus.
    2. Geben Sie ggf. an, ob Sie eine vollständige oder eine inkrementelle Aktualisierung wünschen.
        
        Eine vollständige Aktualisierung wird standardmäßig durchgeführt.Die inkrementelle Aktualisierung ist nur verfügbar, wenn Sie sie in Tableau Desktop oder der Webdokumenterstellung in Tableau Server konfiguriert haben, bevor das Extrakt veröffentlicht wurde.Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm) in der Tableau-Hilfe.
    3. Klicken Sie auf die Schaltfläche Eine Aktualisierung planen.
        
        ![Ein Dialogfeld zum Planen von Extraktaktualisierungen.](/tableau/next/de-de/server/de-de/Img/schedule_add1.png)