---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6839cab79e18b29abf0cee0896020bea8bdc485611f3249e54100c40b2878071
title: Groepen maken via Active Directory
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/groups_create_ad.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/groups_create_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a37e5aeb090d5c69ede64250ee86d4378836a3306663c249bc6c598c9ef2acc
description: Import Active Directory groups to create matching groups on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Groepen maken via Active Directory

U kunt AD-groepen (Active Directory) importeren om overeenkomende groepen op Tableau Server te maken, evenals een gebruiker voor elk lid van een AD-groep die zich nog niet op de server bevindt.

**Opmerking:** in de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen.

Aan elke gebruiker wordt een siterol toegewezen als onderdeel van het importproces. Als een van de te importeren gebruikers al bestaat in Tableau Server, wordt de siterol die tijdens het importproces wordt toegewezen, alleen toegepast als de gebruiker hierdoor meer toegang tot de server krijgt. Het importeren van gebruikers degradeert de siterollen niet.

## Voordat u begint

Lees [Gebruikersbeheer in implementaties met externe identiteitenarchieven](https://help.tableau.com/current/server-linux/nl-nl/users_manage_ad.htm) om na te gaan hoe meerdere domeinen, domeinnamen, NetBIOS en Active Directory-gebruikersnaamnotatie het gebruikersbeheer van Tableau beïnvloeden.

## Importeren vanuit AD om een groep toe te voegen

Als u een gebruikersgroep aan Tableau Server toevoegt, importeert u een groep uit Active Directory (AD). Wanneer u een groep importeert, voert u eerst de groepsnaam in om naar de groep te zoeken.

Als u een groepsnaam invoert, voert Tableau Server standaard een jokerquery (bijvoorbeeld \*marketing\*) uit op AD (of LDAP) om de zoekresultaten te maximaliseren. Als u met een groot AD- (of LDAP-)identiteitenarchief werkt, kan er een time-out optreden voordat u de te importeren groep kunt selecteren.

Om tijd te besparen en mogelijke time-outproblemen tijdens het importproces te voorkomen, kunt u een groepsnaam zoeken met een van de volgende methoden:

- **Exacte overeenkomst:** de meest efficiënte methode om een groepsnaam te zoeken, is door de exacte groepsnaam in te voeren met ervoor en erna een aanhalingsteken ("). Bijvoorbeeld **"marketing"**.
- **Gedeeltelijke overeenkomst:** voer een deel van de groepsnaam in en plaats een asterisk (\*) vóór en na de tekenreeks die u invoert. Bijvoorbeeld **\*ket\***.
- **Begint met:** voer het begin van de groepsnaam in, gevolgd door een asterisk (\*). Bijvoorbeeld **markt\***.
- **Eindigt met:** voer een asterisk (\*) in, gevolgd door het laatste deel van de groepsnaam. Bijvoorbeeld **\*ing**.

**Opmerking:** deze methoden zijn ook van toepassing op de manier waarop Tableau Server naar gebruikers zoekt.

1. Klik in een site op Groepen en klik vervolgens op Groepen toevoegen.
2. Typ de naam van de Active Directory-groep die u wilt importeren en selecteer vervolgens de groepsnaam in de lijst die verschijnt. Gebruik een van de bovenstaande filtermethoden om de prestaties te verbeteren.
    
    Als u een groep importeert vanuit het AD-domein waarop de server draait, kunt u de AD-groepsnaam typen zonder het domein. Er wordt uitgegaan van het domein van de server.
    
    ![Het dialoogvenster voor het importeren van een groep uit Active Directory.](/tableau/current/nl-nl/server-linux/nl-nl/Img/import_AD_group1.png)
3. Selecteer de minimale siterol voor de gebruikers.
    
    ![Het dialoogvenster voor het importeren van een groep uit Active Directory met de vervolgkeuzelijst Siterol uitgevouwen en de Sitebeheerder Explorer geselecteerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/import_AD_group2.png)
4. (Optioneel) Selecteer Rol verlenen bij aanmelding om nieuwe siterollen en licenties in te richten wanneer groepsgebruikers zich aanmelden. Zie voor meer informatie [Licentie verlenen bij aanmelding](https://help.tableau.com/current/server-linux/nl-nl/grant_role.htm).
5. Klik op de knop Importeren.

**Opmerking:** u kunt de naam van groepen die uit Active Directory zijn geïmporteerd, niet wijzigen. De groepsnaam kan alleen in Active Directory worden gewijzigd.