---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18a0570059f31ce33c7db64b315ab88bba3eeb3dae7b32cd497e81d25cdfb81a
title: Anmelden beim Administrationsbereich von Tableau Server
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 094579bfcc3ff195563530ca90827bd8d0a0e8eecf76293f024318b6af001cef
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Zum Hauptinhalt springen](#main-content)

# Anmelden beim Administrationsbereich von Tableau Server

Als Serveradministrator von Tableau Server können Sie zur Konfiguration von Sites, Benutzern, Projekten wie auch für andere inhaltsrelevante Aufgaben auf die Administratoreinstellungen zugreifen.

Informationen zum Ändern von Servereinstellungen wie Prozessor, Zwischenspeicherung, Authentifizierung, verteilte Bereitstellung und anderen ähnlichen Konfigurationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/de-de/sign_in_tsm.htm).

Wenn Sie Tableau Desktop ausführen und sich bei Tableau Server anmelden möchten, um Inhalte und Datenquellen zu veröffentlichen oder aufzurufen, gehen Sie zu [Anmelden bei Tableau Server in Tableau Desktop](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm).

So melden Sie sich bei Tableau Server-Administratorseiten an:

1. Öffnen Sie den Browser, und geben Sie die Server-URL ein.Nachfolgend sehen Sie einige Beispiele, wie eine solche URL aussehen könnte:
    
    `http://localhost/` (wenn Sie direkt auf dem Servercomputer arbeiten)
    
    `http://MarketingServer/` (wenn Sie den Namen des Servers kennen)
    
    `http://10.0.0.2/` (wenn Sie die IP-Adresse des Servers kennen)
    
    Verwendet der Server _nicht_ den Port 80, müssen Sie die Portnummer wie bei den nachfolgenden Beispielen in die URL einschließen:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... wobei `8000`, `8080` oder `8888` der von Ihnen konfigurierte Port ist.
    
    Tableau Server zeigt eine der folgenden Seiten an, je nachdem, ob [Identitätspools](https://help.tableau.com/v0.0/server-linux/de-de/identity_pools.htm) konfiguriert sind:
    
    - Wenn keine Identitätspools konfiguriert sind, wird eine Seite angezeigt, auf der Sie einen Benutzernamen und ein Kennwort eingeben können.
        
        ![Der Tableau-Anmeldebildschirm mit Feldern für Benutzernamen und Passwort.](/tableau/next/de-de/server-linux/de-de/Img/idpools_no_landing_page.png)
    
    - Wenn Identitätspools konfiguriert sind, wird die Zielseite von Tableau Server mit primären (Ausgangspool (TSM konfiguriert)) und sekundären (Identitätspools) Anmeldeoptionen angezeigt.
        
        ![Die Zielseite zur Tableau-Anmeldung mit separaten Anmeldeoptionen für Generalunternehmer und Berater.](/tableau/next/de-de/server-linux/de-de/Img/idpools_landing_page.png)
2. Geben Sie die Anmeldeinformationen für den Server-Administrator ein, den Sie beim Abschluss der Installation von Tableau Server erstellt haben.
    
    Anschließend werden Sie zur Hauptseite der Standard\-Site weitergeleitet. Nun können Sie mit der Erstellung von Benutzern, Sites und dem Verwalten von Inhalt loslegen.

## Zurücksetzen des Serveradministratorkontos und des Kennworts

Wenn Sie das Kennwort für das anfängliche Serveradministratorkonto verloren haben, führen Sie die folgenden Befehle aus:

1. [tsm reset](https://help.tableau.com/v0.0/server-linux/de-de/cli_reset_tsm.htm).
2. `tabcmd initialuser`.Siehe [initialuser](https://help.tableau.com/v0.0/server-linux/de-de/tabcmd_cmd.htm#initialu).

## Andere Artikel in diesem Abschnitt