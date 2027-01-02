---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c55f2126bb3a71b1d21d62cec108a1b5ce57c10787db1a940d0abecf692bba9
title: Aktualisieren Ihrer RDS-Instanz
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06d9accebabca655228acdf938da5c597870c2b2aedad5d7682b3fcc181d418e
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren Ihrer RDS-Instanz

Wenn Sie feststellen, dass die aktuelle RDS-Instanz, die Sie zum Hosten des Tableau-Repositorys verwenden, ein Leistungsengpass ist, können Sie ein Upgrade Ihrer RDS-Instanz auf eine größere Größe durchführen. In diesem Thema werden die Schritte beschrieben, die Sie für ein Ugrade Ihrer RDS-Instanz verwenden können.

1. [Sichern der Tableau Server-Daten](https://help.tableau.com/v0.0/server-linux/de-de/db_backup.htm).
2. Beenden Sie Tableau Server:
    
    `tsm stop`
3. Nachdem Sie bestätigt haben, dass der Server heruntergefahren wurde, melden Sie sich bei der AWS Management Console an und öffnen Sie die Amazon RDS-Konsole unter
    
    https://console.aws.amazon.com/rds/.
4. Wählen Sie im Navigationsbereich **Datenbanke**n aus, und wählen Sie dann die DB-Instanz aus, die Sie ändern möchten.
5. Wählen Sie **Ändern**. Die Seite DB-Instance ändern erscheint.
6. Ändern Sie Ihre RDS-Instanz, indem Sie die DB-Instanz-Klasse auf die gewünschte Instanz-Klasse festlegen.
7. Wählen Sie **Sofort anwenden** aus um die Änderungen sofort anzuwenden. Ausführlichere Informationen finden Sie unter [Ändern einer DB-Instanz mit der PostgreSQL-Datenbank-Engine](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) auf der AWS-Dokumentationswebsite.
8. Überwachen Sie den Status der RDS-Instanz in der AWS-Konsole. Es kann eine Weile dauern, aber wenn der Status als verfügbar angezeigt wird, können Sie Tableau Server starten und den normalen Betrieb fortsetzen:
    
    `tsm start`

## Wer kann dies tun?

Der Tableau Server-Administrator, der Zugriff auf das Amazon RDS-Konto hat, kann alle erforderlichen Schritte zum Aktualisieren der Amazon RDS-Instance ausführen.