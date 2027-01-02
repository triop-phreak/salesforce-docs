---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f10d1cd9ff38d17a3f7b7750fd4bb5dd728d938528c586794c1c3f36aa98eda6
title: Identitätswechsel mit dem Konto "Als Dienst ausführen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6982527ce78b246f1008f0ec5da783898106af541402a57c988824af61be45c
description: Configure SQL Server impersonation using a Run As service account.
---
[Zum Hauptinhalt springen](#main-content)

# Identitätswechsel mit dem Konto "Als Dienst ausführen"

Ein Identitätswechsel mit dem Konto "Als Dienst ausführen" ist die empfohlene Methode zur Durchführung von Identitätswechseln. Das Konto "Als Dienst ausführen" ist ein Active Directory (AD)-Konto, unter dem der Tableau Server-Dienst auf dem Computer, der als Host von Tableau Server fungiert, ausgeführt werden kann. Dieses Konto müssen über die IMPERSONATE-Berechtigung für die Datenbankbenutzerkonten in SQL Server verfügen. Von der Datensicherheit her gesehen bietet die Verwendung des Tableau Server-Kontos "Als Dienst ausführen" Administratoren die umfassendsten Kontrollmöglichkeiten.

So richten Sie Identitätswechsel mit dem Konto "Als Benutzer ausführen" ein:

1. [Aktivieren des Zugriffs auf das Kerberos-Dienstkonto](https://help.tableau.com/current/server-linux/de-de/kerberos_runas_linux.htm)
2. Erstellen Sie eine Arbeitsmappe in Tableau Desktop. Wenn Sie die Datenverbindung erstellen, wählen Sie für die Live-Verbindung der Arbeitsmappe mit der SQL Server-Datenbank die Option Integrierte Sicherheit von Windows NT verwenden aus:
    
    ![Konfigurationsfenster für die SQL Server-Verbindung mit ausgewählter Option zur Anmeldung beim Server mit der integrierten Sicherheit von Windows NT.](/tableau/current/de-de/server-linux/de-de/Img/impers_runas_nt.png)
3. Veröffentlichen Sie die Arbeitsmappe in Tableau Desktop unter Tableau Server (Server > Arbeitsmappe veröffentlichen).
4. Klicken Sie im Dialogfeld "Veröffentlichen" auf "Authentifizierung", und wählen Sie im Dialogfeld "Authentifizierung" in der Dropdown-Liste die Option Identität per RunAs-Serverkonto annehmen aus:
    
    ![Authentifizierungsdialogfeld mit eingekreister Option „Identität über Run As-Konto des Servers annehmen“.](/tableau/current/de-de/server-linux/de-de/Img/impers_runas_publish.png)
5. Klicken Sie auf OK.
6. Testen Sie die Verbindung, indem Sie sich als Benutzer bei Tableau Server anmelden. Wenn Sie auf eine Ansicht klicken, sollten Sie nicht zur Eingabe der Anmeldeinformationen für die Datenbank aufgefordert werden und Sie sollten nur die Daten sehen, zu deren Anzeige der betreffende Benutzer berechtigt ist.