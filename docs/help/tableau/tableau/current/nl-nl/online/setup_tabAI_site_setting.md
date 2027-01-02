---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b705d5f47348107df74e988e3915a0c8729c28f74b14b5fbd10cefb25936f3c
title: AI in Tableau inschakelen voor uw site
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eba9150eb693438491910ad461c6b7e4feea106f0694b1b5245e8b2c76d1863f
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# AI inschakelen in uw Tableau Cloud-site

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

AI in Tableau brengt vertrouwde generatieve AI-mogelijkheden naar het hele Tableau-platform.AI in Tableau kan uw data-analyse verbeteren door stappen voor te stellen om u te helpen uw data in Tableau Prep-flows op te schonen, berekeningen voor Tableau Prep-flows te maken of wanneer u een visualisatie maakt, verhelderende vragen voor te stellen om uw data te verkennen, belangrijke statistieken samen te vatten, rechtstreeks vanuit uw datasets aantrekkelijke visualisaties te maken, en u door u te helpen inzichten in dashboards te verkennen en te verzamelen.

AI in Tableau wordt mogelijk gemaakt door generatieve AI en benut de [Einstein Vertrouwenslaag](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) en beveiligingscontroles.Zie [AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/about_tableau_gai.htm) voor meer informatie over Tableau AI.Zie [Over de generatieve AI-functies van Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) in de Help van Salesforce voor algemene informatie over de generatieve AI-functies van Einstein.

In dit onderwerp worden procedures behandeld voor vier verschillende scenario's en wordt u begeleid door de stappen die in elk van deze scenario's nodig zijn om AI te configureren voor gebruik in Tableau Cloud.Welke stappen u volgt, hangt af van wat u wilt doen:

