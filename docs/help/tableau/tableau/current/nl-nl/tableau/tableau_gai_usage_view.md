---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f26fdef8a4579da81cae9486e45748646afe7c87d7e9c0ab1369a79fc16ecd9
title: Creditverbruik weergeven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c5dc7e21f233fe1103f4b46da2967dc0132c86670c1395ec9200a1100c21f7e
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Creditverbruik weergeven

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Opmerking:** sinds oktober 2025 verbruikt AI in Tableau geen credits voor Einstein-aanvragen meer voor AI-gebruik. Andere services, zoals Data 360-services, kunnen nog wel andere soorten credits verbruiken. Zie [Veelgestelde vragen over Einstein-aanvragen en Flex Creditcard-updates](https://help.salesforce.com/s/articleView?id=005197697&type=1) voor meer informatie.

Als u generatieve AI-functies gebruikt in Tableau, kan dit Data 360-credits verbruiken als u de Einstein-functie voor dataverzameling en -opslag gebruikt (ook wel Audittrail genoemd). Zie [Generatieve AI-audit en feedbackdata](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) in de Help bij Salesforce voor meer informatie over deze functie.

Om uw verbruik bij te houden, zijn er de volgende opties:

**In Salesforce Data 360** :

- Met Digital Wallet kunt u het totale aantal verbruikte Data 360-credits en het aantal resterende aanvragen bekijken.
    
    **Opmerking**: Mogelijk ziet u een saldo voor Einstein-aanvragen in uw Digital Wallet. Vanaf 6 oktober 2025 worden Einstein-aanvragen echter niet meer verwerkt door AI in Tableau-functies.
- Bekijk vooraf gemaakte dashboards om het aantal gebruikers, het aantal aanvragen, het wekelijkse tokengebruik en de feedback van gebruikers per functiegebied te bekijken.

**In Tableau**:

- Maak verbinding met Data 360 en maak visualisaties met behulp van de data uit de tabellen van Digital Wallet. Voor meer informatie over hoe u verbinding kunt maken met de datatabellen van de digitale portemonnee in Tableau, verwijzen wij u naar [Digital Wallet-gegevens aanvragen in Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) in de Help van Salesforce.

## Credit-verbruik bekijken met Digital Wallet

Digital Wallet is een gratis tool voor accountbeheer die in Data 360 wordt aangeboden voor uw Salesforce-organisatie. Digital Wallet biedt bijna in realtime data en hulpmiddelen waarmee u het verbruik van uw aanvragen kunt beheren. Op de startpagina van Digital Wallet ziet u een overzicht van het aantal verbruikte credits en hoeveel er nog over zijn. U kunt ook dieper ingaan op de details om een overzicht te bekijken van het gebruik per type, per dag en per tijd. Zie [Over Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) in de Help van Salesforce voor meer informatie over Digital Wallet.

![De samenvattingspagina van Digital Wallet in Salesforce Data Cloud.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_digital_wallet_summary.png)

### Machtigingen

Om toegang te krijgen tot Digital Wallet in uw Salesforce-organisatie, moet u de machtigingen Verbruik weergeven hebben. Als uw gebruikersprofiel Systeembeheerder is, is deze machtiging standaard ingeschakeld en hebt u toegang tot de Digital Wallet-verbruikskaarten om het verbruik van uw credits te bekijken.

Als systeembeheerder kunt u de machtiging Verbruik weergeven aan een aangepaste machtigingsset toevoegen. Vervolgens kan die machtigingsset worden toegepast op verschillende profielen en individuele gebruikers. Zie [Aangepaste machtigingen](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) in de Help van Salesforce voor meer informatie over aangepaste machtigingen.

U kunt ook machtiging Verbruik weergeven toevoegen aan een Gebruikersprofiel om toegang te geven aan alle gebruikers met dat profieltype. Zie [Machtigingen voor Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) in de Help van Salesforce voor meer informatie over machtigingen voor Digital Wallets.

Om deze machtiging voor een gebruikersprofiel in te schakelen, doet u het volgende:

1. Selecteer in uw Salesforce-organisatie in de rechterbovenhoek het pictogram configureren ![Het Salesforce-configuratiepictogram met tandwiel](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_setup_icon_19x20.png).
2. Selecteer Configureren in het vervolgkeuzemenu.
    
    ![De optie Salesforce-configuratiemenu.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_data_cloud_setup3.png)
3. Typ in het vak Snel zoeken Gebruikers en selecteer **Profielen** in de resultaten.
    
    ![Het Salesforce-menu Gebruikers configureren met de optie Profielen.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Selecteer op de pagina Profielen de optie Profielnaam van het type gebruiker dat de machtiging Verbruik weergeven moet krijgen. Klik op de Profielnaam om de machtigingen voor alle gebruikers met dat profiel te openen en te bewerken.
    
    ![De pagina Gebruikersprofielen in Salesforce](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_setup_profiles.png)
5. Scroll op de pagina Gebruikersprofielen naar beneden naar het gedeelte Systeem en selecteer Systeemmachtigingen.
    
    ![De pagina met instellingen voor gebruikersprofielen in Salesforce.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_setup_sys_permissions.png)
6. Klik op de pagina Systeemmachtigingen op Bewerken.
    
    ![De optie Bewerken van systeemmachtigingen in Salesforce.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Scroll naar beneden naar de machtiging Verbruik weergeven en schakel het selectievakje Ingeschakeld in. Klik vervolgens op Opslaan.
    
    ![Op de pagina met Salesforce-gebruikersprofielen ziet u de ingeschakelde systeemmachtiging 'Verbruik weergeven'.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_set_user_permission_dw.png)

### Digital Wallet weergeven

Via Verbruikskaarten in de App Launcher kunt u naar Digital Wallet in uw Salesforce-organisatie navigeren. Zie [Toegang tot Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) in de Help van Salesforce voor meer informatie over toegang tot de Digital Wallet.

1. Klik in uw Salesforce-organisatie in de rechterbovenhoek op de App Launcher.
2. Typ Verbruikskaarten in het zoekvak en selecteer dit vervolgens in de resultaten.
    
    ![Verbruikskaarten wordt weergegeven in het zoekvak van de Salesforce App Launcher.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_view_dw.png)

## Het verbruik bewaken met vooraf gebouwde dashboards

Gebruik het dashboard Generatieve Einstein AI-audit en -feedback om het verbruik van generatieve AI-functies van Tableau te bewaken. U kunt wekelijks het aantal aanvragen, de betrokkenheid van gebruikers, de feedback van gebruikers en het tokenverbruik bekijken en analyseren.

Om toegang te krijgen tot dit dashboard en dit te gebruiken, moet u eerst het volgende inschakelen: generatieve Einstein AI-dataverzameling en -opslag in uw Salesforce-organisatie. Voor meer informatie over het inschakelen van generatieve Einstein AI-dataverzameling en -opslag in uw Salesforce-organisatie, verwijzen wij u naar [Uw Salesforce-organisatie configureren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-your-salesforce-org) en [Generatieve Einstein AI-dataverzameling en -opslag inschakelen](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) in de Help van Salesforce.

**Opmerking**: als u geen resultaten in uw dashboard ziet, controleer dan de site-instelling van AI in Tableau en zorg ervoor dat u bent aangemeld bij uw Salesforce-organisatie en dat u AI in Tableau hebt ingeschakeld voor Tableau Cloud Webauthoring, Tableau Prep of Tableau Catalog. Zie [AI in Tableau configureren](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-tableau-ai). De resultaten worden binnen 24 uur zichtbaar.

![Het dashboard Generatieve Einstein AI-audit en -feedback.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Ga als volgt te werk om het audit- en feedbackdashboard in Data 360 te bekijken:

1. Klik in uw Salesforce-organisatie op App Launcher en voer in het zoekveld Data Cloud in.
    
    ![Het menu van App Launcher in Salesforce met de lijst met apps.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_data_cloud.png)
2. Selecteer in Data 360 rechtsboven de vervolgkeuzelijst en selecteer Dashboards in de lijst.
    
    ![Het menu Meer in Salesforce Data Cloud.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_data_cloud_more_menu.png)
3. Klik in Dashboards, in het linkerdeelvenster, onder MAPPEN op Alle mappen.
    
    - Typ Einstein in het zoekvak.
    - Klik op Generatieve Einstein AI-audit en -feedback
        
        ![In de map Alle dashboards in de Salesforce-organisatie bevinden zich de mappen met generatieve Einstein AI-dashboards.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_dashboards_all_folders.png)
4. Klik in de map Generatieve Einstein AI-audit en -feedback op Generatieve Einstein AI-audit- en -feedbackdata
    
    ![Link naar het dashboard voor Generatieve Einstein AI-audit en -feedback.](/tableau/current/nl-nl/tableau/nl-nl/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

Het dashboard wordt geopend en toegevoegd aan de lijst Onlangs.