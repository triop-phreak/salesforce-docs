---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26410edd62bdfa96e1ff52f11f172cac9261ab3e793ffbc5666e94e2225c15ad
title: Ausführen Ihres Schemas
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: beae643ed50795e1b8f40871c061d7ddb64bf0c470837129072af46ac305eb91
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Ausführen Ihres Schemas

> [!IMPORTANT]
> 
> **Wichtig**: Ab Version 2020.4.1 ist Datenmanagement nicht mehr erforderlich, um Schemata manuell im Internet auszuführen. Es ist nur erforderlich (bei aktiviertem Tableau Prep Conductor), wenn Sie planen, Ihre Schemata nach einem Zeitplan auszuführen.

Um Ihre Schemaausgabe zu generieren, müssen Sie Ihr Schema ausführen. Wenn Sie das Schema ausführen, durchlaufen alle Ihre Daten (nicht nur die Datenstichprobe, mit der Sie möglicherweise arbeiten) Ihre Schemaschritte. Alle Bereinigungsvorgänge werden auf den gesamten Datensatz angewandt. Das Ergebnis ist ein ordentlicher, sauberer Datensatz, den Sie nun zur Analyse Ihrer Daten verwenden können.

**Hinweis**: Ab Version 2021.4.1 werden Sie bei der Ausführung von Schemata, die Parameter enthalten, zur Eingabe von Parameterwerten aufgefordert. Sie müssen erforderliche Parameterwerte eingeben. Sie können auch beliebige optionale Parameterwerte eingeben oder den aktuellen (Standard-)Wert für den Parameter akzeptieren. Weitere Informationen zur Verwendung von Parametern in Schemata finden Sie unter [Ausführen von Schemata mit Parametern](https://help.tableau.com/current/prep/de-de/prep_parameters.htm#run_flows).

## Optionen bei Schemaausführungen

Führen Sie Ihre Schemata manuell über die Befehlszeile, mithilfe der Schemamethoden der Tableau Server-REST-API oder mithilfe eines Zeitplans aus.

- **Manuell**: Führen Sie Ihre Schemata jederzeit manuell in Tableau Prep Builder und im Internet aus. Datenmanagement ist nicht erforderlich. Schemata im Internet müssen veröffentlicht werden, bevor sie ausgeführt werden können. Weitere Informationen finden Sie unter **Ausführen von Schemata** in der Hilfe zu [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm#ver%C3%B6ffentlichen-eines-schemas) oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm#ver%C3%B6ffentlichen-eines-schemas).
- **Befehlszeilenschnittstelle**: Wenn Sie nicht über Datenmanagement verfügen, können Sie die Schemata einzeln über die Befehlszeilenschnittstelle ausführen. Weitere Informationen dazu finden Sie unter [Aktualisieren von Schema-Ausgabedateien über die Befehlszeile](https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm).
- **REST-API**: Verwenden Sie die Schema\- und Schemaaufgabe\-REST-API-Methoden in Tableau Server, um Schemata auszuführen. Datenmanagement ist erforderlich. Weitere Informationen finden Sie unter [Schemamethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm) in der Hilfe zur Tableau-REST-API.
- **Verwenden eines Zeitplans**: In Tableau Server und Tableau Cloud können Sie mithilfe verknüpfter Aufgaben die Ausführung einzelner Schemata planen oder mehrere Schemata nacheinander ausführen. Ihr Server muss Datenmanagement mit aktiviertem Tableau Prep Conductor enthalten.
    
    Weitere Informationen finden Sie unter **Tableau Prep Conductor** in der Hilfe zu [Tableau Server](https://help.tableau.com/current/server/de-de/prep_publishserver_overview.htm) oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_conductor_online_intro.htm). Informationen zum Planen der automatischen Ausführung Ihres Schemas finden Sie unter [Planen einer Schemaaufgabe](https://help.tableau.com/current/server/de-de/prep_conductor_online_schedule_flow_task.htm) in der Tableau Server-Hilfe.

## Manuelle Ausführung von Schemata

Wenn Sie Schemata manuell ausführen, können Sie ein Schema nach dem anderen ausführen. Sie können das gesamte Schema oder das Schema für eine ausgewählte Ausgabe ausführen.

Wenn Sie Schemata in der Webdokumenterstellung (Version 2020.4 und höher) ausführen, muss das Schema zur Ausführung auf dem Server veröffentlicht werden. Sie können kein weiteres Schemas ausführen, bis das erste Schema abgeschlossen ist, auch nicht von einer separaten Registerkarte aus. Weitere Informationen finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm).

In Tableau Cloud wird die Anzahl möglicher Schemaausführungen an einem Tag zudem durch den Site-Administrator begrenzt. Weitere Informationen finden Sie unter [Tableau Cloud-Site-Kapazität](https://help.tableau.com/current/online/de-de/to_site_capacity.htm) in der Tableau Cloud-Hilfe.

1. Öffnen Sie in Tableau Prep Builder oder auf Ihrem Server Ihr Schema.
2. Führen Sie einen der folgenden Schritte aus:
    - Klicken Sie im oberen Menü auf "![Die Schaltfläche „Schema ausführen“ wird als nach rechts zeigender Pfeil angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_run_flow.png) ausführen", um das gesamte Schema auszuführen, oder klicken Sie auf den Dropdown-Pfeil, um eine Schemaausgabe in der Liste auszuwählen.
        
        ![Ein Menü mit Optionen zum Erstellen der jährlichen regionalen Leistung und „Erstellen von Superstore-Verkäufe.hyper“.](/tableau/current/de-de/prep/de-de/Img/prep_run_flow2.png)
    - Klicken Sie auf dem Server auf der Seite Erkunden mit der rechten Maustaste oder bei gedrückter Befehlstaste (macOS) ![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) auf Weitere Aktionen und wählen Sie im Menü Jetzt ausführen aus. Dadurch wird Ihr gesamtes Schema ausgeführt.
        
        ![Das Dropdown-Menü einer Schema-Miniaturansicht zeigt die Option „Jetzt ausführen“ zum Ausführen des Schemas.](/tableau/current/de-de/prep/de-de/Img/prep_pwa_explore_runflow.png)
    - Klicken Sie in Ihrem Schema auf einen Ausgabeschritt und dann im Ausgabebereich auf Schema ausführen.
        
        Wenn das Schema nicht im Internet geöffnet ist, müssen Sie auf Schema bearbeiten klicken, um Ihr Schema im Bearbeitungsmodus zu öffnen. Klicken Sie dann entweder auf Veröffentlichen, um das Schema zu veröffentlichen, oder akzeptieren Sie die Aufforderung zum Veröffentlichen des Schemas und klicken Sie anschließend auf Schema ausführen.
        
        ![Schaltfläche zum Ausführen des Schemas.](/tableau/current/de-de/prep/de-de/Img/prep_run_flow3.png)