- **Gratis AI uitproberen**: als u een bestaande Tableau Cloud-klant bent, maar Tableau+ niet hebt, kunt u een proefversie van 60 dagen van bepaalde Tableau Agent-functies starten.Zie [Tableau Agent uitproberen op een bestaande site](#Try-AI-Discover) voor meer informatie.
- **Klanten met een proefversie:** als u AI in Tableau met een proefversie uitprobeert, lees dan de instructies verderop in dit onderwerp: [AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site](#GenAI_trial).
- **Klanten van Tableau Pulse:** Beheerders van Tableau Cloud kunnen inzichtensamenvattingen en betere semantische overeenkomsten inschakelen voor de vraag-en-antwoordfunctie in Tableau Pulse.Zie [AI in Tableau voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-ai-in-tableau-pulse) voor details.
- **Klanten van Tableau Cloud+ en Tableau+:** klanten van Tableau Cloud+ en Tableau+ kunnen Tableau Agent in Pulse configureren, evenals andere generatieve AI- en Tableau Agent-functies.Voor deze functies zijn aanvullende configuratiestappen in Salesforce vereist en deze worden beschreven in [Tableau Cloud-sites configureren voor AI](#GenAI_config_SF_Tab).

**Tableau Agent openen in andere toepassingen**

- **Tableau Desktop** (versie 2025.1 en later): gebruikers die zijn aangemeld bij een Tableau Cloud-site met Tableau Cloud+ of Tableau+ met AI ingeschakeld, hebben toegang tot Tableau Agent en kunnen instellingen voor Tableau Agent in Dashboards configureren (versie 2026.2.4 en later).Zie [Weergaven maken en data verkennen met Tableau Agent](https://help.tableau.com/current/pro/desktop/nl-nl/desktop_einstein.htm) in de Help van Tableau Desktop en webauthoring voor meer informatie.
- **Tableau Prep** (versie 2025.2 en later): gebruikers die met Tableau Cloud+ of Tableau+ zijn aangemeld bij een Tableau Cloud-site en die AI hebben ingeschakeld, kunnen toegang krijgen tot Tableau Agent in Tableau Prep Builder en in Tableau Cloud voor Tableau Prep-webauthoring om hun data op te schonen en te transformeren.Zie [Tableau Prep-flows ontwikkelen met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm) in de Help bij Tableau Prep voor meer informatie over deze functie.
- **Tableau Server** (versie 2025.3 en later): gebruik Tableau Agent wanneer u verbinding maakt met Tableau Server terwijl AI is ingeschakeld.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie over hoe u Tableau Agent kunt gebruiken met Tableau Server.

## Vereisten voor het inschakelen van AI in Tableau Cloud

**Opmerking:** AI in Tableau is niet beschikbaar voor gebruikers van de Government Cloud.

Tableau Cloud-klanten hebben enkele opties om generatieve AI op hun sites te configureren.De benodigde stappen zijn afhankelijk van de functies waartoe u toegang hebt en die u wilt gebruiken.

- Tableau Pulse-functies zoals inzichtsamenvattingen en betere semantische overeenkomsten voor de vraag-en-antwoordfunctie moeten worden ingeschakeld in de site-instellingen van Tableau Cloud, maar vereisen niet dat u zich aanmeldt bij een Salesforce-organisatie.
- Tableau Agent in Pulse moet zijn ingeschakeld in de site-instellingen van Tableau Cloud en er is ook een verbinding met een Salesforce-organisatie vereist.Zie [Tableau Cloud-sites configureren voor AI](#GenAI_config_SF_Tab) en [AI in Tableau voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-ai) voor meer informatie.
- Als u generatieve AI wilt gebruiken met andere functies zoals Tableau Cloud-webauthoring, Tableau Prep en Tableau Catalog, moet u beschikken over Tableau Cloud+ of Tableau+ en is configuratie vereist in zowel Tableau als Salesforce.Zie [Tableau Cloud-sites configureren voor AI](#GenAI_config_SF_Tab) voor instructies.Om AI in Tableau voor deze functies in te schakelen, hebt u het volgende nodig:
    
    - Een Tableau Cloud-site met Tableau Cloud+ of Tableau+.Zie [Over Tableau Cloud+ Edition](https://help.tableau.com/current/online/nl-nl/to_tab_cloud_plus_features.htm) of [Over Tableau+](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm) voor meer informatie.
    - Een Salesforce-organisatie die generatieve Einstein AI heeft ingesteld.Wanneer u Tableau Cloud+ of Tableau+ koopt, wordt er een Salesforce-organisatie voor u ingericht als u die nog niet hebt, maar u moet deze zelf configureren voor generatieve Einstein AI.De onderstaande instructies leiden u door dit proces.
    - Een instantie van Data Cloud.Wanneer u Tableau Cloud+ of Tableau+ koopt, ontvangt u een instantie van Data Cloud als u die nog niet hebt.
    - De juiste machtigingen en referenties voor Tableau en Salesforce.Deze worden hieronder uitgelegd.
    
    Ga voor volledige instructies naar [Tableau Cloud-sites configureren voor AI](#GenAI_config_SF_Tab) hieronder.

### Machtigingen en referenties voor het verbinden van Tableau en Salesforce

Om uw Salesforce-organisatie te verbinden met uw Tableau-site, hebt u gebruikersreferenties met de volgende rollen en machtigingen nodig:

- **Tableau**: de rol _Tableau Cloud Site-beheerder (Explorer of Creator)_.Zie [Siterollen van gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm) voor meer informatie over het instellen van deze siterol en bijbehorende machtigingen.
- **Salesforce**: de profielmachtiging _Toepassing aanpassen_.Voor meer informatie over deze machtiging , verwijzen wij u naar [Gebruikersmogelijkheden met de profielmachtiging 'Toepassing aanpassen'](https://help.salesforce.com/s/articleView?id=000386451&type=1) in de Help van Salesforce.
    
    Als u de foutmelding 'API\_CURRENTLY\_DISABLED: API is uitgeschakeld voor deze gebruiker' krijgt wanneer u verbinding probeert te maken met uw Salesforce-organisatie, controleer dan het gebruikersprofiel onder Systeem - > Systeemmachtigingen en zorg ervoor dat het selectievakje API ingeschakeld is ingeschakeld.

**Opmerking**: wanneer de Salesforce-organisatie wordt ingericht voor klanten van Tableau Cloud+ of Tableau+, moet aan de beheerder die wordt gemaakt al de machtiging Toepassing aanpassen zijn toegewezen.Voor meer informatie over deze machtiging verwijzen wij u naar zie [Aangepaste machtigingen](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5) en [Machtigingen verlenen voor aangepaste instellingen](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) in de Help van Salesforce.

## Tableau Cloud-sites configureren voor AI

Om optimaal te profiteren van generatieve AI in Tableau, moet u configuratiewijzigingen doorvoeren in zowel Salesforce als uw Tableau Cloud-site.Dit is een proces dat uit meerdere stappen bestaat. In de volgende procedures wordt beschreven hoe u dit doet.Deze opties zijn beschikbaar voor klanten met Tableau+.

Kort gezegd bestaat de configuratie uit twee hoofdonderdelen: het instellen van generatieve Einstein AI in Salesforce en vervolgens het instellen ervan op uw Tableau Cloud-site.

**Opmerking**: als u een bestaand exemplaar van Salesforce met Tableau+ hebt, moet u contact opnemen met uw Salesforce-beheerder om te zorgen dat de Salesforce-organisatie correct is geconfigureerd.Nadat de Salesforce-beheerder de configuratie van de Salesforce-organisatie heeft voltooid, kan hij of zij een set inloggegevens voor een Salesforce-gebruiker met de vereiste machtigingen aan de Tableau-beheerder verstrekken.De Tableau-beheerder kan deze referenties vervolgens gebruiken om de verbinding voor AI in Tableau en die Salesforce-organisatie in te schakelen.

Hieronder vindt u een overzicht van deze stappen, gevolgd door uitvoerige instructies:

- Generatieve Einstein AI instellen in Salesforce:
    
    [Stap 1: uw Salesforce-organisatie activeren](#GenAI_activate_SForg).
    
    [Stap 2: een Data Cloud-architect-gebruiker instellen](#setup_dc_permissions).
    
    [Stap 3: Data Cloud inschakelen](#GenAI_enable_DC).
    
    [Stap 4: uw Salesforce-organisatie configureren](#configure_SF_org).

- [AI in Tableau configureren](#GenAI_config_Tab)

### Generatieve Einstein AI instellen in Salesforce

Voer de volgende stappen uit om generatieve Einstein AI in te stellen voor uw Salesforce-organisatie.

#### Stap 1: uw Salesforce-organisatie activeren

Nadat uw aankoop is voltooid, stuurt Salesforce u een e-mailuitnodiging om uw nieuwe Salesforce-organisatie te activeren als u er nog geen hebt.Bij de activering wordt uw Salesforce-organisatie ingericht en wordt het maken van uw Salesforce-organisatiegebruiker afgerond.

**Opmerking**: als u een bestaande Salesforce-organisatie hebt opgegeven, kunt u samen met uw Salesforce-beheerder Data Cloud en generatieve Einstein AI inschakelen.Als uw organisatie is geconfigureerd als een begeleidende verbinding van Data Cloud One, moet u de stappen voor het instellen van generatieve AI uitvoeren in de thuisorganisatie waarmee deze is verbonden.Zie de [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5)\-inhoud in de Help van Salesforce voor meer informatie.

#### Stap 2: een Data Cloud-architect-gebruiker instellen

Om Data Cloud in te schakelen, moet de machtiging Data Cloud-architect zijn ingesteld.Als u Data Cloud configureren niet in het configuratiemenu ziet staan, volg dan de stappen in het gedeelte hieronder.Ga anders door naar het volgende gedeelte om Data Cloud in te schakelen.

Zie [Data 360-standaardmachtigingssets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) in de Salesforce Help-functie voor meer informatie over Data Cloud-sets met machtigingen.

![Het Salesforce-configuratiemenu.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_data_cloud_setup2.png)

##### De machtigingsset voor de Data Cloud-architect toevoegen aan een gebruiker

1. Selecteer in de rechterbovenhoek het pictogram Configureren![Het Salesforce-configuratiepictogram met tandwiel](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_icon_19x20.png).
2. Selecteer Configureren in het vervolgkeuzemenu.
    
    ![De optie Salesforce-configuratiemenu.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_data_cloud_setup3.png)
3. Typ in het vak Snel zoeken het woord Gebruikers en selecteer **Gebruikers** in de resultaten.
    
    ![Het menu om gebruikers mee te configureren](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_users.png)
4. Selecteer op de pagina Gebruikers de gebruiker die Data Cloud-machtigingen moet hebben.Klik op de Gebruikersnaam, Alias of Gebruikersnaam om het gebruikersprofiel te openen en te bewerken.
    
    ![Pagina met de lijst met beheerder-gebruikers in Salesforce.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_user_list.png)
5. Om de machtigingssets te bekijken die aan de gebruiker zijn toegewezen, beweegt u de muisaanwijzer op de pagina Gebruikersprofiel over Toewijzingen van machtigingssets. Selecteer vervolgens Toewijzingen bewerken.Als de gebruiker al is toegewezen aan de machtigingsset Data Cloud-architect of Data Cloud-marketingbeheerder, wordt deze in de eerste 5 machtigingssets weergegeven.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_user_permissions.png)
6. Op de pagina Machtigingssets selecteert u de machtiging Data Cloud-architect bij Beschikbare machtigingssets. Selecteer vervolgens de pijl Toevoegen om de machtigingsset toe te voegen aan de Ingeschakelde machtigingssets.Selecteer vervolgens Opslaan.
    
    ![De pagina Machtigingssets in Salesforce.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_add_permissions.png)

U zou nu Data Cloud-configuratie in het menu Configuratie moeten zien.

![Salesforce-configuratiemenu met de optie Data Cloud-configuratie gemarkeerd](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_data_cloud_setup.png)

#### Stap 3: Data Cloud inschakelen

Schakel Data Cloud in uw ingerichte Salesforce-organisatie in.Aan gebruikers moet de machtigingsset Data Cloud-architect zijn toegewezen om Data Cloud in te kunnen schakelen.Zie [Data 360 configureren en inschakelen](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) in de Help van Salesforce voor meer informatie over het instellen van Data Cloud in Salesforce.

1. Meld u aan bij uw Salesforce-organisatie in Salesforce.
2. Selecteer in de rechterbovenhoek het pictogram Configureren![Het Salesforce-configuratiepictogram met tandwiel](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_icon.png).
3. Selecteer Data Cloud configureren in het vervolgkeuzemenu.Als u deze optie niet ziet, zijn voor uw gebruikers mogelijk geen Data Cloud-machtigingen ingesteld.Als dit het geval is, volg dan de stappen in [Stap 2: een Data Cloud-architect-gebruiker instellen](#setup_dc_permissions).
    
    ![Salesforce-configuratiemenu met de optie Data Cloud-configuratie gemarkeerd](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_data_cloud_setup.png)
4. Selecteer Aan de slag op de pagina Data Cloud-configuratie in de linkerbenedenhoek om te beginnen met het inrichten van de Data Cloud van uw organisatie.Dit kan enkele minuten duren.
    
    ![De pagina Data Cloud-configuratie in de Salesforce-organisatie](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_datacloud.png)

Het proces verloopt automatisch.Zodra dit is voltooid, ziet uw pagina er ongeveer zo uit als de pagina hieronder.

![Het scherm Welkom bij Data Cloud nadat de eerste configuratie is voltooid.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_datacloud2.png)

#### Stap 4: uw Salesforce-organisatie configureren

Stel uw Salesforce-organisatie zodanig in dat generatieve Einstein AI is ingeschakeld.De Data Cloud-configuratie moet zijn voltooid voordat u de Einstein Vertrouwenslaag kunt inschakelen, datamaskering kunt instellen en generatieve Einstein AI-dataverzameling en -opslag kunt inschakelen.

U moet het volgende doen:

- Schakel Generatieve Einstein AI in om Einstein en Data Cloud te synchroniseren en generatieve AI-functies te gebruiken.
- Stel Einstein-vertrouwen in en stel datamaskering in voor persoonlijk identificeerbare informatie (PII).
- (optioneel) Schakel Einstein dataverzameling en -opslag in om uw generatieve Einstein AI-audit- en feedbackdata op te slaan in Data Cloud.

Zie [Generatieve Einstein AI instellen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) (in het Engels) in de Help bij Salesforce voor meer informatie.

##### Einstein inschakelen

1. Als u zich al op de configuratiepagina's van uw Salesforce-organisatie bevindt, selecteer dan het pictogram Configureren![Het Salesforce-configuratiepictogram met tandwiel](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_icon.png) in de rechterbovenhoek van de pagina.Selecteer vervolgens Configureren in het vervolgkeuzemenu.
2. Typ in het vak Snel zoeken van de configuratiefunctie Einstein configureren en selecteer dan Einstein configureren in de resultaten.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_einstein.png)
3. Schakel Einstein inschakelen in.

![Het configuratie-dialoogvenster van Einstein met opties om generatieve Einstein AI, vertrouwen en auditing in te schakelen](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_einstein_setup.png)

##### De Einstein Vertrouwenslaag inschakelen

De Einstein Vertrouwenslaag identificeert en maskeert gevoelige informatie in de prompts voordat deze naar het grote taalmodel (LLM) wordt verzonden.De Einstein Vertrouwenslaag maakt gebruik van datamaskering om te voorkomen dat gevoelige data, zoals persoonlijk identificeerbare informatie (PII), worden blootgesteld aan externe LLM's.Voltooi deze stap om vertrouwen op te bouwen in uw generatieve AI en personaliseer dataprivacyinstellingen die zijn geïntegreerd in de eindgebruikerservaring.

**Opmerking**: de Data Cloud-configuratie moet zijn voltooid voordat u de Einstein Vertrouwenslaag kunt inschakelen en datamaskering kunt configureren.

1. Op de Einstein-configuratiepagina selecteer u in de sectie Instellingen voor Einstein Vertrouwenslaag configureren de optie Ga naar Einstein Vertrouwenslaag.
2. Schakel op de pagina Einstein Vertrouwenslaag de optie Large Language Model-datamaskering en stel de PII-maskeropties voor uw organisatie in.
    
    ![Pagina met instellingen voor Einstein Vertrouwenslaag en PII-maskering.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_trust_pii_2.png "Instellingen voor Einstein Vertrouwenslaag en PII-maskering.")

##### Generatieve Einstein AI-dataverzameling en -opslag inschakelen

Houd het gebruik van generatieve AI in uw Salesforce-organisatie bij en zorg ervoor dat het AI-gebruik voldoet aan uw beveiligings-, privacy-, regelgevings- en AI-governancebeleid.Voor deze functie zijn mogelijk Data Cloud-credits vereist.Zie [Gebruik van AI in Tableau](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage.htm) voor meer informatie.

**Opmerking**: de Data Cloud-configuratie moet zijn voltooid voordat u generatieve Einstein AI-dataverzameling en -opslag kunt inschakelen.

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ Einstein-audit en selecteer vervolgens Einstein-audit, -analyses en -monitoring configureren in de resultaten.
    
    ![Het vak Snel zoeken van de configuratie van de Salesforce-organisatie voor het geven van Einstein-feedback.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_feedback.png)
2. Op de pagina Einstein-audit, -analyses en -monitoring configureren schakelt u vervolgens de optie Audit en feedback in.Het kan enkele uren duren voordat de auditdata van Generatieve Einstein AI beschikbaar zijn in Data Cloud.
    
    ![Pagina Einstein-feedback in de Salesforce-organisatie.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_sf_setup_feedback2.png)

### AI in Tableau configureren

Schakel generatieve AI-functionaliteit in voor specifieke functies in Tableau Cloud door de onderstaande procedures te volgen.Sommige functies kunt u inschakelen voor een enkele groep gebruikers of voor alle gebruikers op uw site.Zie [AI in Tableau inschakelen voor gebruikers in een groep](#AI_user_groups) voor meer informatie.

**Opmerking:** Deze functie maakt gebruik van generatieve AI, die is gebouwd op de Einstein Trust Layer. Uw gegevens blijven veilig en beschermd dankzij gegevens- en privacycontroles die naadloos zijn geïntegreerd in de gebruikerservaring. Zie [Einstein Trust Layer](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) voor meer informatie.

1. Meld u aan bij Tableau Cloud als sitebeheerder.
2. Selecteer Instellingen op de site waarop u generatieve AI-functies wilt inschakelen.
3. (Optioneel) In de sectieAI-instelling per functie selecteert u eerst het menu Acties![Menu Acties.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_actions_menu_24x13.png)en vervolgens Inschakelen naast Tableau Pulse: vat inzichten in belangrijke statistieken samen en Tableau Pulse: krijg betere semantische overeenkomsten op basis van inzichten in elke taal wanneer u vragen stelt.Voor deze mogelijkheden is geen Salesforce-organisatie vereist.
4. Meld u aan bij uw Salesforce-organisatie.
    
    - Selecteer Verbinding maken met Salesforce.
    - Voer op de pagina Inloggen|Salesforce de Salesforce-gebruikersreferenties voor de Salesforce-organisatie in.
        
        - De Salesforce-gebruikers-ID moet beschikken over de machtiging Toepassingsprofiel aanpassen.Voor meer informatie verwijzen wij u naar [Gebruikersmogelijkheden met de profielmachtiging 'Toepassing aanpassen'](https://help.salesforce.com/s/articleView?id=000386451&type=1) in de Help van Salesforce.
        - Generatieve AI van Einstein moet zijn ingeschakeld in uw Salesforce-organisatie.
        
        ![Salesforce-inlogpagina met velden voor gebruikersnaam en wachtwoord en een blauwe knop Inloggen.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_login_sf.png)
    - Selecteer op de pagina Toegang toestaan de optie Toestaan.
    - Nadat u verbinding hebt gemaakt met uw Salesforce-organisatie, kunt u uw verbinding indien nodig bewerken, testen of verwijderen.
        
        ![De site-instelling AI in Tableau waarop de sectie Verbinden te zien is.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Selecteer het menu Acties ![Menu Acties](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_actions_menu.png) en vervolgens Inschakelen voor elke 'AI in Tableau'-functie die u wilt inschakelen.Selecteer uit de volgende functies:
    
    - Tableau Agent in Pulse: ontdek diepere inzichten met spraakgestuurde analyse: stel gebruikers in staat om groepen statistieken te verkennen met gebruik van Tableau Agent in Pulse.Tableau Agent in Pulse gebruikt statistische algoritmen om gegroepeerde statistieken te onderzoeken en inzichten te verkrijgen die relevant, interessant en de moeite van het onderzoeken waard zijn.Zie [Tableau Agent in Pulse inschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau) voor meer informatie over deze functie.
        
        **Opmerking:** de naam 'Verbeterde vraag-en-antwoordfunctie (Verkennen)' is gewijzigd in Tableau Agent in Pulse.De functionaliteit blijft hetzelfde.Alleen de naam is veranderd.
    - Tableau Agent in Authoring: maakt visualisaties of voert taken voor u uit met behulp van een conversationele gebruikersinterface: hiermee kunnen gebruikers visualisaties maken en berekeningen maken en begrijpen met behulp van Tableau Agent in Tableau Cloud-webauthoring en in Tableau Desktop (versies 2025.1 en later).Zie [Uw data verkennen met Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein.htm) voor meer informatie over Tableau Agent.
    - Tableau Agent in Dashboards: biedt dashboardsamenvattingen en inzichten en stelt gebruikers in staat om in natuurlijke taal vragen te stellen over hun data: hiermee kunnen dashboardgebruikers snel een overzicht van of inzichten in hun dashboards krijgen en de onderliggende databron raadplegen om vragen over hun data te stellen.Dashboardauteurs kunnen de toegang tot deze mogelijkheden beheren en configureren welke werkbladen en inzichten worden opgenomen.Zie [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm) voor meer informatie.
        
        **Opmerking**: Tableau Agent in Dashboards vereist dat gebruikers over de machtigingsmogelijkheden AI-toegang en Volledige dataquery beschikken voor alle werkmappen waarmee ze Tableau Agent willen gebruiken.De machtiging Volledige dataquery geeft de agent toegang tot de onderliggende data die de agent nodig heeft om te functioneren.Als beheerder kunt u ook een optie configureren waarmee gebruikers rechtstreeks in Tableau Agent toegangsmachtigingen kunnen aanvragen.Zie [Gebruikers machtigingen laten aanvragen voor toegang tot Tableau Agent in Dashboards](#request_permissions) en [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#DashboardAgent) voor meer informatie.
    - Tableau Agent in Tableau Prep: biedt suggesties voor stappen om uw data op te schonen en te transformeren: hiermee kunnen gebruikers hun data opschonen, berekende velden maken en flows opstellen met behulp van Tableau Agent.Deze functie is beschikbaar in Tableau Prep-webauthoring in Tableau Cloud en in Tableau Prep Builder (versie 2025.2 en later).Zie [Tableau Prep-flows ontwikkelen met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm) voor meer informatie over Tableau Agent in Tableau Prep.
    - Tableau Agent in Tableau Catalog: ontwerpt beschrijvingen van assets: stelt gebruikers in staat om automatisch beschrijvingen te genereren voor databronnen, werkmappen en tabellen.Zie [Webinhoud beheren](https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm) voor meer informatie over generatieve AI in Tableau Catalog.
    - Tableau Knowledge: beheer en optimalisatie van bedrijfskennis om de nauwkeurigheid van AI Agent te verbeteren: gebruik Tableau Knowledge om gekoppelde kennisdiagrammen te maken die vertrouwde Tableau Cloud-inhoud (werkmappen, databronnen, werkbladen) combineren met organisatiecontext en bedrijfsvoorkeuren.Zie Over Tableau Knowledge voor meer informatie.
        
        ![Het gedeelte AI in Tableau onder Site-instellingen met de lijst met beschikbare AI-functies.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_agent_264.1.png)

#### AI in Tableau inschakelen voor gebruikers in een groep

U kunt AI in Tableau-functies inschakelen voor een individuele gebruikersgroep of voor alle gebruikers op uw site.Momenteel is deze optie beschikbaar voor Tableau Agent in Pulse (bepaalde functies), Tableau Agent in Authoring en functies voor Tableau Agent in Tableau Prep.Zie [Een groep maken en gebruikers aan de groep toevoegen](https://help.tableau.com/current/online/nl-nl/to_add_users_groups.htm) voor meer informatie over het maken van een gebruikersgroep voor deze AI in Tableau-functies.

1. Selecteer het menu Acties![Menu Acties.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_actions_menu_24x13.png) onder AI in Tableau voor de functie waarvoor u groepstoegang wilt instellen.
2. Als de functie niet is ingeschakeld, selecteert u Inschakelen.
3. Selecteer nogmaals het menu Acties![Menu Acties.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_actions_menu_24x13.png) en selecteer daarna Gebruikersgroep selecteren.
    
    ![Selecteer het menu Acties van gebruikersgroep.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_actions_group_menu.png)
4. In het dialoogvenster Gebruikersgroep selecteren kiest u een enkele gebruikersgroep. Klik vervolgens op Toepassen.Alleen de gebruikers in deze gebruikersgroep hebben toegang tot Tableau Agent voor het geselecteerde functiegebied.Als andere gebruikers op het Tableau Agent-pictogram klikken, krijgen ze een machtigingsfout te zien.
    
    ![Het dialoogvenster Gebruikersgroep selecteren.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_select_user_groups.png)
5. Klik op Opslaan bovenaan op de pagina om uw site-instellingen op te slaan.

#### Gebruikers machtigingen laten aanvragen voor toegang tot Tableau Agent in Dashboards

Als gebruikers Tableau Agent in Dashboards willen gebruiken, moeten ze beschikken over zowel de machtiging AI-toegang als Volledige dataquery voor de werkmap.U kunt gebruikers die Tableau Agent zonder deze machtigingen openen, toestaan om de machtigingen rechtstreeks vanuit de dashboardweergave aan te vragen.Indien ingeschakeld, zien gebruikers de optie Toegang aanvragen wanneer ze Tableau Agent in een dashboard openen.Er wordt een e-mail met een toegangsverzoek verzonden naar de eigenaar van de inhoud of het project, die de aanvrager vervolgens de benodigde machtigingen kan verlenen.

1. Meld u als sitebeheerder aan bij uw Tableau Cloud-site.
2. Klik in het navigatiedeelvenster op Instellingen.
3. Scrol op het tabblad Algemeen naar de sectie Toegang tot AI-functies aanvragen.
4. Schakel het selectievakje Gebruikers toestaan om machtigingen voor AI-toegang en Volledige dataquery aan te vragen in.
    
    ![Dialoogvenster Site-instelling om de optie Toegang tot AI-functies aanvragen in te schakelen.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_dashboard_site_settings_request_access.png)
5. Klik boven- of onderaan de pagina Instellingen op Opslaan.

## AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site

U kunt AI in Tableau testen op een nieuwe Tableau-site door u aan te melden voor een gratis proefversie van Tableau Cloud.Om aan de slag te gaan met de proefversie, [vult u dit formulier in](https://www.tableau.com/nl-nl/products/trial) of neemt u contact op met uw accountmanager.Nadat u zich hebt aangemeld, krijgt u toegang tot uw nieuwe Tableau Cloud-site.

Het grootste deel van de configuratie wordt automatisch uitgevoerd voor gebruikers van de proefversie.Hoewel verzoeken gratis zijn tijdens de proefperiode, kunnen er beperkingen gelden voor het aantal verzoeken dat u per uur kunt indienen.

De Tableau Cloud-proefversie voor een nieuwe site bevat de volgende AI in Tableau-functies.

- Tableau Agent in Pulse.Tableau Pulse-samenvattingen van inzichten en Tableau Pulse semantische overeenkomsten wanneer bij het stellen van vragen geen Tableau+ vereist is, dus u hebt geen proefsite nodig om deze functies in te schakelen.
- Tableau Agent-functies in webauthoring, Tableau Desktop (versie 2025.1 en hoger) en Tableau Prep Builder (versie 2025.2 en hoger).
- Tableau Agent in Dashboards.

De volgende functies en opties zijn niet beschikbaar wanneer u de proefversie gebruikt:

- Tableau Agent in Tableau in Catalog
- Tableau Knowledge
- Aangepaste datamaskering
- Audittrail in Data Cloud

> [!TIP]
> 
> u kunt geen proefversie van alle AI in Tableau-functies toevoegen aan een bestaande Tableau-site.U kunt Tableau Agent in Pulse echter wel uitproberen op een bestaande site.Zie [Tableau Agent uitproberen op een bestaande site](#Try-AI-Discover) voor meer informatie.

Om AI in Tableau te gaan gebruiken, voert u de volgende stappen uit:

1. Meld u als sitebeheerder aan bij uw proefversie van de Tableau Cloud-site.
2. Selecteer Instellingen.
3. In de AI in Tableau\-sectie AI-instellingen per functie selecteert u eerst het menu Acties![Menu Acties](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_actions_menu.png) en vervolgens Inschakelen.
    
    **Opmerking**: Sommige functies kunt u inschakelen voor een enkele groep gebruikers of voor alle gebruikers op uw site.Zie [AI in Tableau inschakelen voor gebruikers in een groep](#AI_user_groups) voor meer informatie.
    
    ![De pagina met site-instellingen voor AI in Tableau waar u AI-functies voor uw proefsite kunt inschakelen.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_admin_trials_264.1.png)
4. Selecteer uit de volgende functies:
    
    - Tableau Pulse-overzichten met inzichten: vat belangrijke inzichten samen voor de statistieken die gebruikers volgen. Hiermee kunnen gebruikers hun gepersonaliseerde overzichten met inzichten bekijken en snel een overzicht krijgen van belangrijke wijzigingen in hun statistieken.Zie [Tableau AI in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-ai-in-tableau-pulse) voor meer informatie over generatieve AI in Tableau Pulse.
    - Semantische overeenkomsten in Tableau Pulse: krijg betere overeenkomsten op basis van inzichten in elke taal voor Vragen aan Q&A: zo krijgen gebruikers in elke taal de beste semantische resultaten wanneer ze één statistiek verkennen met de functie Vragen aan Q&A.Zie [Betere semantische overeenkomsten inschakelen voor Vragen aan Q&A in Tableau](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#zet-betere-semantische-matches-in-voor-ask-qa-in-tableau) voor meer informatie over deze functie.
    - Tableau Agent in Pulse: ontdek diepere inzichten met spraakgestuurde analyse: stel gebruikers in staat om groepen statistieken te verkennen met behulp van Tableau Agent in Pulse en om inzichten te verkrijgen die relevant, interessant en de moeite waard zijn om te onderzoeken.Zie [Tableau Agent in Pulse inschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau) voor meer informatie over deze functie.
    - Tableau Agent in Authoring: maakt visualisaties of voert taken voor u uit via een conversationele gebruikersinterface: hiermee kunnen gebruikers visualisaties en berekeningen maken en begrijpen met de hulp van Tableau Agent.Voor meer informatie over Tableau Agent in Tableau Cloud Webauthoring verwijzen wij u naar [Uw data verkennen met Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein.htm).
    - Tableau Agent in Dashboards: biedt dashboardsamenvattingen en inzichten en stelt gebruikers in staat om in natuurlijke taal vragen te stellen over hun data: hiermee kunnen dashboardgebruikers snel een overzicht van of inzichten in hun dashboards krijgen en de onderliggende databron raadplegen om vragen over hun data te stellen.Dashboardauteurs kunnen de toegang tot deze mogelijkheden beheren en configureren welke werkbladen en inzichten worden opgenomen.Zie [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm) voor meer informatie.U moet u aanmelden voordat u deze functie kunt inschakelen.
        
        **Opmerking**: Tableau Agent in Dashboards vereist dat gebruikers over de machtigingsmogelijkheden AI-toegang en Volledige dataquery beschikken voor alle werkmappen waarmee ze Tableau Agent willen gebruiken.De machtiging Volledige dataquery geeft de agent toegang tot de onderliggende data die de agent nodig heeft om te functioneren.Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#DashboardAgent) voor meer informatie.
    - Tableau Agent in Tableau Prep: suggesties voor stappen om uw data op te schonen en te transformeren: hiermee kunnen gebruikers Tableau Agent gebruiken om hun data op te schonen, berekende velden te maken en flows op te bouwen.Deze functie is beschikbaar in Tableau Prep-webauthoring in Tableau Cloud en in Tableau Prep Builder (versie 2025.2 en later).Zie [Tableau Prep-flows ontwikkelen met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm) voor meer informatie over Tableau Agent in Tableau Prep.
5. Navigeer naar een Tableau-werkmap of -dashboard of naar een Tableau Prep-flow en selecteer het pictogram Tableau Agent ![Het pictogram Tableau Agent.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_desktop_agent_icon.png) om het Tableau Agent-deelvenster te openen en een aanvraag te typen.In Tableau Prep Builder moeten gebruikers zijn aangemeld bij de Cloud-site en moet AI in Tableau zijn ingeschakeld om het pictogram te zien.

**Belangrijk**: als u AI in Tableau op uw productiesite wilt gebruiken nadat uw proefversie is verlopen, moet u Tableau Cloud+ of Tableau+ aanschaffen, verbinding maken met een Salesforce-organisatie waarin generatieve Einstein AI is ingesteld en de configuratiestappen voltooien die hierboven in dit onderwerp worden beschreven.

## Tableau Agent uitproberen op een bestaande site

Met de site-instelling AI uitproberen kunt u Tableau Agent in Pulse uitproberen op een bestaande Tableau-site.Deze gratis proefversie is 60 dagen geldig en is beperkt tot alleen Tableau Agent in Pulse.Zie [Tableau Agent in Pulse uitproberen](https://help.tableau.com/current/online/nl-nl/tableau_gai_trial.htm) voor meer informatie.Tableau Agent in Pulse heette voorheen de Verbeterde vraag-en-antwoordfunctie (Verkennen).

> [!TIP]
> 
> met AI uitproberen voor bestaande Tableau-sites krijgt u geen toegang tot Tableau Agent voor webauthoring of dashboards.Als u andere AI-opties in Tableau-functies wilt uitproberen, moet u zich aanmelden voor een Tableau Cloud-proefversie voor een nieuwe site.Zie [AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site](#GenAI_trial) voor meer informatie.

Als u Tableau+ niet hebt, maar wel een bestaande Tableau Cloud-site hebt, kunt u Tableau Agent uitproberen met behulp van de site-instelling AI uitproberen.

U kunt de volgende AI in Tableau-functies uitproberen:

- Tableau Agent in Pulse
- Tableau Agent in Tableau Prep (versie 2026.3.1 en later)

Deze gratis proefversie is 60 dagen geldig en is beperkt tot alleen deze Tableau Agent-functies.Tableau Agent in Pulse heette voorheen de Verbeterde vraag-en-antwoordfunctie (Verkennen).Zie [Tableau Agent in Pulse uitproberen](https://help.tableau.com/current/online/nl-nl/tableau_gai_trial.htm) voor meer informatie.Zie [Tableau Agent gratis uitproberen in Prep](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm#try-tableau-agent-in-prep-for-free) voor meer informatie over Tableau Agent in Tableau Prep.

### Uw proefversie starten

**Opmerking**: voordat u de proefversie voor Tableau Pulse start, moet u ervoor zorgen dat deze al op uw site is ingesteld.Zie [Uw site instellen voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm) voor informatie over het inschakelen van Tableau Pulse.

U kunt de proefversie niet pauzeren nadat u deze hebt gestart.Als u de proefversie start, worden Tableau Agent in Pulse en Tableau Agent in Tableau Prep voor uw site automatisch ingeschakeld.U kunt afzonderlijke functies uitschakelen zodra u de proefversie start.Maar de proefversie blijft de volledige 60 dagen actief.

1. Selecteer Instellingen in het navigatiedeelvenster van Tableau Cloud.
2. Selecteer onder AI in Tableau > AI uitproberen de optie Gratis proefversie starten.
3. Selecteer Opslaan bovenaan de instellingenpagina.
    
    ![Site-instelling AI in Tableau om AI gratis uit te proberen.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Er is geen verdere configuratie nodig voor de proefversie.AI in Tableau wordt aangestuurd door Einstein generatieve AI in Salesforce, maar u hoeft uw Tableau-site tijdens de proefperiode niet te verbinden met Salesforce.De proefversie maakt automatisch verbinding met een gedeelde Salesforce-organisatie.

### De proefversie beperken tot specifieke gebruikers

Standaard is Tableau Agent in Tableau Pulse en Tableau Prep beschikbaar voor alle gebruikers op uw site.Als u wilt dat slechts een deel van uw gebruikers Tableau Agent in Tableau Prep kan testen, kunt u de toegang beperken tot specifieke gebruikersgroepen.

1. Selecteer Instellingen in het navigatiedeelvenster van Tableau Cloud.
2. Selecteer onder AI in Tableau > AI-instellingen per functie het menu Acties (...) voor uw functie.
3. Selecteer Gebruikerstoegang.
4. Selecteer de gebruikersgroepen waarvoor u de toegang wilt beperken en selecteer vervolgens Toepassen.
    
    ![Het dialoogvenster Gebruikersgroep selecteren.](/tableau/current/nl-nl/online/nl-nl/Img/tab_gai_site_setting_select_user_groups.png)
5. Selecteer **Opslaan** bovenaan de instellingenpagina.