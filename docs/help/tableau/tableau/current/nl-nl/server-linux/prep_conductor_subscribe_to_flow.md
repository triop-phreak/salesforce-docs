---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9deb8f341ecaa55dfb1c2ebc6e638ad353de9c156e05d3a264414f758e903236
title: Gebruikers een melding sturen van succesvolle flowuitvoering
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_subscribe_to_flow.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_subscribe_to_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee24b50c22969ea29d6eb4e95bd360732717761ee2a5048a12efce4516174a2e
description: Configure email notifications for successful flow runs and subscriptions.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers een melding sturen van succesvolle flowuitvoering

_Ondersteund in Tableau Prep Builder-versie 2021.4.1 en hoger, en in Tableau Server- en Tableau Cloud-versie 2021.4 en hoger. Databeheer is vereist om deze functie te gebruiken._

Eigenaren van flows kunnen zichzelf, individuele gebruikers en groepen abonneren op e-mailmeldingen met informatie over geplande taken voor succesvolle flowuitvoeringen. De e-mail bevat links naar data in de Tableau-omgeving. In Tableau Server kunt u desgewenst ook de details van de flowuitvoering opnemen in bijgevoegde Excel- en .csv-bestanden.

Flow-abonnementen worden toegevoegd aan geplande taken voor flows. U kunt flow-abonnementen toevoegen wanneer u een nieuwe flowtaak maakt of ze aan een bestaande flowtaak toevoegen. Er worden e-mailmeldingen verzonden wanneer de geplande taak is voltooid.

## De site-instellingen voor flow-abonnementen configureren

Standaard is de site-instelling Flow-abonnementen voor het verzenden en ontvangen van e-mailmeldingen ingeschakeld.

![De site-instelling Flow-abonnementen toont het selectievakje voor het verzenden en ontvangen van e-mailmeldingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_site.png)

- Met de optie Gebruikers kunnen e-mails met flowuitvoerdata verzenden en ontvangen kan de eigenaar van de flow meldingen ontvangen en gebruikers en groepen hierop abonneren als de flow succesvol is. Via de e-mailmelding kunnen gebruikers de volledige databron openen of de flowdetails bekijken in Tableau.
- Alleen Tableau Server (niet aanbevolen): Met de optie Voeg .csv- en .xlsx-bestanden met flowuitvoer bij kan de eigenaar van de flow bestanden toevoegen aan e-mailmeldingen. De e-mailontvangers moeten worden toegevoegd aan Tableau Server. De bestanden bevatten echter de databron en kunnen buiten het Tableau-systeem worden weergegeven. Deze optie is alleen beschikbaar voor on-premise omgevingen.

## De flow publiceren

Publiceer de flowuitvoer als een bestand, databasetabel of databron. Houd bij het opslaan van de flow rekening met het volgende:

