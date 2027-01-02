---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04760cbc6e6a4e896b421e8884bcbc9ea39e1e58b4d72a102eed071ba1c203b6
title: Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e90ab8861b438e68c5a08db3ca3b6698e2b7f89435f8fbfad3b0d0cc66534dd5
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL

**Belangrijk:** vanaf versie 2026.3 installeert Tableau Server services waarvoor de pgvector-uitbreiding in de PostgreSQL-database (opslagplaats) vereist is. Deze is vanaf Tableau Server versie 2026.2 al geïnstalleerd, maar als u een externe opslagplaats gebruikt, moet u de pgvector-uitbreiding mogelijk afzonderlijk installeren en configureren. Zie [Over Tableau Server en de pgvector-uitbreiding in PostgreSQL](https://help.tableau.com/current/server-linux/nl-nl/server_repository_pgvector.htm) voor meer informatie.

Wanneer er een wijziging is in de vereiste voor belangrijke versies van PostgreSQL voor Tableau Server, zijn er een aantal specifieke instructies die u moet volgen om ervoor te zorgen dat uw Tableau Server-upgrade succesvol is. Voor Tableau Server 2020.4 is bijvoorbeeld vereist dat de opslagplaats PostgreSQL versie 12 gebruikt. Dit is een belangrijke versiewijziging ten opzichte van PostgreSQL versie 9.x, die werd gebruikt in Tableau Server-versies vóór 2020.4. Als u dus een upgrade uitvoert van een eerdere versie van Tableau Server naar versie 2020.4 of hoger, moet u de stappen in de volgende secties uitvoeren om de upgrade te voltooien.

Dit onderwerp omvat ook de productcompatibiliteit tussen PostgreSQL en Tableau Server.

## Voordat u een upgrade uitvoert

U kunt geen in-place upgrade uitvoeren om de PostgreSQL-versie op uw bestaande PostgreSQL DB-instantie op Amazon RDS of Azure Database for PostgreSQL DB bij te werken. In plaats daarvan moet u een nieuwe instantie maken en de Tableau Server tijdens de upgrade naar de nieuwe instantie laten verwijzen. Gebruik de volgende informatie om een nieuwe instantie te maken en u voor te bereiden op de upgrade:

1. Maak een nieuwe instantie van de PostgreSQL-database-instantie:
    1. [Een PostgreSQL DB-instantie maken in AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_RDS.htm)
    2. [Een Azure Database PostgreSQL-instantie maken op Azure](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_Azure.htm)
    3. [Een PostgreSQL-instantie maken in Google Cloud](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_gcp.htm)
    4. [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm)
2. SSL-verbindingen zijn **niet** vereist maar aanbevolen. Als u SSL-verbindingen wilt instellen voor communicatie tussen Tableau Server en de Externe opslagplaats, doet u het volgende:
    - **Amazon RDS:** zie [SSL gebruiken om de verbinding met een DB-instantie te versleutelen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL) (in het Engels).
    - **Azure Database:** zie [TLS-connectiviteit configureren in Azure Database for PostgreSQL](https://docs.microsoft.com/nl-nl/azure/postgresql/concepts-ssl-connection-security).
    - **Google Cloud-instantie:** Zie [SSL/TLS-certificaten configureren](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww) (in het Engels)
    - **Stand-alone PostgreSQL-instantie:** Zie [SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm#configure-ssl).
3. Maak een configuratiebestand voor de nieuwe instantie die u in stap 1 hebt gemaakt.
    
    Maak een JSON-bestand met de volgende configuratie-instellingen:
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **flavor:** Dit is het type externe service dat u gaat gebruiken voor de Tableau Server-opslagplaats.
        
        - Amazon RDS: gebruik "rds"
        - Azure Database: gebruik "azure"
        - Google Cloud-database: gebruik "gcp"
        - Stand-alone PostgreSQL-database: gebruik "generic"
    - **masterUsername:**
        
        - **Amazon RDS:** gebruik "rails" voor de gebruikersnaam. Dit is de gebruiker die u hebt opgegeven bij het maken van de RDS-instantie.
            
            > [!IMPORTANT]
            > 
            > U moet "rails" gebruiken als masterUsername. Dit is vereist voor een correcte werking van de externe opslagplaats met Tableau Server.
        - **Azure Database, Google Cloud-instantie of stand-alone PostgreSQL-instantie:** Kies een gebruikersnaam die aan uw vereisten voldoet. Wij raden aan om **postgres** te gebruiken als de gebruikersnaam van de beheerder. Als u ervoor kiest om een andere gebruikersnaam te gebruiken, zorg er dan voor dat de gebruikersnaam niet begint met **pg** of met **azure**. De gebruikersnaam mag ook niet **rails**, **tblwgadmin**, **tableau**, **readonly** of **tbladminviews** zijn.
    - **masterPassword:** Dit is hetzelfde wachtwoord dat u hebt opgegeven bij het maken van de PostgreSQL-database-instantie.
    - **host:** Dit is het eindpunt van uw PostgreSQL-database-instantie.
    - **port:** De databasepoort die u hebt opgegeven bij het maken van de PostgreSQL DB-instantie. De standaardpoort voor PostgreSQL is 5432.

## Tableau Server upgraden

**Opmerking:** Als u de Externe opslagplaats van Tableau Server gebruikt, moet u Tableau Server upgraden via de opdrachtregeloptie.

Hieronder staan de belangrijkste stappen voor het opgeven van de externe opslagplaatsparameters bij het uitvoeren van het upgradescript.

Zie [Upgraden van eerdere versies](https://help.tableau.com/current/server-linux/nl-nl/sug_plan.htm) voor een volledig overzicht van het upgradeproces van Tableau

1. Open op de Tableau Server een opdrachtprompt als beheerder.
    
    **Opmerking:** U moet een nieuw opdrachtvenster openen, omdat het installatieprogramma het pad voor de nieuwe installatie bijwerkt.
2. Navigeer naar de scriptmap voor uw nieuwe installatie.
    
    Standaard:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Voer het upgradescript uit en geef het configuratiebestand en het SSL-certificaat op:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Productcompatibiliteit

In de onderstaande tabel staat welke versie van PostgreSQL wordt ondersteund door Tableau Server. Gebruik deze tabel om te bepalen welke versie van PostgreSQL u voor uw Externe opslagplaats moet installeren.

  
**Ondersteuning voor Amazon RDS:** Externe opslagplaatsen met Amazon RDS worden ondersteund op Tableau Server-versies 2019.3 en later.  
**Ondersteuning voor Azure Database:** Externe opslagplaatsen met een Azure Database-instantie worden ondersteund op Tableau Server-versies 2020.4 en hoger.

**Google Cloud-ondersteuning:** Externe opslagplaatsen met een Google Cloud SQL-instantie worden ondersteund op Tableau Server-versies 2021.4 en hoger.  
**Ondersteuning voor stand-alone PostgreSQL-instanties:** Externe opslagplaatsen met een stand-alone-installatie van de PostgreSQL-database worden ondersteund op Tableau Server-versies 2021.2 en hoger.

Ondersteuning voor Google Cloud Platform: Externe opslagplaatsen met een PostgreSQL-instantie op Google Cloud Platform worden ondersteund op Tableau Server-versies 2021.4 en hoger.

**Opmerking:** de maximale compatibiliteitsversie voor elke Tableau Server-versie is de minimale hoofdversie of een kleine update daarvan. Als de minimale compatibele versie van PostgreSQL bijvoorbeeld 17.7 is, is de maximale compatibele versie 17.x, waarbij <x> gelijk is aan of hoger is dan 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-versies</th><th>Minimaal compatibele versies van PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

Compatibiliteit met oudere versies

De onderstaande tabel bevat twee kolommen:

1. De PostgreSQL-versie die met Tableau Server wordt meegeleverd, is de versie die met Tableau Server wordt geïnstalleerd voor lokale opslagplaatsen.
2. Alle PostgreSQL-versies worden ondersteund voor externe opslagplaatsen.

**Opmerkingen:**  
\- Voor PostgreSQL-versies ouder dan versie 10 geven de eerste twee cijfers de primaire versie aan en de secundaire versie wordt weergegeven door het laatste cijfer. In versie 9.4.1 geeft 9.4 bijvoorbeeld de primaire versie aan en .1 de secundaire versie.  
\- Voor PostgreSQL-versies 10 of hoger geeft het eerste cijfer de primaire versie aan en wordt de secundaire versie weergegeven door het laatste cijfer. In versie 11.1 is bijvoorbeeld 11 de primaire versie en .1 de secundaire versie.  
\- Een PostgreSQL-versie met een primaire versie die gelijk is aan en een secundaire versie die groter is dan de Postgres-versie die bij Tableau Server wordt geleverd, is altijd acceptabel voor gebruik met de externe opslagplaats, samen met eventuele expliciet toegestane oudere versies.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Tableau Server-versie</td><td>PostgreSQL-versie (meegeleverd met Tableau Server)</td><td>Alternatieve PostgreSQL-versies ondersteund voor Externe opslagplaats</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, waarbij x groter is dan 11</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.x, waarbij x groter is dan 15</td></tr><tr><td>2019.3.11 - 2019.3.14</td><td>9.6.17</td><td>9.6.15, of 9.6.x, waarbij x groter is dan 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, waarbij x groter is dan 14</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.x, waarbij x groter is dan 15</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15, of 9.6.x, waarbij x groter is dan 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, waarbij x groter is dan 15</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15, of 9.6.x, waarbij x groter is dan 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12.8</td><td><p>12.8, of 12.x, waarbij x groter is dan 8</p></td></tr><tr><td>2022.1 en later</td><td>13.3</td><td>13.3 of 13.x, waarbij x groter is dan 3</td></tr></tbody></table>

## Wie kan dit doen?

Tableau Server-beheerders kunnen Tableau Server upgraden en configureren.