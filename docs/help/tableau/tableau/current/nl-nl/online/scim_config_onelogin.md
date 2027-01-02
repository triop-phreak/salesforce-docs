---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89fcc876dd9974e8618d0eac1510b19ebc875c9815d22475eb08acc44467b504
title: SCIM configureren met OneLogin
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/scim_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/nl-nl/scim_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 101db60846931aafdf76aea832b7bd8201e59fd899e36df219629b5d4bb43fe7
description: Configure SCIM user and group provisioning with OneLogin.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SCIM configureren met OneLogin

U kunt gebruikersbeheer configureren via OneLogin, groepen inrichten en Tableau Cloud\-siterollen toewijzen. Als u nog niet bekend bent met de siterollen van Tableau en de mogelijkheden die elke rol biedt, raadpleeg dan [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm).

Als u de volgende stappen uitvoert, is het wellicht handig om de OneLogin-documentatie bij de hand te hebben. Begin met [Introduction to User Provisioning](https://onelogin.service-now.com/support?id=kb_article&sys_id=92999903db109700d5505eea4b961934 "Hiermee wordt de Help voor het inrichten van OneLogin-gebruikers in een apart tabblad van uw browser geopend") in de OneLogin-documentatie.

**Opmerkingen:**

- Deze stappen weerspiegelen een toepassing van derden en kunnen zonder ons medeweten worden gewijzigd. Als de hier beschreven stappen niet overeenkomen met de schermen die u in uw IdP-account ziet, leest u het algemene onderwerp [SCIM](https://help.tableau.com/current/online/nl-nl/scim_config_online.htm) en de documentatie van de IdP.
- De configuratiestappen in de IdP staan mogelijk in een andere volgorde dan wat u ziet in Tableau.

## Stap 1: Zorg dat u aan de vereisten voldoet

Voor SCIM-functionaliteit is het vereist dat u uw site zodanig configureert dat SAML, OIDC of Google SSO (eenmalige aanmelding) wordt ondersteund.

1. Voer de stappen in de volgende gedeelten in [SAML configureren met OneLogin](https://help.tableau.com/current/online/nl-nl/saml_config_onelogin.htm) uit als u SAML-verificatie gebruikt:
    
    - [Stap 1: Aan de slag](https://help.tableau.com/current/online/nl-nl/saml_config_onelogin.htm#tol-get-metadata)
    - [SAML configureren met OneLogin](https://help.tableau.com/current/online/nl-nl/saml_config_onelogin.htm#add-connector-onelogin)
2. Voltooi [Tableau Cloud of TCM configureren voor OpenID Connect](https://help.tableau.com/current/online/nl-nl/openid_auth_server_config.htm) als u OIDC-verificatie gebruikt.
3. Nadat u de stappen in deze twee gedeelten hebt uitgevoerd, moet u aangemeld blijven bij zowel de OneLogin-portal als bij Tableau Cloud, waarbij de volgende pagina's worden weergegeven:
    
    - In Tableau Cloud: Instellingen > de pagina Verificatie.
    - In de OneLogin-portal: de pagina Configuratie.

## Stap 2: Schakel SCIM-ondersteuning in

Volg de volgende stappen om SCIM-ondersteuning met OneLogin in te schakelen. Zie ook het gedeelte [Opmerkingen over en beperkingen voor SCIM-ondersteuning met OneLogin](#onelogin-support-notes) hieronder.

**Opmerking:** vergeet niet op Opslaan te klikken in de rechterbovenhoek van de OneLogin-portal nadat u configuratiewijzigingen hebt aangebracht.

### In Tableau Cloud

1. Meld u als sitebeheerder aan bij uw Tableau Cloud-site en selecteer Instellingen > Verificatie.
2. Doe het volgende:
    
    1. Klik op de pagina Verificatie onder System for Cross-domain Identity Management (SCIM) op de knop **Nieuwe configuratie**.
    2. Ga als volgt te werk in het dialoogvenster Nieuwe SCIM-configuratie:
        
        1. Voer een naam in voor de SCIM-configuratie.
        2. Kopieer de Basis-URL die moet worden gebruikt in de SCIM-instellingen van uw IdP.
        3. In de vervolgkeuzelijst Verificatie selecteert u de -verificatieconfiguratie die u wilt koppelen aan SCIM.
        4. Klik op **Opslaan**.
            
            **Opmerking:** Dit wordt ingevuld in de sectie SCIM-token.
            
            ![Een nieuwe SCIM-configuratie](/tableau/current/nl-nl/online/nl-nl/Img/scim_config_new.png)
    3. Ga als volgt te werk onder SCIM-token:
        
        1. Klik op de knop Nieuw geheim.
        2. Klik in het dialoogvenster Nieuw geheim nogmaals op de knop Nieuw geheim. Er wordt een nieuw gegenereerd geheim weergegeven.
            
            ![](/tableau/current/nl-nl/online/nl-nl/Img/scim_config_newsecret_newsecret.png)
        3. Kopieer het geheim en bewaar dit op een veilige locatie.
            
            **Belangrijk:**
            
            - Als u de SCIM-configuratie sluit voordat u het geheim kunt toevoegen aan de SCIM-instellingen van uw IdP, kunt u de SCIM-configuratie bewerken, maar moet u weer op de knop Nieuw geheim klikken om een nieuw geheim te genereren.
            - Het geheim is gekoppeld aan de Tableau-sitebeheerder die de SCIM-configuratie heeft gemaakt. Als de siterol van die gebruiker verandert of als de gebruiker geen lid meer is van de site, wordt het geheim ongeldig. In dit geval kan een andere sitebeheerder een nieuw geheim genereren voor de bestaande SCIM-configuratie en dit toevoegen aan de SCIM-instellingen van de IdP. De sitebeheerder kan ook een nieuwe SCIM-configuratie maken en er daarbij voor zorgen dat de basis-URL en het geheim worden toegevoegd aan de SCIM-instellingen van de IdP.
            
            ![](/tableau/current/nl-nl/online/nl-nl/Img/scim_config_secret.png)
        4. Klik op **Sluiten**.

### In OneLogin

1. Doe in de OneLogin-portal op de pagina Configuratie het volgende:
    
    - Klik bij API-status op Inschakelen.
    - Plak bij SCIM-dragertoken het geheime SCIM-token van Tableau Cloud dat u eerder hebt gekopieerd.
    - Kopieer de Basis-URL die wordt weergegeven in de SCIM-instellingen van Tableau Cloud en plak deze bij Base-URL voor SCIM.
        
        ![Afbeelding van de configuratiepagina van de OneLogin-portal](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-portal-configure.png)
2. Doe het volgende op de pagina Inrichting:
    
    - Selecteer Inrichting inschakelen.
    - Selecteer Opschorten voor Wanneer gebruikers worden verwijderd in OneLogin of de toegang tot de app voor de gebruiker wordt verwijderd, moet de onderstaande actie worden uitgevoerd.
        
        ![Afbeelding van de inrichtingspagina van de OneLogin-portal die is ingesteld voor Tableau Cloud](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-portal-provisioning.png)
3. Klik op Opslaan.
4. (Optioneel) Wijs op de pagina Parameters de SCIM-gebruikersnaam toe aan het kenmerk E-mail. Als u de SCIM-gebruikersnaam niet in e-mailadresindeling aan een kenmerk toewijst, moet u dit veld als onderdeel van het inrichtingsproces handmatig voor elke gebruiker invullen.
    
    Er wordt een fout weergegeven bij het inrichten van gebruikers als in de toegewezen waarde niet het e-mailadres van de gebruiker is opgenomen.

Als u de stappen voor het inrichten van gebruikers en groepen wilt voltooien, blijft u aangemeld bij de OneLogin-portal en gaat u door naar het volgende gedeelte.

## Stap 3: Richt gebruikers en groepen in

Met OneLogin kunt u op verschillende manieren gebruikerskenmerken toewijzen, zoals groepen of siterollen. U kunt ze toepassen op het niveau van de Tableau Cloud\-app, u kunt toewijzingsregels maken of u kunt ze handmatig toepassen op individuele gebruikers.

Voordat u begint, is het belangrijk om te weten dat het OneLogin-groepenconcept anders werkt dan het Tableau-groepenconcept. In OneLogin fungeren groepen als beveiligingsgrenzen om specifieke beveiligingsbeleidsregels op gebruikers toe te passen. Hierdoor kunnen gebruikers tot slechts één groep tegelijk behoren.

Bovendien gebruikt OneLogin rollen als container voor toepassingen waartoe verschillende gebruikersgroepen toegang hebben. Zodra u gebruikers aan een rol toewijst, geeft u hen toegang tot alle toepassingen die bij de rol horen. Dit is vergelijkbaar met het Tableau-concept van groepen. Gebruikers kunnen meerdere rollen hebben in OneLogin, die kunnen worden toegewezen aan een doeltoepassingsgroep, zoals Tableau Cloud.

**Opmerking:** bij de volgende stappen gaan we ervan uit dat u bent aangemeld bij de OneLogin-portal en de Tableau Cloud-app. Deze stappen bieden Tableau-specifieke informatie die u kunt gebruiken in combinatie met de OneLogin-documentatie om groeps- en siterolkenmerken aan gebruikers toe te wijzen.

### Een gebruiker inrichten

Volg de volgende stappen om individuele gebruikers via de OneLogin-portal in te richten voor Tableau Cloud.

1. Ga naar het tabblad Gebruikers en selecteer de gebruiker die u wilt inrichten. Hiermee wordt de pagina met gebruikersinstellingen geopend.
2. Klik in het linkernavigatiemenu op Toepassingen.
3. Klik op de pagina Toepassingen op het plus (+)-pictogram om de gebruiker in te richten voor uw Tableau Cloud\-toepassing, en klik vervolgens op Doorgaan.
4. Voer de juiste Tableau Cloud\-siterol voor de gebruiker in het veld Siterol in. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm) voor meer informatie over siterollen.
5. Klik op Opslaan.

### Meerdere gebruikers met OneLogin-rollen inrichten

U kunt meerdere gebruikers inrichten voorTableau Cloud door rollen toe te wijzen in OneLogin. Gebruikers kunnen handmatig of automatisch met behulp van toewijzingen aan rollen worden toegevoegd.

Gebruikers aan een rol toevoegen:

1. Ga naar Gebruikers > Rollen en selecteer een bestaande rol of maak een Nieuwe rol. Zie het OneLogin-artikel [Roles](https://onelogin.service-now.com/support?id=kb_article&sys_id=ea03f767db889c54d5505eea4b961950&kb_category=fdf52dfcdbd45340d5505eea4b96192b) voor meer informatie.
    
    Op het volgende voorbeeld ziet u de rol 'Verkoop' die we later als groep zullen gebruiken in Tableau Cloud.
    
    ![Aanmeldingsvoorwaarden per gebruiker toewijzen.](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-role-example.png)
2. Wijs op de pagina Toepassingen de roltoegang toe aan de Tableau Cloud\-toepassing. Hiermee worden de gekoppelde gebruikers automatisch aan de toepassing toegewezen.
3. Op de pagina Gebruikers kunt u gebruikers handmatig aan een rol toevoegen door hun voor- en achternaam in te voeren. U kunt ook een toewijzing toevoegen om gebruikers automatisch aan een rol te laten toevoegen op basis van specifieke kenmerken, zoals bijvoorbeeld hun Active Directory-groep.
    
    ![Aanmeldingsvoorwaarden per rol en afdeling toewijzen.](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-mapping-example.png)
4. Nadat u gebruikers aan rollen hebt toegevoegd, raden wij aan om regels binnen de toepassing te maken om de juiste Tableau Cloud\-siterol te laten toewijzen op basis van de OneLogin-rol. Zie het OneLogin-artikel [Configure Apps](https://onelogin.service-now.com/support?id=kb_article&sys_id=9a6708241b7b38106a0b40c8cc4bcb4f&kb_category=e9866930db185340d5505eea4b9619b7) voor meer informatie.
    
    In de onderstaande afbeelding wordt aan gebruikers met de rol 'Verkoop' de siterol 'Creator' toegewezen in Tableau Cloud. Op dezelfde manier krijgen gebruikers met de rol 'Marketing' de siterol 'Viewer' toegewezen.
    
    ![Vereisten voor SSO-regels voor Tableau Cloud.](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-rules-example.png)

### Gebruikers aan bestaande Tableau Cloud\-groepen toevoegen

Importeer Tableau Cloud\-groepen in OneLogin en geef aan welke groepen u standaard wilt selecteren in het dialoogvenster voor gebruikersinrichting.

1. Klik op de pagina Parameters op Groepen en schakel het selectievakje Opnemen in gebruikersinrichting in.
2. Ga naar de pagina Inrichting en klik in het gedeelte Rechten op Vernieuwen.
    
    Hiermee worden de groepen geïmporteerd vanuit Tableau Cloud.
3. Ga terug naar de pagina Parameters en selecteer vervolgens de groepen die u als geselecteerde waarden wilt weergeven in het dialoogvenster waarin gebruikers worden ingericht.
    
    ![Een formulier voor het bewerken van veldgroepen.](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-group-provision.png)
4. Om het groepslidmaatschap te wijzigen, gaat u naar de pagina Gebruikers, selecteert u een gebruiker en wijzigt u in het gedeelte Groepen de beschikbare en geselecteerde waarden.

U kunt ook toewijzingen maken waarmee gebruikers automatisch in groepen worden ingedeeld op basis van de voorwaarden die u definieert. Zie het OneLogin-artikel [Mappings](https://onelogin.service-now.com/support?id=kb_article&sys_id=95f649acdb285890d5505eea4b961904 "Met de link opent u het artikel van het Helpcentrum van OneLogin in een nieuw tabblad van uw browser.") voor meer informatie.

### Groepen maken in Tableau Cloud vanuit OneLogin

Volg de volgende stappen om Tableau Cloud-groepen te maken op basis van kenmerken in OneLogin-toewijzingen. U kunt bijvoorbeeld een groep in Tableau Cloud maken op basis van gebruikersrollen.

1. Ga naar Toepassingen, selecteer de Tableau Cloud-toepassing en vervolgens Regels.
2. Klik op de pagina Regels op klik Regel toevoegen om het venster voor het bewerken van toewijzingen te openen.
3. Selecteer onder Acties de optie Groepen instellen in het vervolgkeuzemenu en selecteer vervolgens Toewijzen vanuit OneLogin.
    
    In het voorwaardenveld met waarden worden reguliere expressies gebruikt. Als u een groep in Tableau Cloud wilt maken die overeenkomt met de rolnaam in OneLogin, typt u `.*` in het tekstveld.
    
    ![Een formulier voor het bewerken van de toewijzing van een toepassing.](/tableau/current/nl-nl/online/nl-nl/Img/scim-onelogin-editmapping.png)

### Tableau-siterollen toewijzen

Standaard wordt aan gebruikers de volgende rechten toegewezen: de siterol Viewer, die het licentietype **Viewer** gebruikt.

Welke methode u ook kiest in OneLogin om siterollen toe te wijzen, op een gegeven moment moet u de naam van de siterol in een tekstvak invoeren. Zie [Geldige Tableau-siterolwaarden](#site-role-values-onelogin-provision) hieronder voor de toegestane waarden die u kunt typen.

Hier zijn enkele manieren waarop u siterollen kunt toewijzen

Voor individuele gebruikers:

1. Selecteer de gebruiker op de pagina Gebruikers en navigeer vervolgens naar het tabblad Toepassingen. Selecteer de overeenkomstige Tableau Cloud\-toepassing.
2. Typ in de gebruikersinstellingen de naam van de siterol in het tekstvak Siterol.

Voor een groep gebruikers:

1. Klik op de pagina Parameters op Siterol en selecteer vervolgens voor Waarde een van de opties voor het toewijzen van het siterolkenmerk
    
    Bijvoorbeeld:
    
    - Als alle gebruikers dezelfde siterol hebben, selecteert u Macro en voert u de naam van de siterol in.
    - Als de OneLogin-gebruikersmap de siterol bevat, selecteert u het overeenkomstige kenmerk.
2. Maak op de pagina Regels een regel die een rol toewijst aan een bepaalde rol in Tableau Cloud.

Wanneer u klaar bent met het toewijzen van de siterol, klikt u op Opslaan.

### Geldige Tableau-siterolwaarden

Op de pagina Inrichting in uw OneLogin-portal zijn de waarden voor siterollen die u kunt invoeren gebaseerd op huidige of oude licentierollen.

- **Huidige licentierollen** omvat de volgende siterolwaarden:
    
    Creator, Explorer, Explorer kan publiceren, Alleen-lezen, Serverbeheerder, Sitebeheerder Explorer, Sitebeheerder Creator, Zonder licentie of Viewer.
- **Oudere (pre-v2018.1) licentietypen** bestaat uit de volgende siterollen:
    
    Interactor, Uitgever, Serverbeheerder, Sitebeheerder, Zonder licentie, Zonder licentie met publiceren, Viewer of Viewer met publiceren

Voor meer informatie over de gevolgen van het wijzigen van gebruikerskenmerken of hoe u handmatig gewijzigde individuele gebruikerskenmerken opnieuw kunt instellen, verwijzen wij u naar het OneLogin-artikel [Provisioning Attributes: the Effect of Defaults, Rules, and Manual Entry](https://onelogin.service-now.com/support?id=kb_article&sys_id=6ea91d03db109700d5505eea4b96199a "Hiermee wordt het OneLogin Help-artikel in een nieuw tabblad van uw browser geopend").

## Opmerkingen over en beperkingen voor SCIM-ondersteuning met OneLogin

- U moet voor elke site die u met SCIM wilt beheren een aparte Tableau Cloud\-app toevoegen.
- Bij het verwijderen van de inrichting van een gebruiker of het verwijderen van een bestaande gebruiker uit de Tableau Cloud-toepassing in OneLogin, wordt de gebruiker omgezet naar de siterol Zonder licentie in Tableau Cloud voor het geval deze eigenaar van inhoud is. Als de gebruiker eigenaar van inhoud is, moet u eerst het eigendom van die inhoud opnieuw toewijzen voordat u de gebruiker handmatig uit Tableau Cloud kunt verwijderen.
- Het gebruik van SCIM met [Licentie verlenen bij aanmelding](https://help.tableau.com/current/online/nl-nl/grant_role.htm) wordt niet ondersteund en kan leiden tot onjuist ingerichte siterollen voor gebruikers of groepen.