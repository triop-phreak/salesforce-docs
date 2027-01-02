---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6727d14f9d904bb33d734ada057b1e33b793e8e4ecd00aae96881fe0a02968fd
title: Aktualisieren Ihrer RDS-Instanz
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17a3ae30fefbb0fb20824f6b593fa406d73224e897a1767d599de63607c26e00
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren Ihrer RDS-Instanz

Wenn Sie feststellen, dass die aktuelle RDS-Instanz, die Sie zum Hosten des Tableau-Repositorys verwenden, ein Leistungsengpass ist, können Sie ein Upgrade Ihrer RDS-Instanz auf eine größere Größe durchführen. In diesem Thema werden die Schritte beschrieben, die Sie für ein Ugrade Ihrer RDS-Instanz verwenden können.

1. [Sichern der Tableau Server-Daten](https://help.tableau.com/current/server-linux/de-de/db_backup.htm).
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