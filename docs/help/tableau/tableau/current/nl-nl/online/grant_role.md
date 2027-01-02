---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e2acc06534745fc1e86617054a661ce354c6c66fd581a657ebab4cc1ae838d0
title: Rol verlenen bij aanmelding (Licentie verlenen bij aanmelding)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/nl-nl/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10b6f792625c8831fdf4f114318856b147c0c351b22e114900e9ba626eaf0f09
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Licentie verlenen bij aanmelding

Met Licentie verlenen bij aanmelding (Rol verlenen bij aanmelding) kunnen niet-gelicentieerde gebruikers in specifieke groepen een licentie krijgen wanneer ze zich aanmelden bij een Tableau-site. Dit stroomlijnt de licentie-inrichting voor beheerders en zorgt ervoor dat gebruikers geen licentie hoeven aan te vragen voordat ze Tableau kunnen gebruiken.

Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm) voor meer informatie over minimale siterollen en de mogelijkheden van siterollen.

Stel bijvoorbeeld dat de marketinggroep van uw bedrijf 100 mensen telt, maar dat slechts 25 leden toegang nodig hebben tot Tableau Cloud. De beheerder van de Tableau Cloud-site weet niet zeker welke 25 Tableau nodig hebben. Die beheerder kan de gebruikersgroep Marketing maken met Explorer als de minimale siterol, Rol verlenen bij aanmelding selecteren en alle 100 marketingmedewerkers toevoegen aan de groep. In plaats van licenties voor de hele groep in te richten, krijgen de 25 Tableau-gebruikers in Marketing een Explorer-licentie wanneer ze zich aanmelden bij hun Tableau Cloud-site. Degenen die Tableau Cloud niet nodig hebben, blijven niet-gelicentieerd tenzij ze zich aanmelden.

