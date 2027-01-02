---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ee89b22efc5d0e019d6fb5a5324446cb8d3b634bb084180742d400e1ddac90a
title: Gebruikers aan een site toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12f5f669e830b8300b0d9b62da1e04501cb10b060141ead6b7c9c82fc11d9193
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers aan een site toevoegen

Iedereen die toegang moet hebben tot Tableau Server, of het nu is om te bladeren, te publiceren, inhoud te bewerken of de site te beheren, moet als gebruiker worden toegevoegd. Beheerders hebben de volgende opties om gebruikers toe te voegen:

- Voeg een lokaal gebruikersaccount of een gebruikersaccount uit Active Directory toe, zoals verder in dit artikel wordt beschreven.
    
    U kunt ook gebruikers toevoegen door een Active Directory-groep te importeren. Zie [Groepen maken via Active Directory](https://help.tableau.com/current/server-linux/nl-nl/groups_create_ad.htm).
    
    Als u Tableau Server op Linux draait, wordt de externe directorycommunicatie geconfigureerd en beheerd met een LDAP-identiteitenarchief. In de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen.
- [Gebruikers importeren](https://help.tableau.com/current/server-linux/nl-nl/users_import.htm) via een CSV-bestand dat u maakt met behulp van de [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/server-linux/nl-nl/csvguidelines.htm).

## Toegang voor sitebeheerders tot gebruikersbeheer

Standaard kunnen sitebeheerders gebruikers aan een site toevoegen en van een site verwijderen. Op de pagina Instellingen van de site kunnen serverbeheerders deze mogelijkheid intrekken, zodat alleen serverbeheerders de gebruikers van de site kunnen beheren.

> [!TIP]
> 
>  beheerdersprofielen bieden gebruikers zonder beheerdersmachtigingen specifieke mogelijkheden op het gebied van gebruikers- en groepsbeheer zonder hun toegang tot inhoud uit te breiden.

Een sitebeheerder kan een bestaand lokaal gebruikersaccount alleen bewerken als de beheerder toegang heeft tot alle sites waarvan de gebruiker lid is. Als Gebruiker1 bijvoorbeeld lid is van site A en B, kan een beheerder van alleen site B de volledige naam van Gebruiker1 niet bewerken of het wachtwoord opnieuw instellen.

**Opmerking:** Wanneer lokale verificatie wordt gebruikt, kan een sitebeheerder die gebruikers kan toevoegen en verwijderen, zien of een gebruikersnaam is geconfigureerd als gebruiker op een site van Tableau Server.

## Lokale gebruikers toevoegen aan een site

1. Meld u aan bij Tableau Server als beheerder en selecteer indien van toepassing de site.
2. Selecteer Gebruikers. Klik op de pagina Gebruikers op Gebruikers toevoegen en vervolgens op Nieuwe gebruiker maken.
    
    ![Een dialoogvenster met opties om nieuwe gebruikers toe te voegen of gebruikers te importeren uit een csv-bestand.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users1_local.png)
3. Voer een gebruikersnaam in. Bij lokale verificatie is het gebruik van een e-mailadres voor de gebruikersnaam de beste manier om conflicten met gebruikersnamen te voorkomen (bijvoorbeeld _lrodriguez@example.com_ in plaats van _lrodriguez_).
    
    ![Een formulier voor het maken van een nieuw gebruikersaccount.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users2_local.png)
    
    Gebruikersnamen zijn niet hoofdlettergevoelig. Tekens die niet zijn toegestaan in gebruikersnamen zijn onder andere de puntkomma (;) en komma (:).
    
    Voer ook informatie in de volgende velden in:
    
    - Weergavenaam—Typ een weergavenaam voor de gebruiker (bijv. _Laura Rodríguez_).
    - Wachtwoord: typ een wachtwoord voor de gebruiker.
    - Wachtwoord bevestigen: typ het wachtwoord opnieuw.
    - E-mail: dit is optioneel en kan later worden toegevoegd in de instellingen van het gebruikersprofiel.
4. Selecteer een siterol.
    
    Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor definities van siterollen.
5. Klik op Gebruiker maken.

## Active Directory-gebruikers toevoegen aan een site

Voordat u gebruikers aan een site toevoegt, moet u [Gebruikersbeheer in implementaties met externe identiteitenarchieven](https://help.tableau.com/current/server-linux/nl-nl/users_manage_ad.htm) doornemen om te begrijpen hoe meerdere domeinen, domeinnaamgeving, NetBIOS en de indeling van Active Directory-gebruikersnamen van invloed zijn op Tableau-gebruikersbeheer.

1. Klik op een site op Gebruikers, klik op Gebruikers toevoegen en klik vervolgens op Active Directory-gebruikers.
    
    ![Een dialoogvenster waarin u kunt kiezen hoe u gebruikers aan de site wilt toevoegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users_site_add_AD.png)
2. Voer een of meer gebruikersnamen in (gescheiden door puntkomma's).
    
    Bijvoorbeeld: _tdavis; jjohnson; hwilson_
    
    Als u een gebruiker toevoegt vanuit hetzelfde Active Directory-domein waarop de server draait, kunt u de AD-gebruikersnaam typen zonder het domein. Er wordt uitgegaan van het domein van de server.
    
    **Opmerking:** Voer in dit veld niet de volledige naam van de gebruiker in. Dit kan fouten veroorzaken tijdens het importproces.
3. Selecteer een siterol.
    
    Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor definities van siterollen.
4. Klik op Gebruikers Importeren.

## Lokale gebruikers verwijderen

1. Meld u aan bij Tableau Server als beheerder, selecteer de site en open de pagina Gebruikers.
2. Selecteer de selectievakjes naast de namen van de gebruikers en selecteer Verwijderen in het menu Acties.
    
    Als een gebruiker alleen lid is van de huidige site en geen eigenaar is van de inhoud, wordt de gebruiker verwijderd van de server.
    
    Als een gebruiker die u van de huidige site verwijdert lid is van andere sites op de server, blijft hun status op die sites ongewijzigd.

## Gerelateerde informatie

- U kunt ook [Gebruikers toevoegen aan Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/users_add.htm), zonder site-affiliatie.
- Als u Tableau Server upgradet naar versie 2018.1 of hoger vanaf een versie ouder dan 2018.1 zonder gebruikersgebaseerde licenties te activeren, heeft dit invloed op gebruikers aan wie de siterol Viewer was toegewezen in de serverversie ouder dan 2018.1.
    
    Zie de sectie "Gebruikersgebaseerde licenties" in [Licentieverleningsoverzicht](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm#User-based) en [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie.