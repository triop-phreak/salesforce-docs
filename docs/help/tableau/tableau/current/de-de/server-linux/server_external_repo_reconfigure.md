---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7edddc7de9b0ad61de67f785b6d9a8205a971ed4a769e4a17f40536a8c411125
title: Tableau Server-Repository neu konfigurieren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_external_repo_reconfigure.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_external_repo_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90f0381490e6cac4a16dd4af9425856f5006751169810719f0c04e076e3f3414
description: Reconfigure the Tableau Server repository between local and external.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Repository neu konfigurieren

Ihr Tableau-Server kann so konfiguriert sein, dass er entweder ein lokales oder ein externes Repository verwendet. Diese Themenseite beschreibt die Schritte, die erforderlich sind, um Ihren bestehenden Tableau Server mit einer der folgenden Optionen neu zu konfigurieren:

- Verschieben Sie ein lokales Tableau Server Repository in ein externes Repository und konfigurieren Sie Ihren Tableau Server so, dass er ein externes Repository verwendet.
- Verschieben Sie das Tableau Server-Repository auf Ihre lokale Tableau Server-Installation und konfigurieren Sie Ihren Tableau Server so, dass er das lokale Repository verwendet. Das bedeutet, dass das Tableau Server-Repository auf den gleichen Computern wie Ihr Tableau Server installiert wird.

**Hinweis:** Tableau Server muss angehalten werden, bevor Sie das Repository sicher verschieben können.

Weitere Informationen zu diesen Optionen und externen Repositories finden Sie unter [Externes Repository von Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_external_repo.htm).

## Verschieben eines lokalen Repositorys in ein externes

Für die Migration von einem lokalen Repository zu einem externen Repository muss Tableau Server beendet werden.

Führen Sie die folgenden Schritte aus, um das Tableau Server-Repository von einem lokalen Speicherort in einen externen zu verschieben:

1. Aktivieren Sie den Advanced Management Lizenzschlüssel auf Ihrem Tableau Server, falls dieser noch nicht aktiviert wurde. Es ist eine Advanced Management\-Lizenz erforderlich, um Tableau Server mit einem externen Repository zu konfigurieren.
2. Konfigurieren Sie die Amazon PostgreSQL DB-Instanz, die als externes Repository verwendet werden soll.
    1. Amazon: [Erstellen einer PostgreSQL-Datenbankinstanz auf dem AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_RDS.htm).
    2. Azure Database: [Erstellen einer Azure Database-PostgreSQL-Instanz in Azure](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_Azure.htm).
    3. Google Cloud-Datenbank: [Erstellen einer PostgreSQL-Instanz in Google Cloud](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_gcp.htm)
    4. Eigenständige PostgreSQL-Instanz: [Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm).
3. Erstellen Sie eine .json-Datei mit den folgenden Konfigurationseinstellungen:
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **Flavor:** Dies ist die Art des externen Dienstes, den Sie für das Tableau Server-Repository verwenden werden.
        
        - Amazon RDS: Verwenden Sie "rds"
        - Azure-Datenbank: Verwenden Sie "azure".
        - Google Cloud-Datenbank: Verwenden Sie "gcp"
        - Eigenständige PostgreSQL-Datenbank: Verwenden Sie "generic"
    - **masterUsername:**
        
        - Amazon RDS: Verwenden Sie "rails" für den Benutzernamen. Dies ist der Benutzer, den Sie beim Anlegen der RDS-Instanz angegeben haben.
            
            > [!IMPORTANT]
            > 
            > Sie müssen "rails" als masterUsername verwenden. Dies ist erforderlich, damit das externe Repository ordnungsgemäß mit Tableau Server arbeiten kann.
        - **Azure Database-, Google Cloud-Instanz und eigenständige PostgreSQL-Instanz:** Wählen Sie einen Benutzernamen aus, der Ihren Anforderungen entspricht. Es wird empfohlen, **postgres** als Administratorbenutzernamen zu verwenden. Wenn Sie einen anderen Benutzernamen verwenden möchten, stellen Sie sicher, dass der Benutzername nicht mit **pg** oder **azure** beginnt. Der Benutzername darf auch nicht **rails**, **tblwgadmin, tableau, readonly** oder **tbladminviews** sein. Wenn Sie einen anderen Benutzernamen als „postgres“ auswählen, wird nach jeder Wiederherstellung der Sicherung das Suffix „\_bak“ an den ursprünglichen Systembenutzer „postgres“ im Repository angehängt, z. B. „postgres\_bak“.
    - **masterPassword:** Das ist das gleiche Kennwort, das Sie beim Erstellen der PostgreSQL-Datenbankinstanz angegeben haben.
    - **host:** Das ist der Endpunkt Ihrer PostgreSQL-Datenbankinstanz.
    - **port:** Der Datenbank-Port, den Sie beim Erstellen der PostgreSQL-Datenbankinstanz angegeben haben.
4. Führen Sie den folgenden TSM CLI-Befehl aus, um Tableau Server für die Verwendung eines externen Repositorys zu konfigurieren:
    
    `tsm topology external-services repository enable -f file.json -c <ssl certificate file>.pem`
    
    **Hinweis:** Das SSL-Zertifikat wird nur benötigt, wenn Sie verschlüsselte Verbindungen zwischen Tableau Server und dem externen Repository verwenden. Wenn dies für Sie nicht zwingend erforderlich ist, müssen Sie die Option `--no-ssl` angeben. In diesem Fall würde der TSM-Befehl wie folgt aussehen:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`  
    
    Die .json-Datei ist die Datei, die Sie im ersten Schritt mit den Konfigurationseinstellungen erstellt haben. Die SSL-Zertifikatsdatei kann wie in [diesem Thema](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL)beschrieben heruntergeladen werden.
    
    Wenn Sie den obigen Befehl ausführen, wird das lokale Repository in Ihre neue externe PostgreSQL-Datenbankinstanz migriert.

## Verschieben eines externen Repositorys in ein lokales

Für die Migration von einem externen Repository zu einem lokalen Repository muss Tableau Server beendet werden.

Gehen Sie wie folgt vor, um das Tableau Server-Repository von einem externen Speicherort in die lokale Instanz zu verschieben:

1. Führen Sie den folgenden TSM-CLI-Befehl aus, um das Repository in einen bestimmten Knoten zu verschieben:
    
    `tsm topology external-services repository disable -n nodeN`
2. Wenn Sie HA für Ihr Repository einrichten, installieren Sie das Repository auf einem zweiten Knoten. Für weitere Informationen, siehe [Beispiel: Installieren und Konfigurieren eines HA-Clusters mit drei Knoten](https://help.tableau.com/current/server-linux/de-de/distrib_ha_install_3node.htm).
    
    **Hinweis:** Um das Repository auf einem zweiten Knoten zu installieren, müssen Sie zuerst den im vorherigen Schritt beschriebenen Befehl ausführen. Im ersten Schritt wird Ihr externes Repository in das lokale Repository migriert. Sie können das Repository dann auf einem zweiten Knoten auf Ihrem Tableau-Server installieren.

## Wer kann dies tun?

Tableau Server-Administratoren können externe Repositorys neu konfigurieren. Sie benötigen auch Zugriff, um PostgreSQL-Datenbankinstanzen auf Amazon oder Azure zu erstellen.