**Opmerking**: zie voor meer informatie over voordelen en best practices [Rol verlenen bij aanmelding](https://help.tableau.com/current/blueprint/nl-nl/bp_license_management.htm#grant-role-on-sign-in) (in het Engels) in Tableau Blueprint, de planningstool van Tableau voor datagestuurde organisaties.

## Rol verlenen bij aanmelding activeren

U kunt 'Rol verlenen bij aanmelding' inschakelen voor nieuwe of bestaande groepen. In de volgende stappen wordt uitgelegd hoe u 'Rol verlenen bij aanmelding' kunt gebruiken om nieuwe gebruikers toe te voegen die in aanmerking komen voor een licentie, maar er mogelijk geen gebruiken. Dit kan het geval zijn als uw bedrijf veel in aanmerking komende gebruikers heeft, maar slechts een beperkt aantal Tableau-licenties.

1. Voeg op een site een nieuwe groep toe:
    
    1. Klik in het linker navigatiedeelvenster op **Groepen** en klik vervolgens op Nieuwe groep.
    2. Voer een groepsnaam in.
        
        ![Nieuw groepsformulier met opties voor groepsnaam, toegang op aanvraag en gelicentieerde gebruikers.](/tableau/current/nl-nl/online/nl-nl/Img/online_new_group.png)
    3. Als uw site is gelicentieerd met het [gebruiksgebaseerde model](https://help.tableau.com/current/online/nl-nl/license_product_keys.htm#embedded-analytics-usagebased-license-model), kunt u desgewenst het selectievakje On-demand toegang toestaan inschakelen.
        
        Zie voor meer informatie [On-demand toegang via verbonden apps met directe vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm) of [On-demand toegang via verbonden apps met OAuth 2.0-vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_eas.htm).
    4. Selecteer Rol verlenen bij aanmelding en selecteer een minimale siterol voor de groep. Deze instelling betekent dat licenties en siterollen alleen worden toegewezen aan groepsgebruikers die zich aanmelden bij deze Tableau Cloud-site.
    5. Klik op Create (Maken).
2. Voeg gebruikers toe aan een site door de gebruikersnamen van de gebruikers (in de vorm van hun e-mailadres) stuk voor stuk in te voeren of importeer gebruikers in bulk met behulp van een CSV-bestand.
    
    Als u gebruikers in bulk toevoegt, volgt u de stappen in [Gebruikers importeren](https://help.tableau.com/current/online/nl-nl/users_import.htm) via een CSV-bestand dat u maakt met behulp van de [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/online/nl-nl/csvguidelines.htm).
    
    ![Een sitebeheerder kan gebruikers toevoegen via e-mail of importeren vanuit een bestand.](/tableau/current/nl-nl/online/nl-nl/Img/users_add_online.png)
    
    Ga als volgt te werk als u gebruikers toevoegt op basis van gebruikersnaam:
    
    1. Klik op de pagina Gebruikers op de knop Gebruikers toevoegen.
    2. Voer gebruikersnamen in (in de vorm van hun e-mailadres). Zie [Gebruikers aan een site toevoegen](https://help.tableau.com/current/online/nl-nl/sites_addusers.htm) voor informatie over het toewijzen van Google-, OIDC-, SAML- of Salesforce-verificatie bij het toevoegen van gebruikers.
        
        Als u meerdere gebruikers toevoegt, scheidt u elke gebruikersnaam met een puntkomma.
        
        Bijvoorbeeld: _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
    3. Stel de siterol voor die gebruikers in op Zonder licentie.
    4. Klik op Gebruikers toevoegen.
3. Voeg de nieuwe, niet-gelicentieerde gebruikers toe aan de nieuwe groep.
    
    - Klik in het linkernavigatiedeelvenster op **Groepen** en klik vervolgens op de naam van de groep.
    - Klik op de pagina van de groep op **Gebruikers toevoegen**.
        
        ![Groepspagina met de knop Gebruikers toevoegen.](/tableau/current/nl-nl/online/nl-nl/Img/groups_addusers.png)
    - Selecteer de gebruikers die u wilt toevoegen en klik vervolgens op **Gebruikers toevoegen**.

Zie [Een groep maken en er gebruikers aan toevoegen](https://help.tableau.com/current/online/nl-nl/to_add_users_groups.htm) voor meer informatie.

## Gebruikersrollen wijzigen met Rol verlenen bij aanmelding

Als een gebruiker deel uitmaakt van een groep die gebruikmaakt van 'Rol verlenen bij aanmelding', kan die gebruikersrol niet worden ingesteld op Zonder licentie of worden gedowngraded naar een rol die lager is dan de minimale siterol die is ingesteld voor de groep, ongeacht of de gebruiker zich aanmeldt. Beheerders kunnen de siterol van een gebruiker echter handmatig upgraden.

Als u de siterol van een gebruiker wilt downgraden of de licentie van de gebruiker voor de site wilt intrekken, verwijdert u de gebruiker uit de groep(en) waarvoor 'Rol verlenen bij aanmelding' is ingeschakeld.

In overeenstemming met de voorwaarden van de [gebruikersovereenkomst voor de eindgebruiker](https://mkt.tableau.com/nl-nl/legal/tableau_eula.pdf) (in het Engels) kunnen licenties die per geautoriseerde gebruiker zijn verleend, permanent worden toegewezen aan nieuwe gebruikers. Gebruikers kunnen alleen worden teruggezet naar een lagere siterol (inclusief Zonder licentie) als ze de Server-software definitief niet langer openen in de hogere rol.

## Gebruikers verwijderen die zijn beïnvloed door Rol verlenen bij aanmelding

U kunt een gebruiker alleen van een site verwijderen als die gebruiker geen eigenaar van inhoud is. Als u een gebruiker probeert te verwijderen die eigenaar is van inhoud, wordt de siterol van de gebruiker ingesteld op Zonder licentie en wordt deze gebruiker uit alle groepen verwijderd. De gebruiker wordt echter niet van de site verwijderd. Om eigenaren van inhoud te verwijderen, verwijdert u de eigenaren uit de groep met de functie Siterol verlenen ingeschakeld of wijst u het eigendom van de inhoud toe aan een andere gebruiker. Zie 'Gebruikers van een site verwijderen' in het Help-onderwerp [Gebruikers bekijken, beheren of verwijderen](https://help.tableau.com/current/online/nl-nl/users_view.htm) voor meer informatie.

Als de functie Siterol verlenen is ingeschakeld voor de standaardgroep Alle gebruikers, kunnen gebruikers die eigenaar zijn van inhoud niet van de site worden verwijderd en kan hun licentie niet worden ingetrokken. Als u deze gebruikers wilt verwijderen of hun licentie wilt intrekken, wijst u het eigendom van de inhoud toe aan een andere gebruiker. Vervolgens verwijdert u de gebruikers of trekt u hun licentie in.

Met de Tableau REST API kunt u het eigendom van de inhoud van een werkmap aan een andere gebruiker toewijzen. Zie voor meer informatie de methode [Werkmap bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) (in het Engels) in de Help van de REST API. De REST API kan ook worden gebruikt om gebruikers van de site te verwijderen en het eigendom van de inhoud over te dragen aan een andere gebruiker. Zie voor meer informatie de methode [Gebruiker van site verwijderen](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) (in het Engels) in de Help van de REST API.

Zie [Het eigendom van inhoud beheren](https://help.tableau.com/current/online/nl-nl/owner.htm#change-the-owner-of-a-content-resource) voor meer informatie over het opnieuw toewijzen van inhoudseigendom in Tableau Cloud.