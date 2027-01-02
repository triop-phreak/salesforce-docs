---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed75b877f84cc94b5532a7489d022192512f814a793658af8fd93da5278422ee
title: "Stap 1: uw Salesforce-organisatie activeren"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 588bc6adcb7955a02daec18cf0034447f5f410fd1cec8dcda82f2bf9d17f09aa
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 1: uw Salesforce-organisatie activeren

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Salesforce-beheerder

**Over deze stap:** Tableau Next en Data Cloud vereisen een Salesforce-organisatie als basis. Een organisatie ('org') is een implementatie van Salesforce met een gedefinieerde groep gelicentieerde gebruikers. Uw organisatie omvat al uw data en applicaties. Alle verwachte Tableau Next\-gebruikers moeten in deze Salesforce-organisatie zijn opgenomen.

## Uw Salesforce-organisatie activeren

**Waarom:** Een Salesforce-organisatie is de unieke, virtuele ruimte van een bedrijf op het Salesforce-cloudplatform die alle Salesforce-data, -apps en -aanpassingen bevat. Het is de gecentraliseerde, veilige hub voor uw bedrijfsactiviteiten op Salesforce, inclusief Tableau Next, Data Cloud en Agentforce.

Hoe u dit doet

Nadat uw aankoop is voltooid, stuurt Salesforce u een e-mailuitnodiging om uw nieuwe Salesforce-organisatie te activeren als u er nog geen hebt. Bij de activering wordt uw Salesforce-organisatie ingericht en wordt een Salesforce-organisatiegebruiker gemaakt.

Meld u aan bij uw organisatie via de link in de e-mail met uw inloggegevens

