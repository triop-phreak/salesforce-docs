---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9077389a5a101cb9f1714dfa51d2037d1ca2c3b0748e66a9a0599a9a02c72b1
title: Identitätswechsel mit dem Konto "Als Dienst ausführen"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/impers_runas.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dc3eb65bbf1dd1ce16a35ee213585a9205d148419bd9aa9e91f9e0d0535dbe1
description: Configure SQL Server impersonation using a Run As service account.
---
[Zum Hauptinhalt springen](#main-content)

# Identitätswechsel mit dem Konto "Als Dienst ausführen"

Ein Identitätswechsel mit dem Konto "Als Dienst ausführen" ist die empfohlene Methode zur Durchführung von Identitätswechseln. Das Konto "Als Dienst ausführen" ist ein Active Directory (AD)-Konto, unter dem der Tableau Server-Dienst auf dem Computer, der als Host von Tableau Server fungiert, ausgeführt werden kann (siehe ["Ausführen als"-Dienstkonto](https://help.tableau.com/v0.0/server/de-de/runas.htm)). Dieses Konto müssen über die IMPERSONATE-Berechtigung für die Datenbankbenutzerkonten in SQL Server verfügen. Von der Datensicherheit her gesehen bietet die Verwendung des Tableau Server-Kontos "Als Dienst ausführen" Administratoren die umfassendsten Kontrollmöglichkeiten.

So richten Sie Identitätswechsel mit dem Konto "Als Benutzer ausführen" ein:

1. Wenn Sie Tableau Server im Rahmen der Installation konfigurieren, wählen Sie Active Directory als Identitätsspeicher aus und geben Sie das Benutzerkonto mit IMPERSONATE-Berechtigungen als "Als Dienst ausführen"-Konto an. Weitere Informationen finden Sie unter [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/v0.0/server/de-de/config_general.htm).
    
    Wenn Sie den Identitätsspeicher bei der Installation von Tableau Server so konfiguriert haben, dass er Active Directory nutzt, können Sie das Konto "Als Dienst ausführen" nach der Installation festlegen. Weitere Informationen finden Sie unter [Ändern des „Ausführen als“-Dienstkontos](https://help.tableau.com/v0.0/server/de-de/runas_acct.htm).
2. Erstellen Sie eine Arbeitsmappe in Tableau Desktop. Wenn Sie die Datenverbindung erstellen, wählen Sie für die Live-Verbindung der Arbeitsmappe mit der SQL Server-Datenbank die Option Integrierte Sicherheit von Windows NT verwenden aus:
    
    ![Konfigurationsfenster für die SQL Server-Verbindung mit ausgewählter Option zur Anmeldung beim Server mit der integrierten Sicherheit von Windows NT.](/tableau/next/de-de/server/de-de/Img/impers_runas_nt.png)
3. Veröffentlichen Sie die Arbeitsmappe in Tableau Desktop unter Tableau Server (Server > Arbeitsmappe veröffentlichen).
4. Klicken Sie im Dialogfeld "Veröffentlichen" auf "Authentifizierung", und wählen Sie im Dialogfeld "Authentifizierung" in der Dropdown-Liste die Option Identität per RunAs-Serverkonto annehmen aus:
    
    ![Authentifizierungsdialogfeld mit eingekreister Option „Identität über Run As-Konto des Servers annehmen“.](/tableau/next/de-de/server/de-de/Img/impers_runas_publish.png)
5. Klicken Sie auf OK.
6. Testen Sie die Verbindung, indem Sie sich als Benutzer bei Tableau Server anmelden. Wenn Sie auf eine Ansicht klicken, sollten Sie nicht zur Eingabe der Anmeldeinformationen für die Datenbank aufgefordert werden und Sie sollten nur die Daten sehen, zu deren Anzeige der betreffende Benutzer berechtigt ist.