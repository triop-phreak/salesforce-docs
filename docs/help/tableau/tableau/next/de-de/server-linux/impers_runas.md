---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18353490d15a04222e19570ae73caf69333b9ca27162f7b5ec42be6e2a8221b6
title: Identitätswechsel mit dem Konto "Als Dienst ausführen"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b58a6df4afeef1841d72bb8bb7b94516efade115e60191854334df533256c444
description: Configure SQL Server impersonation using a Run As service account.
---
[Zum Hauptinhalt springen](#main-content)

# Identitätswechsel mit dem Konto "Als Dienst ausführen"

Ein Identitätswechsel mit dem Konto "Als Dienst ausführen" ist die empfohlene Methode zur Durchführung von Identitätswechseln. Das Konto "Als Dienst ausführen" ist ein Active Directory (AD)-Konto, unter dem der Tableau Server-Dienst auf dem Computer, der als Host von Tableau Server fungiert, ausgeführt werden kann. Dieses Konto müssen über die IMPERSONATE-Berechtigung für die Datenbankbenutzerkonten in SQL Server verfügen. Von der Datensicherheit her gesehen bietet die Verwendung des Tableau Server-Kontos "Als Dienst ausführen" Administratoren die umfassendsten Kontrollmöglichkeiten.

So richten Sie Identitätswechsel mit dem Konto "Als Benutzer ausführen" ein:

1. [Aktivieren des Zugriffs auf das Kerberos-Dienstkonto](https://help.tableau.com/v0.0/server-linux/de-de/kerberos_runas_linux.htm)
2. Erstellen Sie eine Arbeitsmappe in Tableau Desktop. Wenn Sie die Datenverbindung erstellen, wählen Sie für die Live-Verbindung der Arbeitsmappe mit der SQL Server-Datenbank die Option Integrierte Sicherheit von Windows NT verwenden aus:
    
    ![Konfigurationsfenster für die SQL Server-Verbindung mit ausgewählter Option zur Anmeldung beim Server mit der integrierten Sicherheit von Windows NT.](/tableau/next/de-de/server-linux/de-de/Img/impers_runas_nt.png)
3. Veröffentlichen Sie die Arbeitsmappe in Tableau Desktop unter Tableau Server (Server > Arbeitsmappe veröffentlichen).
4. Klicken Sie im Dialogfeld "Veröffentlichen" auf "Authentifizierung", und wählen Sie im Dialogfeld "Authentifizierung" in der Dropdown-Liste die Option Identität per RunAs-Serverkonto annehmen aus:
    
    ![Authentifizierungsdialogfeld mit eingekreister Option „Identität über Run As-Konto des Servers annehmen“.](/tableau/next/de-de/server-linux/de-de/Img/impers_runas_publish.png)
5. Klicken Sie auf OK.
6. Testen Sie die Verbindung, indem Sie sich als Benutzer bei Tableau Server anmelden. Wenn Sie auf eine Ansicht klicken, sollten Sie nicht zur Eingabe der Anmeldeinformationen für die Datenbank aufgefordert werden und Sie sollten nur die Daten sehen, zu deren Anzeige der betreffende Benutzer berechtigt ist.