**Meer info**: [Uw Salesforce-organisatie activeren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Verificatie dat Data Cloud is ingericht

**Waarom:** Data Cloud is een vereiste voor Tableau Next. Data Cloud wordt automatisch ingericht zodra een Data Cloud-licentie wordt toegevoegd aan uw Salesforce-organisatie, behalve in Developer-organisaties. Tableau Semantics is beschikbaar voor Data Cloud-klanten en de mogelijkheden ervan zijn beschikbaar in zowel Data Cloud als Tableau Next.

Hoe u dit doet

1. Selecteer bovenaan elke Salesforce-pagina het tandwielpictogram ![Tandwielpictogram](/tableau/current/nl-nl/tableau-next/nl-nl/Img/sf_setup_gear.png) en selecteer Instellingen.
2. Voer Data Cloud in het vak Snel zoeken in en zoek naar Data Cloud Setup.
3. Als die optie verschijnt, beschikt u over Data Cloud en Tableau Semantics.

**Opmerking:** Ontwikkelaarsorganisaties moeten Data Cloud handmatig inschakelen door de optie Get Started (Aan de slag) te selecteren in Data Cloud Setup. Zie [Data Cloud inschakelen](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) voor meer informatie.

## Gebruikers toevoegen aan uw Salesforce-organisatie

**Waarom:** Als u naast uzelf nog meer gebruikers wilt toevoegen aan Tableau Next, moet u deze toevoegen aan uw Salesforce-organisatie. Gebruikers moeten al in Salesforce bestaan voordat u ze toegang kunt verlenen tot Data Cloud en Tableau Next. Met deze stap voegt u alleen gebruikers toe aan uw organisatie. Machtigingssets voor Tableau Next en Data Cloud worden behandeld in stap 3.

Hoe u dit doet

Gebruikers toevoegen aan uw Salesforce-organisatie:

1. Ga naar het vak Snel zoeken in Instellingen, en typ en selecteer Gebruikers.
2. Selecteer Nieuwe gebruiker om een enkele gebruiker toe te voegen, of selecteer Meerdere gebruikers toevoegen.
3. Selecteer een gebruikerslicentie en een profiel om te koppelen aan de gebruikers die u aanmaakt. Tableau Next\-gebruikers hebben minimaal de Identity-gebruikerslicentie nodig, maar indien van toepassing kan een andere licentie worden gebruikt.
    
    ![De instellingenpagina voor het maken van een nieuwe gebruiker in Salesforce. Deze pagina bevat een aantal velden, waarvan het veld 'Gebruikerslicentie' is gemarkeerd.](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tabnext_setup_lic.png)
4. Selecteer Wachtwoorden genereren en stel gebruikers via e-mail op de hoogte dat ze een inlognaam en een tijdelijk wachtwoord naar elke gebruiker moeten sturen.
5. Sla uw werk op.

Zie [Richtlijnen voor het toevoegen van gebruikers](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Eén gebruiker toevoegen](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) en [Meerdere gebruikers toevoegen](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5) voor meer informatie over het toevoegen van Salesforce-gebruikers.

## Data Cloud Architect- en Tableau Next\-beheerdersrechten toewijzen aan een gebruiker

**Waarom:** Data Cloud Architect kan Data Cloud inschakelen en configureren. De architect kan de Salesforce-beheerder zijn, of een andere gebruiker. Als u de Salesforce-beheerder bent (met een systeembeheerdersprofiel), hebt u geen standaardmachtigingsset voor Data Cloud nodig om toegang te krijgen tot de Data Cloud-installatie. De Tableau Next\-beheerder kan Tableau Next inschakelen en configureren. De Tableau Next\-beheerder kan dezelfde gebruiker zijn als de Data Cloud-architect (aanbevolen), de Salesforce-beheerder of een andere gebruiker.

Hoe u dit doet

1. Wijs Data Cloud-architect-machtigingen en Tableau Next\-beheerdersmachtigingen toe aan de gebruiker of gebruikers die Data Cloud en Tableau Next gaan instellen en wijs machtigingen toe aan gebruikers.
2. Ga naar het vak Snel zoeken in Instellingen, en typ en selecteer Gebruikers.

![Het deelvenster Instellingen met de optie 'Gebruikers' gemarkeerd.](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tabnext_setup_users.png)

4. Voeg nieuwe gebruikers toe of bewerk een bestaande gebruiker.
5. Selecteer een gebruiker en klik op Toewijzingen van machtigingssets.
6. Klik op Toewijzingen bewerken.  
    ![Het tabblad Toewijzing van machtigingssets met de knop Toewijzingen bewerken gemarkeerd.](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tabnext_setup_editassign.png)
7. Selecteer de machtigingsset Data Cloud-architect en klik op Toevoegen.
8. Selecteer de machtigingsset Tableau Next\-beheerder en klik op Toevoegen.  
    ![Een venster met twee lijsten: aan de linkerkant staan de beschikbare machtigingssets en aan de rechterkant de ingeschakelde machtigingssets. De rechterkant is gemarkeerd en bevat de machtigingssets voor Data Cloud-architect en Tableau Next-beheerder.](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tabnext_setup_permset.png)
9. Sla uw wijzigingen op.

Zie [Tableau Next\-machtigingssets en licenties](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) en [Een Tableau Next\-machtigingsset toewijzen aan een gebruiker](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5) voor meer informatie over de beschikbare machtigingssets voor Tableau Next. Zie [Standaardmachtigingssets voor Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) voor meer informatie over Data Cloud-architectmachtigingen.

## U bent klaar!

Gefeliciteerd! U hebt nu een werkende Salesforce-organisatie met Data Cloud en Tableau Semantics, en een beheerder voor Tableau Next! Ga naar de volgende stap om Data Cloud te configureren en om Tableau Next in te schakelen.

_Ga door naar_ [Ga door naar stap 2: Data Cloud configureren en Tableau Next inschakelen](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_configure_data_cloud.htm)

## Bronnen

- [Wat gebeurt er als u Salesforce koopt?](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Licentieoverzicht](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Gebruikers toevoegen en beheren](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Standaardmachtigingssets voor Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Richtlijnen voor het toevoegen van gebruikers](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Eén gebruiker toevoegen](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) en [Meerdere gebruikers toevoegen](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Data Cloud inschakelen](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Uw Salesforce-organisatie activeren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)