- (Alleen on-premise) Bij het publiceren kunt u de uitvoer opslaan als bestand of als databasetabel en ervoor kiezen om een ​​.csv- of .xlsx-bestand als bijlage aan de e-mail toe te voegen.
- Wanneer u de uitvoer publiceert en opslaat als een gepubliceerde databron, bevat de e-mailmelding een koppeling naar de flow in Tableau. Er kunnen geen bestanden als bijlage aan de e-mail worden toegevoegd.
- Als u ervoor kiest om de uitvoer op te slaan als een bestand, moet u een netwerkshare gebruiken en moeten de uitvoer- en invoerlocatie zijn opgenomen in een veilige lijst. Zie [Stap 4: Acceptatielijst invoer- en uitvoerlocaties](https://help.tableau.com/current/server/nl-nl/prep_conductor_configure_network_shares.htm) voor meer informatie.
- Flow-abonnementen worden ondersteund op Windows en Linux. De volgende beperkingen zijn van toepassing op flow-abonnementen op Linux:
    
    - De bestandsuitvoer moet naar een Windows-server worden uitgevoerd.
    - Voor flows die naar een bestand worden uitgevoerd, gebruikt u de UNC-indeling voor het pad: \\\\server\\pad\\bestandsnaam. Gebruik geen lokale drive-letter.
    - Het opgegeven pad moet zijn opgenomen in de acceptatielijst.
- Bij het toevoegen van bestanden als bijlage aan een e-mail bedraagt de bestandslimiet voor Tableau Cloud ongeveer 25 MB. Wanneer u een on-premise Tableau Server gebruikt, configureert u de grootte van de bijlagebestanden.

## Een flow-abonnement toevoegen

1. Selecteer als eigenaar van de flow een gepubliceerde flow in Tableau Server of Tableau Cloud waaraan u abonnementen voor e-mailmeldingen wilt toevoegen.
2. U kunt abonnementen toevoegen aan een nieuwe of bestaande taak:
    - Als u een abonnement toevoegt aan een nieuwe taak:
        1. Klik op Geplande taken > Nieuwe taak.
        2. Selecteer in het dialoogvenster Nieuwe taak een planning om de flow uit te voeren in de vervolgkeuzelijst Selecteer een planning.
        3. E-mail verzenden ter gereedmelding inschakelen

- Als u een abonnement toevoegt aan een bestaande taak:
    1. Klik op Abonnementen > Abonneren.
    2. Selecteer in het dialoogvenster Flow-abonnementen toevoegen een planning in de vervolgkeuzelijst Frequentie.

4. Begin in het veld Verzenden naar met het typen van de naam van de gebruiker of groep die u wilt invullen. Selecteer de gebruikers en groepen waarnaar u een melding wilt sturen.
    
    Gebruikers en groepen moeten door de beheerder aan de Tableau-omgeving worden toegevoegd.
5. (Optioneel) Om te worden opgenomen in de melding, selecteert u het vakje Naar mij verzenden.
6. (Optioneel) Pas in het veld Onderwerp de standaard e-mailonderwerpregel voor de melding van de flowuitvoering aan.
7. (Optioneel) Voeg informatie over de flowuitvoering toe in het tekstvak E-mailbericht.
8. Klik op Uitvoerdata opnemen en selecteer het type uitvoer dat u in de e-mail wilt opnemen.

- Als u uw flow als een bestand of databasetabeluitvoer hebt gepubliceerd, kunt u in Tableau Server ervoor kiezen om .csv- of .xlsx-bestanden met de databron als bijlage aan de e-mail toe te voegen. Dit wordt afgeraden omdat data buiten het Tableau-systeem zichtbaar kunnen zijn.
![Het selectievakje waarmee u de databron als bijlage kunt toevoegen bij het publiceren van de flowuitvoer naar een databasetabel of naar een bestand.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_text_out.png)- Als u uw data als databron hebt gepubliceerd, kunt u ervoor kiezen om de koppeling naar de databron op te nemen. Het toevoegen van bestanden als bijlage aan de e-mail wordt niet ondersteund.
![Het selectievakje om de koppeling naar de databron op te nemen bij het publiceren van de flowuitvoer als een databron.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_pub_data.png)

10. Als u een abonnement aan een bestaande taak wilt toevoegen, klikt u op Abonneren.

## Afmelden voor een flow-abonnement

Volg deze stappen om u af te melden voor e-mailmeldingen.

1. Klik onder aan een abonnements-e-mail op Afmelden.
2. Meld u als eigenaar van de flow aan bij Tableau Server of Tableau Cloud. Klik boven aan de pagina op het pictogram Meldingen.
3. Vouw het menu … uit en selecteer Melding verwijderen.

Volg deze stappen om u af te melden en het abonnement als eigenaar van de flow te verwijderen.

1. Klik op Abonnementen.
2. Open de gepubliceerde flow in Tableau Server of Tableau Cloud.
3. Klik in de lijst met flow-abonnementen op het selectievakje voor de flow waarvoor u zich wilt afmelden.
4. Selecteer Acties \> Abonnement beëindigen.

![Het menu Actie van het tabblad Abonnementen, met de optie Afmelden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_unsbscribe.png)

## Abonnementen weergeven

U kunt uw huidige flow-abonnementen bekijken in Tableau Server of Tableau Cloud.

- Op het tabblad Abonnementen op de pagina Overzicht van de flow ziet u de lijst met huidige abonnementen.
- Op het tabblad Abonnementen op de pagina Taken ziet u de lijst met abonnementen en abonnementen op werkmappen.

## Onderbroken flow-abonnementen hervatten

Soms mislukken abonnementen vanwege een probleem met de flow. Als een abonnement meer dan vijf keer mislukt, ontvangt u een e-mailmelding met de melding dat uw geplande flowtaak is opgeschort.

Als een geplande flowtaak is mislukt, wordt dit weergegeven op de pagina Overzicht van de flow.

![De pagina Overzicht van een flow, met de details voor een flowuitvoering, inclusief de uitvoerstap, uitvoernaam, status, planning en fouten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_overview.png)

Er zijn een paar manieren om een opgeschorte flowtaak te hervatten. Als u de eigenaar van de flow bent:

- In het gebied Mijn inhoud van Tableau-webpagina's verschijnt een pictogram in de kolom Laatste update om aan te geven dat het abonnement is opgeschort. Selecteer ... > Geplande taken hervatten om de taak te hervatten.
    
    ![De menuopties om een onderbroken taak te hervatten, waarbij de optie Geplande taken hervatten is gehighlight.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscription_resume.png)
- Op de pagina Geplande taken verschijnt een pictogram in de kolom Laatste update om aan te geven dat het abonnement is opgeschort. Selecteer de flow en klik vervolgens op Acties \> Hervatten.![Het menu Actie van het tabblad Geplande taken met de optie Hervatten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_resume_task.png)

## Toegang tot de flowdata vanuit een e-mailmelding

Afhankelijk van hoe de melding voor de flow is geconfigureerd, kunt u de databron en bestandsbijlagen openen vanuit de e-mailmelding.

- Klik op Flow bekijken om de flow te openen in Tableau Server of Tableau Cloud.
- Klik op het bijgevoegde bestand om de flowdata te bekijken.

![Een e-mailmelding die de succesvolle uitvoering van een flow bevestigt. De e-mail biedt informatie over de flow, de databron en de afzender.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_email.png)

### Wie kan dit doen?

- Eigenaren van flows kunnen abonnementen op flow-meldingen maken voor flows waarvan zij de eigenaar zijn.
- Om meldingen te ontvangen, moeten gebruikers en groepen door de beheerder aan de Tableau-omgeving worden toegevoegd.

Voor meer informatie kunt u de volgende artikelen raadplegen:

- Windows: [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm) en [Inhoudsrechten en -eigenaars](https://help.tableau.com/current/server/nl-nl/permissions.htm)
- Linux: [Siterollen van gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) en [Inhoudsrechten en -eigenaars](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm)