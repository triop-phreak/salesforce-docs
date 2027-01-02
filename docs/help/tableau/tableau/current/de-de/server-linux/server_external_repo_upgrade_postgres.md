---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d14ee52a911001245225c8b3c2fa2917d69e54fb9ce4781fd29f1091b63b7bbd
title: Aktualisieren von Tableau Server mit externem Repository für eine neue Hauptversion von PostgreSQL
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 801e75da88778cbc1e1eb2ca8a6511736de64c7c252172b05f295c07bb890faa
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Tableau Server mit externem Repository für eine neue Hauptversion von PostgreSQL

**Wichtig:** Ab Version 2026.3 installiert Tableau Server Dienste, die die pgvector-Erweiterung in der PostgreSQL-Datenbank (Repository) erfordern.Diese ist ab Tableau Server Version 2026.2 bereits installiert, aber wenn Sie ein externes Repository verwenden, müssen Sie die pgvector-Erweiterung möglicherweise separat installieren und konfigurieren.Weitere Informationen finden Sie unter [Über Tableau Server und die pgvector-Erweiterung in PostgreSQL](https://help.tableau.com/current/server-linux/de-de/server_repository_pgvector.htm).

Wenn sich die PostgreSQL-Hauptversionsanforderung für Tableau Server ändert, müssen Sie einige spezifische Anweisungen befolgen, um sicherzustellen, dass ihr Tableau Server-Upgrade erfolgreich ist. Tableau Server 2020.4 erfordert beispielsweise, dass für das Repository PostgreSQL-Version 12 verwendet wird. Dies ist eine wichtige Versionsänderung gegenüber PostgreSQL-Version 9.x, die in Tableau Server-Versionen vor 2020.4 verwendet wurde. Wenn Sie also von einer früheren Version von Tableau Server auf Version 2020.4 oder höher aktualisieren, müssen Sie die in den folgenden Abschnitten beschriebenen Schritte ausführen, um das Upgrade abzuschließen.

Dieses Thema beinhaltet auch die Produktkompatibilität zwischen PostgreSQL und Tableau Server.

## Vor dem Upgrade

Sie können kein direktes Upgrade durchführen, um die PostgreSQL-Version auf Ihrer vorhandenen PostgreSQL DB-Instanz in Amazon RDS oder Azure Database for PostgreSQL DB zu aktualisieren. Stattdessen müssen Sie eine neue Instanz erstellen und Tableau Server während des Upgrades auf die neue Instanz verweisen. Verwenden Sie die folgenden Informationen, um eine neue Instanz zu erstellen und sich auf das Upgrade vorzubereiten:

1. Erstellen Sie eine neue Instanz der PostgreSQL-Datenbankinstanz:
    1. [Erstellen einer PostgreSQL-Datenbankinstanz auf dem AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_RDS.htm)
    2. [Erstellen einer Azure Database-PostgreSQL-Instanz in Azure](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_Azure.htm)
    3. [Erstellen einer PostgreSQL-Instanz in Google Cloud](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_gcp.htm)
    4. [Erstellen einer PostgreSQL-Datenbank als eigenständige Installation](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm)
2. SSL-Verbindungen sind **nicht** erforderlich, werden aber empfohlen. Wenn Sie SSL-Verbindungen für die Kommunikation zwischen Tableau Server und dem externen Repository einrichten möchten, gehen Sie wie folgt vor:
    - **Amazon RDS:** Siehe [Verwenden von SSL zum Verschlüsseln der Verbindung zu einer DB-Instanz](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - **Azure-Datenbank:** Siehe [Konfigurieren der TLS-Konnektivität für Azure Database for PostgreSQL](https://docs.microsoft.com/de-de/azure/postgresql/concepts-ssl-connection-security).
    - **Google Cloud-Instanz:** Siehe [SSL/TLS-Zertifikate konfigurieren](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Eigenständige PostgreSQL-Instanz:** Siehe [Konfigurieren von SSL](https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_standalone.htm#configure-ssl).
3. Erstellen Sie eine Konfigurationsdatei für die neue Instanz, die Sie in Schritt 1 erstellt haben.
    
    Erstellen Sie eine .json-Datei mit den folgenden Konfigurationseinstellungen:
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **flavor:** Dies ist die Art des externen Dienstes, den Sie für das Tableau Server-Repository verwenden werden.
        
        - Amazon RDS: Verwenden Sie "rds"
        - Azure-Datenbank: Verwenden Sie "azure"
        - Google Cloud-Datenbank: Verwenden Sie "gcp"
        - Eigenständige PostgreSQL-Datenbank: Verwenden Sie "generic"
    - **masterUsername:**
        
        - **Amazon RDS:** Verwenden Sie "rails" für den Benutzernamen. Dies ist der Benutzer, den Sie beim Anlegen der RDS-Instanz angegeben haben.
            
            > [!IMPORTANT]
            > 
            > Sie müssen "rails" als masterUsername verwenden. Dies ist erforderlich, damit das externe Repository ordnungsgemäß mit Tableau Server arbeiten kann.
        - **Azure Database-, Google Cloud-Instanz oder eigenständige PostgreSQL-Instanz:** Wählen Sie einen Benutzernamen aus, der Ihren Anforderungen entspricht. Es wird empfohlen, **postgres** als Administratorbenutzernamen zu verwenden. Wenn Sie einen anderen Benutzernamen verwenden möchten, stellen Sie sicher, dass der Benutzername nicht mit **pg** oder **azure** beginnt. Der Benutzername darf auch nicht **rails**, **tblwgadmin**, **tableau**, **readonly** oder **tbladminviews** lauten.
    - **masterPassword:** Das ist das gleiche Kennwort, das Sie beim Erstellen der PostgreSQL-Datenbankinstanz angegeben haben.
    - **host:** Das ist der Endpunkt Ihrer PostgreSQL-Datenbankinstanz.
    - **port:** Der Datenbank-Port, den Sie beim Erstellen der PostgreSQL-Datenbankinstanz angegeben haben. Der Standardport für PostgreSQL ist 5432.

## Tableau Server-Upgrade

**Hinweis:** Wenn Sie Tableau Server External Repository verwenden, müssen Sie Tableau Server mit der Befehlszeilenoption aktualisieren.

Im Folgenden finden Sie die allgemeinen Schritte zum Angeben der externen Repository-Parameter beim Ausführen des Upgrade-Skripts.

Eine vollständige Anleitung des Tableau Server-Upgrade-Prozesses finden Sie unter [Aktualisieren von früheren Versionen](https://help.tableau.com/current/server-linux/de-de/sug_plan.htm).

1. Öffnen Sie auf dem Tableau Server eine Eingabeaufforderung als Administrator.
    
    **Hinweis:** Sie müssen ein neues Befehlsfenster öffnen, da das Setup-Programm den Pfad für die neue Installation aktualisiert.
2. Navigieren Sie zum Skript-Ordner für die neue Installation.
    
    Dies ist standardmäßig:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Führen Sie das Upgrade-Skript aus, und geben Sie die Konfigurationsdatei und das SSL-Zertifikat an:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Produktkompatibilität

In der folgenden Tabelle ist die Version von PostgreSQL aufgeführt, die mit Tableau Server unterstützt wird. Verwenden Sie diese Tabelle, um die Version von PostgreSQL zu bestimmen, die für Ihr externes Repository installiert werden soll.

  
**Amazon RDS-Unterstützung:** Ein externes Repository mit Amazon RDS wird von Tableau Server, Version 2019.3 und höher, unterstützt.  
**Azure Database-Unterstützung:** Ein externes Repository mit einer Azure Database-Instanz wird von Tableau Server, Version 2020.4 und höher, unterstützt.

**Google Cloud-Unterstützung:** Ein externes Repository mit Google Cloud SQL-Instanz wird ab Tableau Server 2021.4 unterstützt.  
**Unterstützung für eigenständige PostgreSQL-Instanzen:** Ein externes Repository mit einer eigenständigen Installation einer PostgreSQL-Datenbank wird von Tableau Server, Version 2021.2 und höher, unterstützt.

Google Cloud Platform-Unterstützung: Externes Repository mit einer PostgreSQL-Instanz auf der Google Cloud Platform wird von Tableau Server, Version 2021.4 und höher, unterstützt.

**Hinweis:** Die maximale Kompatibilitätsversion für eine beliebige Tableau Server-Version ist die minimale Hauptversion oder ein beliebiges kleineres Update dafür.Wenn beispielsweise die mindestens kompatible PostgreSQL-Version 17.7 ist, wäre die maximal kompatible Version 17.x, wobei <x> gleich oder höher als 7 ist.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-Versionen</th><th>Mindestens kompatible PostgreSQL-Versionen</th></tr><tr><td><p>2022.3.0 – 2022.3.7</p><p>2023.1.0 – 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17&nbsp;– 2022.1.19<p>2022.3.8&nbsp;– 2022.3.19</p><p>2023.1.5&nbsp;– 2023.1.15</p><p>2023.3.0&nbsp;– 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20&nbsp;– 2022.3.x<p>2023.1.16&nbsp;– 2023.1.x</p><p>2023.3.9&nbsp;– 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 – 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 – 2024.2.13<p>2025.1.0 – 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x&nbsp;– 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

Legacy-Kompatibilität

Die folgende Tabelle enthält zwei Spalten:

1. Die PostgreSQL-Version, die in Tableau Server enthalten ist. Dies ist die Version, die mit Tableau Server für lokale Repositorys installiert wird.
2. Alle PostgreSQL-Versionen, die externe Repositorys unterstützen.

**Hinweise:**  
– Bei PostgreSQL-Versionen vor Version 10 geben die ersten beiden Ziffern die Hauptversion an und die Nebenversion wird durch die letzte Ziffer repräsentiert. In Version 9.4.1 gibt 9.4 beispielsweise die Hauptversion und die .1 die Nebenversion an.  
– Für PostgreSQL-Versionen ab Version 10 gibt die erste Ziffer die Hauptversion an und die Nebenversion wird durch die letzte Ziffer repräsentiert. In der Version 11.1 ist 11 beispielsweise die Hauptversion und .1 die Nebenversion.  
– Eine PostgreSQL-Version, deren Hauptversion gleich bzw. deren Nebenversion größer als die in Tableau Server enthaltene Postgres-Version ist, kann immer mit dem externen Repository und mit den explizit zulässigen älteren Versionen verwendet werden.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Tableau Server-Version</td><td>PostgreSQL-Version (in Tableau Server enthalten)</td><td>Alternative PostgreSQL-Versionen, die externe Repositorys unterstützen</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, wobei x größer als 11 ist</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.x, wobei x größer als 15 ist</td></tr><tr><td>2019.3.11&nbsp;- 2019.3.14</td><td>9.6.17</td><td>9.6.15 oder 9.6.x, wobei x größer als 17 ist</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, wobei x größer als 14 ist</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.x, wobei x größer als 15 ist</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15 oder 9.6.x, wobei x größer als 17 ist</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, wobei x größer als 15 ist</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15 oder 9.6.x, wobei x größer als 17 ist</td></tr><tr><td>2020.4&nbsp;– 2021.4</td><td>12.8</td><td><p>12.8 oder 12.x, wobei x größer als 8 ist</p></td></tr><tr><td>2022.1 und höher</td><td>13.3</td><td>13.3 oder 13.x, wobei x größer als 3 ist</td></tr></tbody></table>

## Wer kann dies tun?

Tableau Server-Administratoren können Tableau Server aktualisieren und konfigurieren.