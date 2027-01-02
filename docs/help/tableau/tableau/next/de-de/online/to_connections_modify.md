---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd323a83800ecb1870b746eb0f23f6fe66a1180e37990e3cefdb54fae753d026
title: Bearbeiten von Verbindungen in Tableau Cloud
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/to_connections_modify.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80d1ebc3d108bdff3b2e13555736752b0ca2048c8fd84aa361ebbb6e31e23452
description: Edit published data source connection information on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Bearbeiten von Verbindungen in Tableau Cloud

Administratoren und Eigentümer von Datenquellen können die Verbindungsinformationen einer veröffentlichten Datenquelle verwalten. In den Verbindungsinformationen werden die Datenquelle, der Eigentümer und der Zugriff auf die Daten beschrieben. Sie können die Datenbankanmeldeinformationen in die Verbindung einbetten, um Benutzern den direkten Zugriff auf die Daten zu erlauben oder geplante Extraktaktualisierungen zu ermöglichen. Alternativ können Sie die Verbindung so einrichten, dass Benutzer aufgefordert werden, sich anzumelden. Sie können auch den Servernamen für cloudbasierte Daten ändern.

Der Eigentümer der Datenquelle oder ein Site-Administrator kann diese Informationen direkt auf der Site verwalten. Sie können beispielsweise Tags aktualisieren oder den Eigentümer der Datenquelle ändern, ohne die Datenquelle erneut veröffentlichen zu müssen.

1. Öffnen Sie auf der Website, die über die zu ändernde Datenquelle verfügt, die Seite Durchsuchen, und filtern Sie dann nach allen Datenquellen.
    
    !["Erkunden" gefiltert nach Datenquellen](/tableau/next/de-de/online/de-de/Img/connections1.png)
    
    Wenn es eine große Anzahl von Datenquellen gibt, verwenden Sie Filter, um die Liste einzugrenzen.
    
    ![Filteroptionen](/tableau/next/de-de/online/de-de/Img/connection_filter.png)
2. Aktivieren Sie das Kontrollkästchen neben der zu aktualisierenden Datenquelle, und wählen Sie im Menü Aktionen die Option Verbindung bearbeiten.
    
    **Hinweis:** Wie Sie den Verbindungstyp von Extraktaktualisierungen für Online-Zeitpläne bearbeiten, damit Tableau Cloud anstelle von Bridge verwendet wird, erfahren Sie unter [Ändern des Verbindungstyps einer Aktualisierung, sodass Tableau Cloud verwendet wird](https://help.tableau.com/v0.0/online/de-de/to_sync_signout_unlink.htm#use_cloud).
3. Aktualisieren Sie die Verbindungsoptionen, und klicken Sie auf Speichern.
    
    Verbindungen, die die Nutzung von gespeicherten Anmeldeinformationen für die Aktualisierung von Daten unterstützen, finden Sie im Abschnitt [Aktualisieren von Daten mithilfe gespeicherter Anmeldeinformationen](https://help.tableau.com/v0.0/online/de-de/to_fresh_data_saved_credentials.htm).
    
    **Hinweis**: Die Schaltfläche Verbindung testen unterstützt keine Bridge-Verbindungen. Als Alternative zum Testen der Verbindung mit dieser Schaltfläche können Sie stattdessen eine manuelle Aktualisierung zur Überprüfung der Verbindung durchführen. Weitere Informationen zum Ausführen einer manuellen Aktualisierung finden Sie unter [Manuelles Starten einer Aktualisierungsaufgabe](https://help.tableau.com/v0.0/online/de-de/to_refresh_extract_manual.htm).
4. Aktualisieren Sie die Datenverbindungsseite (F5 oder Strg+R drücken), damit die Änderungen wirksam werden.