---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 122ce965d9b9cd1646bae94178b24418018876984dfabdaf21f42e98b2cbb757
title: Vereisten voor imitatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/impers_requ.md
canonical_url: https://help.tableau.com/current/server/nl-nl/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 246c1a897d87f6662224a0f67909faa781e6c9d5543efdf73025a8efc88c7ad4
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Vereisten voor imitatie

Dit is wat u nodig hebt om de functie te gebruiken:

- **Alleen liveverbindingen met SQL Server:** imitatie kan alleen worden gebruikt voor weergaven die een actieve verbinding hebben met een SQL Server-database, versie 2005 of nieuwer.
- **Individuele database-accounts:** iedereen die toegang heeft tot de weergave, moet een expliciet, individueel account in de SQL Server-database hebben waarmee de weergave verbinding maakt. Leden van een Active Directory (AD)-groep kunnen niet worden geïmiteerd. Als Jane Smith bijvoorbeeld lid is van de AD-groep Sales en haar databasebeheerder de AD-groep Sales toevoegt aan de SQL Server-database, kan Jane niet worden geïmiteerd.
- **Overeenkomende referenties en verificatietype:** de referenties van elk Tableau-gebruikersaccount en het bijbehorende Tableau-gebruikersverificatietype moeten overeenkomen met de referenties en het verificatietype in de SQL Server-database. Als bijvoorbeeld het Tableau Server-gebruikersaccount van Jane Smith `MyCo\jsmith` is, moet de gebruikersnaam in de SQL Server-database ook `MyCo\jsmith` zijn. SQL Server moet gebruikmaken van geïntegreerde verificatie van Windows.
- **Vereisten voor SQL Server:** in SQL Server moet u beschikken over een databeveiligingstabel en een weergave die databeveiliging afdwingt. Bovendien moet u eisen dat uw databasegebruikers deze weergave gebruiken.
- **SQL IMPERSONATE-account:** u hebt een SQL Server-databaseaccount nodig met de machtiging IMPERSONATE voor de bovenstaande databasegebruikers. Dit is een account met de rol sysadmin of een account waaraan de machtiging IMPERSONATE is verleend voor elk afzonderlijk gebruikersaccount (zie het [MSDN-artikel over EXECUTE AS](http://msdn.microsoft.com/en-us/library/ms181362.aspx)). Het SQL Server-account moet een van de volgende zijn:
    
    - Het 'Uitvoeren als service'-account van Tableau Server. Zie [Imitatie met een 'Uitvoeren als service'-account](https://help.tableau.com/current/server/nl-nl/impers_runas.htm).
    - Het account van de werkmapuitgever. Zie [Imiteren met ingesloten SQL-referenties](https://help.tableau.com/current/server/nl-nl/impers_SQL.htm).