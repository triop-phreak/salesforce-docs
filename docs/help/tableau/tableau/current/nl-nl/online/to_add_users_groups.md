---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ffe4dc53fc06c1feaf6c413a93baeb4a72dfa4483740745d1f50efd77722fc7
title: Een groep maken en er gebruikers aan toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89cb5fdf37c62d0fd0b55c18fd4b92f7b920bb60dfc3d4ef7b796e6a9095a615
description: Create a group and add users to it on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een groep maken en er gebruikers aan toevoegen

Als sitebeheerder kunt u Tableau Cloud gebruikers in groepen ordenen, zodat u meerdere gebruikers gemakkelijker kunt beheren. Groepen kunnen ook door gebruikers (zoals sitebeheerders, projecteigenaren en eigenaren van inhoud) worden gebruikt om machtigingsregels op Tableau-inhoud toe te passen.

Gebruikers kunnen tot meerdere groepen behoren.

## Een groep maken

1. Klik op een site op **Groepen** en klik vervolgens op Nieuwe groep.
2. Voer een naam voor deze groep in.
    
    ![Nieuw groepsformulier met opties voor groepsnaam, toegang op aanvraag en gelicentieerde gebruikers.](/tableau/current/nl-nl/online/nl-nl/Img/online_new_group.png)
3. Optioneel kunt u een of beide van de volgende handelingen uitvoeren:
    
    1. Als uw site een licentie heeft van het [Geïntegreerde analyses als](https://help.tableau.com/current/online/nl-nl/license_product_keys.htm#embedding) als gebruiksgebaseerd model, schakel dan het selectievakje On-demand toegang toestaan in om de on-demand toegangsmogelijkheid voor het insluiten van workflows in te schakelen.
        
        Zie [On-demand toegang via verbonden apps met directe vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm#ondemand) of [On-demand toegang via verbonden apps met OAuth 2.0-vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_eas.htm#ondemand) voor meer informatie.
    2. Selecteer Rol verlenen bij aanmelding en selecteer een minimale siterol voor de groep. Zie [Licentie verlenen bij aanmelding](https://help.tableau.com/current/online/nl-nl/grant_role.htm) voor meer informatie.
4. Klik op Create (Maken).

**Opmerking:** elke gebruiker (met uitzondering van gebruikers met on-demand toegang) die aan een Tableau Cloud-site wordt toegevoegd, wordt automatisch lid van de groep Alle gebruikers. De groep Alle gebruikers is standaard op elke site aanwezig. U kunt deze groep niet verwijderen, maar u kunt er wel machtigingen voor instellen.

## Gebruikers toevoegen aan een groep (pagina Gebruikers)

- Klik op een site op Gebruikers.
- Selecteer de gebruikers die u aan de groep wilt toevoegen en selecteer vervolgens Acties > Groepslidmaatschap.
    
    ![Een gebruikerslijst met weergavenamen, waarvan er twee zijn geselecteerd om deel uit te maken van een groepsactie.](/tableau/current/nl-nl/online/nl-nl/Img/users7.png)
- Selecteer de groepen en klik vervolgens op Opslaan.

## Gebruikers toevoegen aan een groep (pagina Groepen)

- Klik in het linkernavigatiedeelvenster op **Groepen** en klik vervolgens op de naam van de groep.
- Klik op de pagina van de groep op **Gebruikers toevoegen**.
    
    ![Groepspagina met de knop Gebruikers toevoegen.](/tableau/current/nl-nl/online/nl-nl/Img/groups_addusers.png)
- Selecteer de gebruikers die u wilt toevoegen en klik vervolgens op **Gebruikers toevoegen**.

![Het scherm Gebruikers toevoegen met een selectievakje vóór elke gebruikersnaam.](/tableau/current/nl-nl/online/nl-nl/Img/groups_addusers2.png)

## Lidmaatschap van een dynamische groep met behulp van asserties

Vanaf juni 2024 (Tableau 2024.2) kunt u groepslidmaatschap dynamisch beheren via asserties als u OIDC- of SAML-verificatie hebt geconfigureerd of met Tableau verbonden apps of uniforme toegangstokens (UAT's) gebruikt om workflows in te sluiten. Wanneer dit is geconfigureerd, ontvangt Tableau tijdens runtime, wanneer de gebruiker wordt geverifieerd, de assertie en beoordeelt vervolgens het lidmaatschap van groepen en dus de inhoud waarvan de machtigingen afhankelijk zijn van die groepen. Gebruikers worden aan een groep toegewezen op basis van de assertie en het lidmaatschap is alleen geldig zolang de gebruikers zijn aangemeld.

Voor het dynamisch beheren van groepslidmaatschappen via asserties is het nodig om 1) de instelling in te schakelen en 2) ervoor te zorgen dat de claims voor groepslidmaatschappen in de asserties zijn opgenomen.

**Opmerking:** gebruikers die dynamisch op basis van asserties worden toegevoegd, worden niet weergegeven als gebruikers in Tableau Cloud.

### Stap 1: Schakel de instelling in

Om veiligheidsredenen wordt groepslidmaatschap alleen gevalideerd in een verificatieworkflow als de site-instelling is ingeschakeld.

1. Meld u aan bij Tableau Cloud en ga naar Instellingen > Algemeen.
2. Schakel onder de kop Asserties voor groepslidmaatschap het selectievakje Sta groepsasserties toe om via SAML-, OIDC- of JWT-asserties groepslidmaatschappen mogelijk te maken in.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/abac_assertions_setting_cloud.png)
3. Schakel vervolgens het selectievakje voor het type assertie in om dit te activeren.

Zie [Asserties voor groepslidmaatschap](https://help.tableau.com/current/online/nl-nl/sites_add.htm#assertions) voor meer informatie over site-instellingen.

### Stap 2: Zorg ervoor dat claims over groepslidmaatschappen in de assertie zijn opgenomen

Er moeten twee aangepaste claims voor groepslidmaatschap worden opgenomen in de desbetreffende OIDC-, SAML- of JWT-assertie (met behulp van met Tableau verbonden apps of uniforme toegangstokens) om groepslidmaatschap aan te geven. De twee aangepaste claims voor groepslidmaatschap zijn:

- Groep: `https://tableau.com/groups`
- Groepsnamen. Deze namen moeten precies overeenkomen met de lokale groepsnamen in Tableau Cloud.

**Opmerking:** groepssets kunnen niet worden bevestigd.

Voorbeelden van asserties vindt u in een van de volgende secties:

- [Lidmaatschap van een dynamische groep in OIDC-claims](https://help.tableau.com/current/online/nl-nl/openid_auth.htm#assertions)
- [Lidmaatschap van een dynamische groep met behulp van SAML-asserties](https://help.tableau.com/current/online/nl-nl/saml_online_requ.htm#assertions)
- Verbonden apps - directe vertrouwensrelatie: [Voorbeelden van JWT's](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm#example)
- Verbonden apps - OAuth 2.0-vertrouwen: [Stap 1: Voordat u begint](https://help.tableau.com/current/online/nl-nl/connected_apps_eas.htm#jwt)