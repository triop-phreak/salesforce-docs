---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d954e4366c0ef3e88aaaa9c499ded0ace2af6554ece16feb6e89c0692ab48d7b
title: Tableau Server installeren met externe PostgreSQL-opslagplaats
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb7c5c48264c54cdb72a21802d1e1c6c45411777b5928013f7e9d336f73f283a
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren met externe PostgreSQL-opslagplaats

In dit onderwerp wordt beschreven hoe u Tableau Server installeert en configureert voor het gebruik van een externe service voor Tableau Server-opslagplaats.

## Voor de installatie

- U moet Advanced Management hebben geactiveerd op uw Tableau Server.Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.
- Uw Tableau Server-omgeving moet een van de volgende opties zijn:
    
    - Openbare cloudservices:
        - AWS-cloudservices.Zie [Tableau Server installeren op Amazon Web Services](https://help.tableau.com/current/server-linux/nl-nl/ts_aws_welcome.htm) voor meer informatie over de installatie van Tableau Server op AWS.
        - Azure-cloudservices.Zie [Tableau Server installeren op Microsoft Azure](https://help.tableau.com/current/server/nl-NL/ts_azure_welcome.htm) voor meer informatie over de installatie van Tableau Server op Azure.
        - Google-cloudservices.Zie [Tableau Server voor de gezondheidszorg installeren op het Google Cloud Platform](https://help.tableau.com/current/server/nl-nl/ts_gcp_welcome.htm) voor meer informatie over de installatie van Tableau Server op Google Cloud.
    - Op locatie: Dit is Tableau Server die draait op de hardware van uw organisatie of bedrijf en niet in een openbare cloud.
- Er moet een instantie van de PostgreSQL-database geïnstalleerd en gereed zijn.U hebt ook het eindpunt van uw PostgreSQL DB-instantie nodig.
    
    - Tableau Server op **AWS**
        - Voor een volledig beheerde serveroptie met behulp van Amazon RDS volgt u de richtlijnen die in detail worden beschreven in [Een PostgreSQL DB-instantie maken in AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_RDS.htm).
        - Voor een zelfbeheerde serveroptie gebruikt u AWS EC2 en [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm)
    - Tableau Server op **Azure**:
        - Zie [Een Azure Database PostgreSQL-instantie maken op Azure](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_Azure.htm) voor een volledig beheerde serveroptie met behulp van Azure DB.
        - Voor een zelfbeheerde serveroptie gebruikt u Azure VM en [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm).
    - Tableau Server op **Google Cloud**:
        - Voor een volledig beheerde serveroptie met behulp van een Google Cloud PostgreSQL-instantie volgt u de richtlijnen in [Een PostgreSQL-instantie maken in Google Cloud](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_gcp.htm)
        - Voor een zelfbeheerde serveroptie gebruikt u Google Cloud VM en [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm)
    - Zie [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm) als u dit op locatie installeert[Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm)
- Download het SSL-certificaat:
    
    Beveiligde verbindingen tussen Tableau Server en de Externe opslagplaats zijn **niet** vereist, maar aanbevolen.
    
    Als u SSL-verbindingen wilt instellen voor communicatie tussen Tableau Server en de Externe opslagplaats, doet u het volgende:
    
    - Amazon RDS: zie [SSL gebruiken om de verbinding met een DB-instantie te versleutelen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL) (in het Engels).
    - Azure Database for PostgreSQL: zie [TLS-connectiviteit configureren in Azure Database for PostgreSQL](https://docs.microsoft.com/nl-nl/azure/postgresql/concepts-ssl-connection-security).
    - Google Cloud-database: zie [SSL/TLS-certificaten configureren](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl) (in het Engels).
    - Stand-alone PostgreSQL-database: het CA-certificaat dat u hebt gebruikt om SSL voor de database te configureren, moet worden gekopieerd naar het oorspronkelijke knooppunt van Tableau Server.Zie [SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm#configure-ssl)voor meer informatie over het configureren van SSL voor uw PostgreSQL-database.

## Tableau Server installeren en configureren

### Stap 1: Maak een configuratiebestand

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
    
    - Amazon RDS: gebruik "rails" voor de gebruikersnaam.Dit is de gebruiker die u hebt opgegeven bij het maken van de RDS-instantie.
        
        > [!IMPORTANT]
        > 
        > U moet "rails" gebruiken als masterUsername.Dit is vereist voor een correcte werking van de externe opslagplaats met Tableau Server.
    - Azure Database, Google Cloud PostgreSQL-instantie of stand-alone PostgreSQL-database: kies een gebruikersnaam die aan uw vereisten voldoet.Wij raden aan om **postgres** te gebruiken als de gebruikersnaam van de beheerder.Als u ervoor kiest om een andere gebruikersnaam te gebruiken, zorg er dan voor dat de gebruikersnaam niet begint met **pg** of met **azure**.De gebruikersnaam mag ook niet **rails**, **tblwgadmin**, **tableau**, **readonly** of **tbladminviews** zijn.
- **masterPassword:** Dit is hetzelfde wachtwoord dat u hebt opgegeven bij het maken van de PostgreSQL-database-instantie.
- **host:** Dit is het eindpunt van uw PostgreSQL-database-instantie.
- **port:** De databasepoort die u hebt opgegeven bij het maken van de PostgreSQL DB-instantie.

### Stap 2: Installeer Tableau Server en configureer de Externe opslagplaats

**Met behulp van TSM CLI:**

1. [TSM installeren en initialiseren](https://help.tableau.com/current/server-linux/nl-nl/setup.htm): volg de De TSM CLI gebruiken\-instructies in dit artikel en voltooi stap 1-5. Hiermee wordt het configuratieprogramma uitgevoerd en TSM geïnstalleerd.
2. [Tableau Server activeren en registreren](https://help.tableau.com/current/server-linux/nl-nl/activate.htm): geef de Tableau Server-sleutel en de Advanced Management\-sleutel op tijdens de activeringsstap.U moet de volgende opdracht twee keer uitvoeren, eerst met de productcode van Tableau Server en vervolgens met de productcode van Advanced Management:
    
    `tsm licenses activate -k <product key>`
3. [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm): volg de De TSM CLI gebruiken\-instructies in het artikel om de initiële knooppuntinstellingen te configureren.
    
    > [!IMPORTANT]
    > 
    > Belangrijk!Voer de stap voor het **initialiseren en starten van Tableau Server** niet uit wanneer u het initiële knooppunt configureert.Nadat u de andere stappen in het onderwerp [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm) hebt voltooid, keert u terug naar deze pagina en volgt u de rest van de instructies.
4. Configureer Tableau Server om de externe opslagplaats te gebruiken met behulp van de volgende opdrachten:

- Geef de instellingen van de externe opslagplaats op met behulp van het JSON-bestand dat u in de vorige stap hebt gemaakt:
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    Het JSON-bestand is het bestand dat u in de eerste stap hebt gemaakt met de configuratie-instellingen.
    
    **Opmerking:** Het SSL-certificaat is alleen nodig als u versleutelde verbindingen gebruikt tussen Tableau Server en de Externe opslagplaats.Als dit voor u niet noodzakelijk is, moet u de optie --no-ssl opgeven.In dat geval ziet uw tsm-opdracht er als volgt uit:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Pas de wijzigingen toe:
    
    `tsm pending-changes apply`

### Stap 3: Voltooi tsm initialize

Tableau Server initialiseren en starten:

`tsm initialize --start-server --request-timeout 1800`

### Stap 4: Voltooi de installatie

[Een beheerdersaccount toevoegen](https://help.tableau.com/current/server-linux/nl-nl/startup.htm) en voltooi de installatie.

## Wie kan dit doen?

Tableau Server-beheerders kunnen Tableau Server installeren en configureren.