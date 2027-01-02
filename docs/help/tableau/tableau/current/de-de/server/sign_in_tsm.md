---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c267fe43d27d8ba58c007c17c05710e87487450408e05f220a2a9645d340b238
title: Anmelden bei der Webschnittstelle von Tableau Services Manager
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/de-de/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 654395879b615310b57515d04ff2f4efc62fb033e22bcc41e2fd85dce53ec3e4
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[Zum Hauptinhalt springen](#main-content)

# Anmelden bei der Webschnittstelle von Tableau Services Manager

Auf dieser Themenseite wird die Anmeldung bei der Webschnittstelle von Tableau Services Manager (TSM) erläutert. Die TSM-Webseiten werden zum Konfigurieren der Tableau Server-Einstellungen wie Benutzerauthentifizierung, Serverprozesse, Zwischenspeicherung und andere serverbezogene Einstellungen verwendet. Sie können TSM auch aus einer Befehlszeilen-Shell konfigurieren. Siehe [tsm-Befehlszeilenreferenz](https://help.tableau.com/current/server/de-de/tsm.htm).

> [!IMPORTANT]
> 
> **Wichtig:** Die Anmeldung bei TSM ist _nicht_ dasselbe wie die Anmeldung bei Tableau Server. TSM wird zur Konfiguration des Servers verwendet und erfordert ein Konto mit Administratorrechten auf dem Computer, auf dem TSM ausgeführt wird. Je nachdem, wie Ihr Unternehmen organisiert ist, kann der TSM-Administrator ein Benutzer sein, der kein Tableau Server-Konto hat. Ein Tableau Server-Administrator hat Zugriff auf Verwaltungsseiten zum Erstellen und Bearbeiten von Websites, Benutzern, Produkten und anderen inhaltsbezogenen Aufgaben. Für weitere Informationen bezüglich der Anmeldung bei Tableau Server als Tableau Server-Administrator, siehe [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/current/server/de-de/sign_in_server_admin.htm).

Wenn Sie Tableau Desktop ausführen und sich bei Tableau Server anmelden möchten, um Inhalte und Datenquellen zu veröffentlichen oder aufzurufen, gehen Sie zu [Anmelden bei Tableau Server in Desktop](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm).

## Anforderungen

- Das Konto, mit dem Sie sich bei TSM anmelden, muss über die Autorisierung verfügen, auf dem lokalen Computer, auf dem Tableau Server installiert ist, Änderungen vorzunehmen.
    
    Standardmäßig muss das Konto, mit dem Sie sich bei TSM anmelden, auf dem Windows-Computer, auf dem Tableau Server installiert ist, Mitglied der Administratorgruppe sein. Alternativ können Sie eine Windows-Gruppe für die TSM-Verwaltung angeben. Weitere Informationen finden Sie unter [Konfigurieren einer benutzerdefinierten TSM-Verwaltungsgruppe](https://help.tableau.com/current/server/de-de/security_tsm_admin_group.htm).
- Wenn Sie eine verteilte Bereitstellung von Tableau Server verwenden, geben Sie den Hostnamen oder die IP-Adresse des Computers ein, auf dem sich der Ausgangsknoten befindet. Die von Ihnen eingegebenen Anmeldeinformationen müssen, wie zuvor angegeben, über Administrationszugriff auf dem Computer verfügen, auf dem der Ausgangsknoten ausgeführt wird.
- Geben Sie in der Server-URL ein HTTPS-Protokoll an. Tableau Server installiert ein selbstsigniertes Zertifikat als Teil des Installationsvorgangs. Daher muss das Protokoll als `https` angegeben sein. Weitere Informationen zu selbstsignierten und vertrauenswürdigen Zertifikaten finden Sie im Abschnitt [Verbinden von TSM-Clients](https://help.tableau.com/current/server/de-de/tsm_overview.htm#Connecti).
- Geben Sie in der URL den Port für die TSM Web-UI (`8850`) an.
- Wenn Sie eine lokale Firewall verwenden, öffnen Sie Port 8850.
- Sie müssen den Hostnamen oder die IP-Adresse des Computers angeben, auf dem TSM ausgeführt wird. Wenn Sie eine Lastenausgleichs- oder Proxy-Lösung vor Tableau Server eingerichtet haben, geben Sie nicht die Adresse des Lastenausgleichs oder Proxys an.
- Aus Sicherheitsgründen sollten Sie darauf achten, dass nicht über das Internet auf den TSM-Port zugegriffen werden kann (standardmäßig `8850`).

## Anmelden bei der TSM-Webschnittstelle

1. Öffnen Sie einen Browser, geben Sie die Tableau Server-URL ein und fügen Sie ihr den dedizierten Port der TSM-Webschnittstelle an.
    
    Nachfolgend sehen Sie einige Beispiele, wie eine solche URL aussehen könnte:
    
    `https://localhost:8850/` (wenn Sie direkt auf dem Servercomputer arbeiten)
    
    `https://MarketingServer:8850/` (wenn Sie den Namen des Servers kennen)
    
    `https://10.0.0.2:8850/` (wenn Sie die IP-Adresse des Servers kennen)
2. Geben Sie auf der angezeigten Anmeldeseite Ihren Administrator-Benutzernamen und das zugehörige Kennwort ein.
    
    **Hinweis**: Tableau Server erstellt und konfiguriert während des Installationsvorgangs ein selbstsigniertes Zertifikat. Mithilfe dieses Zertifikats wird der Datenverkehr an die TSM-Webschnittstelle verschlüsselt. Da es sich um ein selbstsigniertes Zertifikat handelt, wird es von Ihrem Browser nicht standardmäßig als vertrauenswürdig eingestuft. Wenn Sie sich von einem fernen Computer bei der Webschnittstelle von TSM anmelden, also von einem Computer, der nicht Teil des Tableau Server-Clusters ist, zeigt Ihr Browser vor der Herstellung der Verbindung eine Warnung zur Vertrauenswürdigkeit des Zertifikats an.
    
    ![Anmeldeseite für Tableau Services Manager. Erfordert ein Konto mit lokalen Administratorrechten.](/tableau/current/de-de/server/de-de/Img/login-tsm-gui.png)