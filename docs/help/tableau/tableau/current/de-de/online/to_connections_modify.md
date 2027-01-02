---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a7187e8c6a9da620b33303d56a21d1a659264f602c398326b0ccb6fbd2a5906
title: Bearbeiten von Verbindungen in Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/de-de/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfc701c2f40195a0159e11eb409c385a24ec14d117f384f0f1dc7ef1d16c2ea8
description: Edit published data source connection information on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Bearbeiten von Verbindungen in Tableau Cloud

Administratoren und Eigentümer von Datenquellen können die Verbindungsinformationen einer veröffentlichten Datenquelle verwalten. In den Verbindungsinformationen werden die Datenquelle, der Eigentümer und der Zugriff auf die Daten beschrieben. Sie können die Datenbankanmeldeinformationen in die Verbindung einbetten, um Benutzern den direkten Zugriff auf die Daten zu erlauben oder geplante Extraktaktualisierungen zu ermöglichen. Alternativ können Sie die Verbindung so einrichten, dass Benutzer aufgefordert werden, sich anzumelden. Sie können auch den Servernamen für cloudbasierte Daten ändern.

Der Eigentümer der Datenquelle oder ein Site-Administrator kann diese Informationen direkt auf der Site verwalten. Sie können beispielsweise Tags aktualisieren oder den Eigentümer der Datenquelle ändern, ohne die Datenquelle erneut veröffentlichen zu müssen.

1. Öffnen Sie auf der Website, die über die zu ändernde Datenquelle verfügt, die Seite Durchsuchen, und filtern Sie dann nach allen Datenquellen.
    
    !["Erkunden" gefiltert nach Datenquellen](/tableau/current/de-de/online/de-de/Img/connections1.png)
    
    Wenn es eine große Anzahl von Datenquellen gibt, verwenden Sie Filter, um die Liste einzugrenzen.
    
    ![Filteroptionen](/tableau/current/de-de/online/de-de/Img/connection_filter.png)
2. Aktivieren Sie das Kontrollkästchen neben der zu aktualisierenden Datenquelle, und wählen Sie im Menü Aktionen die Option Verbindung bearbeiten.
    
    **Hinweis:** Wie Sie den Verbindungstyp von Extraktaktualisierungen für Online-Zeitpläne bearbeiten, damit Tableau Cloud anstelle von Bridge verwendet wird, erfahren Sie unter [Ändern des Verbindungstyps einer Aktualisierung, sodass Tableau Cloud verwendet wird](https://help.tableau.com/current/online/de-de/to_sync_signout_unlink.htm#use_cloud).
3. Aktualisieren Sie die Verbindungsoptionen, und klicken Sie auf Speichern.
    
    Verbindungen, die die Nutzung von gespeicherten Anmeldeinformationen für die Aktualisierung von Daten unterstützen, finden Sie im Abschnitt [Aktualisieren von Daten mithilfe gespeicherter Anmeldeinformationen](https://help.tableau.com/current/online/de-de/to_fresh_data_saved_credentials.htm).
    
    **Hinweis**: Die Schaltfläche Verbindung testen unterstützt keine Bridge-Verbindungen. Als Alternative zum Testen der Verbindung mit dieser Schaltfläche können Sie stattdessen eine manuelle Aktualisierung zur Überprüfung der Verbindung durchführen. Weitere Informationen zum Ausführen einer manuellen Aktualisierung finden Sie unter [Manuelles Starten einer Aktualisierungsaufgabe](https://help.tableau.com/current/online/de-de/to_refresh_extract_manual.htm).
4. Aktualisieren Sie die Datenverbindungsseite (F5 oder Strg+R drücken), damit die Änderungen wirksam werden.