---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c44ad526364ce4aaa82b23b5d48ccea287c694d35120d00e3a99bfe3e78cd51
title: Identitätswechsel mit eingebetteten SQL-Anmeldeinformationen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/impers_SQL.md
canonical_url: https://help.tableau.com/current/server/de-de/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b39a6fc3bc3754cb25f465cf1d9d54506923aeb8ab0b20a9f1b88bde0f1fbcd2
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Zum Hauptinhalt springen](#main-content)

# Identitätswechsel mit eingebetteten SQL-Anmeldeinformationen

Ein Identitätswechsel kann auch durchgeführt werden, wenn die Person, die eine Ansicht veröffentlicht, die Anmeldeinformationen für ihr SQL Server-Konto in die Ansicht einbettet. Tableau Server kann unter jedem beliebigen Kontotyp ausgeführt werden, verwendet die von der veröffentlichenden Person (Publisher) bereitgestellten Anmeldeinformationen jedoch, um eine Verbindung mit der Datenbank herzustellen.

Dies kann für Ihren Standort die Methode der Wahl sein, wenn das Konto, das den Identitätswechsel handhabt, kein Active Directory (AD)-Konto sein kann und wenn es unbedenklich ist, dass veröffentlichende Personen von Arbeitsmappen ein Konto mit einer potenziell hohen Berechtigungsstufe auf SQL Server haben.

**Hinweis:**

Dieser Ansatz setzt voraus, dass [Eingebettete Anmeldeinformationen](https://help.tableau.com/current/server/de-de/maintenance_set.htm) auf der Seite für Servereinstellungen in Tableau Server aktiviert sind:

![Ein Kontrollkästchen zum Aktivieren eingebetteter Anmeldeinformationen.](/tableau/current/de-de/server/de-de/Img/embedded.png)

So führen Sie einen Identitätswechsel mit dem SQL-Konto des Publishers der Arbeitsmappe durch:

1. Erstellen Sie eine Arbeitsmappe in Tableau Desktop. Wenn Sie die Datenverbindung erstellen, wählen Sie für die Live-Verbindung der Arbeitsmappe mit der SQL Server-Datenbank die Option Spezifischen Benutzernamen und spezifisches Kennwort verwenden aus:
    
    ![Konfigurationsfenster für die SQL Server-Verbindung mit der Option, sich mit einem bestimmten Benutzernamen und Kennwort beim Server anzumelden.](/tableau/current/de-de/server/de-de/Img/impers_SQL_sql.png)
2. Veröffentlichen Sie die Arbeitsmappe auf Tableau Server (Server > Arbeitsmappe veröffentlichen).
3. Klicken Sie im Dialogfeld Veröffentlichen auf Authentifizierung, und wählen Sie im Dialogfeld Authentifizierung in der Dropdown-Liste die Option Identität per eingebettetem Kennwort annehmen aus:
    
    ![Authentifizierungsdialogfeld mit eingekreister Option „Identität über eingebettetes Kennwort annehmen“.](/tableau/current/de-de/server/de-de/Img/impers_sql_publish.png)
4. Klicken Sie auf OK.
5. Testen Sie die Verbindung, indem Sie sich als Benutzer bei Tableau Server anmelden. Wenn Sie auf eine Ansicht klicken, sollten Sie nicht zur Eingabe der Anmeldeinformationen für die Datenbank aufgefordert werden und Sie sollten nur die Daten sehen, zu deren Anzeige der betreffende Benutzer berechtigt ist.