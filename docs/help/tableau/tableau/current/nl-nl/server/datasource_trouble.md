---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: accd5bf1839d7098d4d07c72e8d7758fe8e1cfb33c54c7a051be49c9d7368246
title: Problemen met databronnen oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/datasource_trouble.md
canonical_url: https://help.tableau.com/current/server/nl-nl/datasource_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e2449370fe59369680117314970fffe2b97f7db4866a089430e2d12976dead1
description: Troubleshoot data source errors, focusing on the permissions users need to connect.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met databronnen oplossen

Als gebruikers met Tableau Server-databronnen willen werken, moeten er drie zaken aanwezig zijn:

- **Machtigingen voor de databron:** Iedereen die verbinding maakt met een databron moet beschikken over de bijbehorende machtigingsmogelijkheden **Verbinding maken** en Weergave. Dit geldt ook voor gebruikers die toegang hebben tot weergaven die verbinding maken met databronnen. Iedereen die databronnen publiceert en wijzigt, moet de juiste siterol van gebruiker hebben en ook beschikken over de machtigingen **Opslaan** en **Downloaden/opslaan als**. Zie [Machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.
    
    Multidimensionale databronnen (kubus) moeten worden gedownload en gebruikt in Tableau Desktop, dus daarvoor is de machtiging **Downloaden/opslaan op internet als** nodig. Zie [Kubusdatabronnen](https://help.tableau.com/current/server/nl-nl/datasource_cube.htm) voor meer informatie over kubussen in Tableau.
- **Verificatiemogelijkheid bij de database:** Er zijn verschillende manieren waarop u verbinding kunt maken met data in Tableau en kunt bepalen wie toegang heeft tot wat. Kortom, elke entiteit die verbinding maakt met de database moet zich kunnen verifiëren. De entiteit kan Tableau Server zijn die een extractvernieuwing uitvoert. Het kan een Tableau Desktop\-gebruiker zijn die verbinding maakt met een databron die vervolgens verbinding maakt met een livedatabase. Het kan ook een Tableau Server-gebruiker zijn die naar een weergave gaat die verbinding maakt met een livedatabase. Raadpleeg [Databeveiliging](https://help.tableau.com/current/server/nl-nl/security_data.htm) voor meer informatie over uw opties.
- **Databasestuurprogramma's:** Als de persoon die de databron in Tableau Desktop heeft gemaakt en gepubliceerd extra databasestuurprogramma's moest installeren, moet u deze mogelijk ook op Tableau Server installeren. Als u een gedistribueerde installatie van Tableau Server uitvoert waarbij bijvoorbeeld het dataserverproces op een extra knooppunt wordt uitgevoerd, moeten alle vereiste databasestuurprogramma's daar worden geïnstalleerd, evenals op het initiële serverknooppunt. Voor andere processen zijn ook stuurprogramma's nodig. Zie [Databasestuurprogramma's](https://help.tableau.com/current/server/nl-nl/dbdriver.htm) voor meer informatie.

## Databronfoutberichten

Hier volgen enkele fouten die werkmapauteurs en andere gebruikers kunnen tegenkomen bij het werken met databronnen en weergaven:

**Machtiging voor toegang tot deze Tableau Server-databron geweigerd:** Voor het verbinden met een databron is de machtiging Verbinding maken vereist. Zie [Datatoegang voor gepubliceerde Tableau-databronnen](https://help.tableau.com/current/server/nl-nl/permissions.htm#PublishedData) voor meer informatie.

**Databron niet gevonden:** Iemand die met een weergave werkt, kan deze fout te zien krijgen als een databron wordt verwijderd van Tableau Server of als de pagina 'Verbinding maken met data' moet worden bijgewerkt. Om de pagina Verbinding maken met data in Tableau Desktop bij te werken, klikt u op het pictogram Vernieuwen:

![Het pictogram Vernieuwen rechts van een zoekveld.](/tableau/current/nl-nl/server/nl-nl/Img/connecttodata_refresh.png)

**Kan geen verbinding maken met deze Tableau Server-databron:** Deze fout kan optreden als de verbindingsgegevens voor de databron zijn gewijzigd, bijvoorbeeld als gevolg van een wijziging van de naam van de databaseserver. Bekijk de dataverbindingsgegevens voor de databron en bevestig dat de instellingen juist zijn.

**Kan Tableau Server-databronnen niet weergeven:** Deze fout kan optreden als een gebruiker toegang probeert te krijgen tot Tableau Server-databronnen en er verbindingsproblemen zijn tussen Tableau Server en Tableau Desktop.

**Kan geen verbinding maken met een kubusdatabron:** Als u een gepubliceerde multidimensionale databron (kubus) wilt gebruiken, moet u de databron downloaden en gebruiken in Tableau Desktop. Controleer of u de machtiging Downloaden/opslaan op internet als heeft voor de databron. Als u probeert een gepubliceerde kubusdatabron toe te voegen aan een werkmap in de webbewerkingsmodus op Tableau Server, krijgt u de foutmelding Kan geen verbinding maken met de databron. / DataServiceFailure Kan geen verbinding maken met de server '<Tableau\_Server\_name>'. Zie [Kubusdatabronnen](https://help.tableau.com/current/server/nl-nl/datasource_cube.htm) voor meer informatie over kubussen in Tableau.