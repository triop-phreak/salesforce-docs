---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 760b811c01ec8dab31fb7ed8cd0cfb1c45a7a077de0c3794241257c824157815
title: SCIM configureren met Okta
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/scim_config_okta.md
canonical_url: https://help.tableau.com/current/online/nl-nl/scim_config_okta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 896f575dd6eafc55382e8cf7ee2ce899a8fa19c2b4fcf9cd7615c1e5fd59c5f7
description: Configure SCIM user and group provisioning with Okta.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SCIM configureren met Okta

U kunt gebruikersbeheer via Okta configureren, groepen inrichten en Tableau Cloud\-siterollen toewijzen. Als u nog niet bekend bent met de siterollen van Tableau en de mogelijkheden die elke rol biedt, raadpleeg dan [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm).

Opmerkingen:

- Deze stappen weerspiegelen een toepassing van derden en kunnen zonder ons medeweten worden gewijzigd. Als de hier beschreven stappen niet overeenkomen met de schermen die u in uw IdP-account ziet, leest u het algemene onderwerp [SCIM](https://help.tableau.com/current/online/nl-nl/scim_config_online.htm) en de documentatie van de IdP.
- De configuratiestappen in de IdP staan mogelijk in een andere volgorde dan wat u ziet in Tableau.

## Stap 1: Zorg dat u aan de vereisten voldoet

Voor SCIM-functionaliteit is het vereist dat u uw site zodanig configureert dat SAML, OIDC of Google SSO (eenmalige aanmelding) wordt ondersteund.

1. Voer de stappen in de volgende gedeelten in [SAML configureren met Okta](https://help.tableau.com/current/online/nl-nl/saml_config_okta.htm) uit als u SAML-verificatie gebruikt:
    
    - [Stap 1: Aan de slag](https://help.tableau.com/current/online/nl-nl/saml_config_okta.htm#enable-saml-online-site)
    - [Stap 3. Tableau Cloud-toepassing configureren in uw IdP](https://help.tableau.com/current/online/nl-nl/saml_config_okta.htm#add_cloud_to_okta)
2. Voltooi [Tableau Cloud of TCM configureren voor OpenID Connect](https://help.tableau.com/current/online/nl-nl/openid_auth_server_config.htm) als u OIDC-verificatie gebruikt.
3. Nadat u de stappen in deze twee gedeelten hebt voltooid, moet u aangemeld blijven bij zowel de Okta-beheerdersconsole als Tableau Cloud, waarbij de volgende pagina's worden weergegeven:
    
    - In Tableau Cloud: Instellingen > de pagina Verificatie.
    - Selecteer in de Okta-beheerdersconsole achtereenvolgens Toepassingen > Toepassingen > Tableau Cloud > Inrichting.

## Stap 2: Schakel SCIM-ondersteuning in

Volg de volgende stappen om SCIM-ondersteuning met Okta in te schakelen. Zie ook het gedeelte [Opmerkingen over SCIM-ondersteuning met Okta](#okta-support-notes) hieronder.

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

### In Okta

1. Ga als volgt te werk in de Okta-beheerdersconsole:
    
    1. Selecteer in het linkerdeelvenster Toepassing > Toepassing, klik op de Tableau Cloud\-app en klik vervolgens op het tabblad Inrichting.
    2. Klik op de knop API-integratie inschakelen.
    3. Schakel het selectievakje API-integratie inschakelen in en klik op Opslaan.
    4. Doe het volgende:
        
        1. Plak bij API-token het geheime SCIM-token van Tableau Cloud dat u in de vorige stap hebt gekopieerd.
        2. Kopieer en plak bij Basis-URL de Basis-URL die wordt weergegeven in de SCIM-instellingen van Tableau Cloud.
2. Klik op de knop API-referenties testen om te controleren of de configuratie juist is uitgevoerd. Als de configuratie juist is uitgevoerd, ziet u het bericht 'Tableau Cloud is geverifieerd.'.
3. Wanneer u klaar bent, klikt u op Opslaan.

## Stap 3: Wijs groepen toe aan de Tableau Cloud\-app

Voor het inrichten van gebruikers in Tableau raden we aan om gebruikers in groepen te beheren, zodat u deze eenvoudiger in Tableau kunt beheren.

Wijs in Okta groepen toe aan de Tableau Cloud-app, zodat de gebruikers kunnen worden ingericht voor Tableau Cloud. Concreet hebt u twee afzonderlijke groepen nodig: één groep die is toegewezen aan het tabblad Toewijzing en één groep die is toegewezen aan het tabblad Push-groep. De groep op het tabblad Toewijzingen wordt gebruikt om gebruikers te maken in Tableau Cloud. De groep op het tabblad Push-groep wordt gebruikt om de groep te maken en het groepslidmaatschap in Tableau Cloud te beheren.

**Opmerkingen:**

- Het is voor Okta vereist dat u een groep hebt op het tabblad Toewijzingen en een groep op het tabblad Push-groep om een raceconditie te voorkomen. Zie [App assignments and Group Push](https://help.okta.com/en-us/content/topics/users-groups-profiles/app-assignments-group-push.htm) en [About Group Push](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-group-push.htm) in de Okta-documentatie voor meer informatie.

- Bij de stappen in deze procedure wordt ervan uitgegaan dat u al minimaal twee groepen hebt gemaakt. Zie [Create a group](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-groups-create.htm) in de Okta-documentatie voor meer informatie over het maken van groepen in Okta.

U kunt de onderstaande procedure volgen om een groep toe te voegen en de groep toe te wijzen aan de Tableau Cloud-app.

1. Selecteer in het linkerdeelvenster Toepassing > Toepassing, klik op de Tableau Cloud\-app en klik vervolgens op het tabblad Toewijzingen.
2. Klik op de vervolgkeuzelijst Toewijzen en selecteer Toewijzen aan groepen.
3. Doe het volgende:
    
    1. Selecteer de relevante groep.
    2. Selecteer de siterol die u voor de gebruikers wilt inrichten voor Tableau. De opties zijn:
        
        - Zonder licentie
        - Viewer
        - Explorer
        - Explorer (kan publiceren)
        - Creator
        - Sitebeheerder Explorer
        - Sitebeheerder Creator
4. Wanneer u klaar bent, klikt u op de knop Opslaan en teruggaan.
5. Herhaal stap 1 t/m 4 op het tabblad Groep pushen en klik vervolgens op de knop Gereed.

## Stap 4: Schakel groep inrichten in

Met Okta kunt u bestaande groepen en hun lidmaatschappen pushen naar Tableau Cloud. Nadat een groep is gepusht, kunt u het groepslidmaatschap in Okta beheren om de overeenkomstige groep in Tableau Cloud automatisch bijwerken. Voordat u deze stappen uitvoert, raden wij u aan om de volgende informatie te lezen: [Group Push prerequisites](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-group-push-prerequisites.htm) en [About Group Push](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-group-push.htm) in de Okta-documentatie.

**Belangrijk:** nadat u SCIM hebt ingeschakeld, worden gebruikers en hun kenmerken beheerd via Okta. Wijzigingen die worden aangebracht in Tableau Cloud kunnen direct leiden tot onverwacht gedrag en genegeerde waarden.

De volgende procedure gaat verder waar u in het vorige gedeelte was gebleven. Hierbij wordt ervan uitgegaan dat u bent aangemeld bij de Okta-beheerdersconsole.

1. Selecteer in het linkerdeelvenster **Toepassing** > Toepassing, klik op de Tableau Cloud\-app en klik vervolgens op het tabblad Groepen pushen.
2. Klik op de knop Groepen pushen en selecteer vervolgens een van de volgende opties in het vervolgkeuzemenu:

- Groepen zoeken op naam: selecteer deze optie om groepen op naam te zoeken.
- Groepen zoeken op regel: selecteer deze optie om een zoekregel te maken die alle groepen pusht die aan de regel voldoen.

U kunt het pushen van groepen deactiveren, gepushte groepen loskoppelen of groepslidmaatschappen onmiddellijk pushen door te klikken op Actief of Inactief in de kolom Pushstatus. Als u meerdere groepen wilt verwijderen, deactiveren of activeren, klikt u op In bulk bewerken. Zie [Enable Group Push](https://help.okta.com/en/prod/Content/Topics/users-groups-profiles/usgp-enable-group-push.htm) in de Okta-documentatie voor meer informatie.

5. (Optioneel) Als u meerdere groepen wilt pushen, klikt u op de knop Opslaan en nog een toevoegen en herhaalt u de vorige stap.
6. Wanneer u klaar bent, klikt u op Opslaan.

## SCIM en licentie verlenen bij aanmelding

Vanaf februari 2024 (Tableau 2023.3) kunt u SCIM gebruiken met [Licentie verlenen bij aanmelding](https://help.tableau.com/current/online/nl-nl/grant_role.htm) (GLSI) met Okta.

Voor het gebruik van SCIM met GLSI voor Okta is het volgende vereist:

1. In Okta moeten gebruikers worden toegevoegd aan de groepen op de tabbladen Toewijzing en Groep pushen in de Tableau Cloud-app.
2. In Tableau Cloud moet u de GLSI-optie inschakelen voor de groepen en de minimale siterol selecteren voor de gebruikers die lid zijn van de groepen.
    
    **Opmerking:** het is niet mogelijk om een groep met het GLSI-kenmerk in Okta in te stellen.
3. Gebruikers moeten in Okta als 'Zonder licentie' worden ingericht.

### GLSI inschakelen

Zie [Licentie verlenen bij aanmelding](https://help.tableau.com/current/online/nl-nl/grant_role.htm) voor het instellen en inschakelen van GLSI.

### SCIM-gebruikers uit GLSI verwijderen

U moet eerst SCIM-gebruikers verwijderen uit hun voor GLSI ingeschakelde groepen in Okta voordat u deze in Okta kunt deactiveren. Als u gebruikers deactiveert, krijgen deze gebruikers de rol 'Zonder licentie' in Tableau Cloud. Gebruikers kunnen de rol 'Zonder licentie' echter pas in Tableau Cloud krijgen als ze geen lid meer zijn van GLSI-groepen.

1. Verwijder in Okta eerst de gebruiker uit de voor GLSI ingeschakelde groep die is toegewezen aan het tabblad Groep pushen.
2. Terwijl u nog steeds in Okta bent, kunt u de gebruiker verwijderen uit de voor GLSI ingeschakelde groep die is toegewezen aan het tabblad Toewijzingen, of door de gebruiker in Okta te verwijderen. Nadat u dit hebt gedaan, wordt de gebruiker in Tableau Cloud omgezet naar 'Zonder licentie'. Als u de inrichting van een gebruiker in Okta verwijdert, wordt de gebruiker in Tableau Cloud alleen omgezet naar 'Zonder licentie' en wordt de gebruiker zelf niet verwijderd.
    
    **Opmerkingen:** 
    
    - Zie [Deactivate and delete user accounts](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) in de Okta-documentatie als u een gebruiker in Okta wilt verwijderen.
    - Als u de SCIM-gebruiker in Tableau Cloud wilt verwijderen (zie [SCIM-gebruikers verwijderen](#delete_scim_users) hieronder), moet u de gebruiker handmatig uit Tableau Cloud verwijderen.

Zie het artikel [Error "User role was not updated to: Unlicensed (errorCode=10079)" When Attempting to Deprovision Users via SCIM](https://help.salesforce.com/s/articleView?id=002186630&type=1) als u problemen ondervindt.

#### Over de groep 'Alle gebruikers' van Tableau Cloud

Als u de standaardgroep 'Alle gebruikers' met GLSI hebt ingeschakeld, kunt u de inrichting van de gebruikers in Okta niet verwijderen en kunt u de rol 'Zonder licentie' dus niet verkrijgen voor gebruikers die tot de voor GLSI ingeschakelde groep in Tableau Cloud behoren. Als u SCIM-gebruikers uit de voor GLSI ingeschakelde groep 'Alle gebruikers' wilt verwijderen, moet u de gebruikers handmatig uit Tableau Cloud verwijderen.

**Opmerking:** als er inhoud aan gebruikers is gekoppeld, moet u het eigendom van de inhoud opnieuw toewijzen aan andere gebruikers voordat u de gebruikers kunt verwijderen.

### SCIM-gebruikers verwijderen

Wanneer u SCIM-gebruikers in Okta verwijdert, worden ze alleen omgezet naar de rol 'Zonder licentie' en worden ze niet uit Tableau Cloud verwijderd. Als u gebruikers wilt verwijderen, moet u de gebruikers handmatig in Tableau Cloud verwijderen.

Zie 'Gebruikers van een site verwijderen' in het onderwerp [Gebruikers bekijken, beheren of verwijderen](https://help.tableau.com/current/online/nl-nl/users_view.htm) voor meer informatie over het verwijderen van gebruikers.

## Opmerkingen over SCIM-ondersteuning met Okta

- In de instellingen voor Okta-gebruikerstoewijzingen moeten de waarden voor Gebruikersnaam en Primair e-mailadres identiek zijn.
- U moet voor elke site die u met SCIM wilt beheren een afzonderlijke Tableau Cloud Okta-app toevoegen.
- Als u een site wilt migreren, moet u de SCIM-inrichting voor de nieuwe site opnieuw configureren.
- Bij het inrichten van nieuwe gebruikers worden de voornaam- en achternaamkenmerken in Okta niet gesynchroniseerd met Tableau Cloud. Nieuwe gebruikers moeten deze velden instellen wanneer ze zich voor de eerste keer bij Tableau Cloud aanmelden.
- Wanneer de toewijzing van een gebruiker aan de Tableau Cloud-app in Okta wordt ingetrokken of wanneer de gebruiker volledig wordt gedeactiveerd of verwijderd uit Okta, wordt de gebruiker omgezet naar de siterol 'Zonder licentie' in Tableau Cloud. Als de gebruiker eigenaar is van inhoud, moet u eerst het eigendom van die inhoud opnieuw toewijzen voordat u de gebruiker handmatig uit Tableau Cloud kunt verwijderen.
- U kunt de siterol van een gebruiker (zoals Creator, Explorer of Viewer) in Okta instellen op gebruikers- of groepsniveau. Wij adviseren om de siterol op groepsniveau toe te wijzen. Als aan de gebruiker rechtstreeks een siterol is toegewezen, heeft deze voorrang op alle groepsinstellingen.
- Een gebruiker kan lid zijn van meerdere groepen. Groepen kunnen verschillende siterollen hebben. Als een gebruiker aan groepen met verschillende siterollen wordt toegewezen, krijgt de gebruiker de siterol met de meeste rechten in Tableau Cloud. Als u bijvoorbeeld Viewer en Creator kiest, wijst Tableau de siterol Creator toe.
    
    Hieronder staan de siterollen, in volgorde van de meeste rechten naar de minste rechten:
    
    - Sitebeheerder Creator
    - Sitebeheerder Explorer
    - Creator
    - Explorer (kan publiceren)
    - Explorer
    - Viewer
- U kunt het siterolkenmerk voor een gebruiker in Okta bijwerken. Deze wijziging wordt vervolgens doorgevoerd in Tableau Cloud. Andere kenmerken, zoals gebruikersnaam en primair e-mailadres, kunnen niet worden bijgewerkt. Als u deze kenmerken wilt wijzigen, moet u de gebruiker verwijderen, het kenmerk wijzigen en de gebruiker opnieuw toevoegen.
- Vanaf februari 2024 (Tableau 2023.3) wordt het gebruik van SCIM met [Licentie verlenen bij aanmelding](https://help.tableau.com/current/online/nl-nl/grant_role.htm) (GLSI) ondersteund. Zie [SCIM en licentie verlenen bij aanmelding](#glsi) hierboven voor meer informatie.