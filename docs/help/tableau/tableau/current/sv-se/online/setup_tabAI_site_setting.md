---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93a1a336ea012a065d095161b9e914c84d034c5457348b75be87a3e00cc7d68a
title: Aktivera AI i Tableau för en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15344f0f38af3f8c38968172eb5de0e5b6d42d8d9fb11cdca010e5a931b00849
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera AI på din Tableau Cloud-plats

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

AI i Tableau förser hela Tableau-plattformen med tillförlitlig generativ AI.AI i Tableau kan förbättra dataanalysen genom att föreslå steg som hjälper dig att rensa data i Tableau Prep-flöden, skapa beräkningar för Tableau Prep-flöden eller när du bygger en visualisering, rekommendera insiktsfulla frågor för att utforska data, sammanfatta nyckelmätvärden, skapa övertygande visualiseringar direkt från datauppsättningar och hjälpa dig att utforska och samla insikter i instrumentpaneler.

AI i Tableau drivs av generativ AI och ärver [Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm) och säkerhetskontroller.Mer information om AI i Tableau finns i [AI i Tableau](https://help.tableau.com/current/tableau/sv-se/about_tableau_gai.htm).Allmän information om Einsteins generativa AI finns i [Om Einsteins generativa AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) (på engelska) i Salesforce-hjälpen.

Det här ämnet innehåller procedurer för fyra olika scenarier och leder dig genom stegen som krävs för att konfigurera artificiell intelligens för användning i Tableau Cloud i vart och ett av de här scenarierna.Vilka steg du ska följa beror på vad du försöker göra:

- **Prova AI kostnadsfritt**: Om du är en befintlig Tableau Cloud-kund men inte har Tableau+ kan du få en 60-dagars provversion av utvalda Tableau Agent-funktioner.Mer information finns i [Prova Tableau Agent på en befintlig plats](#Try-AI-Discover).
- **Provversionskunder:** Om du provar AI i Tableau med en provversion kan du hoppa till instruktionerna under [Aktivera AI i Tableau med en Tableau Cloud-provversion för en ny plats](#GenAI_trial) längre fram i det här ämnet.
- **Tableau Pulse-kunder:** Tableau Cloud-administratörer kan aktivera insiktssammanfattningar och bättre semantisk matchning för Ask Q&A i Tableau Pulse.Mer information finns i [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Tableau Cloud+- och Tableau+-kunder:** Tableau Cloud+- och Tableau+-kunder kan konfigurera Tableau Agent i Pulse och andra generativa AI- och Tableau Agent-funktioner.De här funktionerna kräver ytterligare konfigurationssteg i Salesforce och beskrivs i [Konfigurera Tableau Cloud-platser för AI](#GenAI_config_SF_Tab).

**Åtkomst till Tableau Agent i andra program**

- **Tableau Desktop** (version 2025.1 och senare): Användare som är inloggade på en Tableau Cloud-plats med Tableau Cloud+ eller Tableau+ med AI aktiverat kommer att kunna komma åt Tableau Agent och konfigurera inställningar för Tableau Agent på instrumentpaneler (version 2026.2.4 och senare).Mer information finns i [Skapa vyer och utforska data med Tableau Agent](https://help.tableau.com/current/pro/desktop/sv-se/desktop_einstein.htm) i hjälpen för Tableau Desktop och webbredigering.
- **Tableau Prep** (version 2025.2 och senare): Användare som är inloggade på en Tableau Cloud-plats med Tableau+ och AI aktiverat kommer att kunna komma åt Tableau Agent i Tableau Prep Builder och i Tableau Cloud för Tableau Prep-webbredigering för att hjälpa till att rensa och omvandla data.Mer information om den här funktionen finns i [Skapa beräknade fält med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm) i Tableau Prep-hjälpen.
- **Tableau Server** (version 2025.3 och senare): Använd Tableau Agent när du ansluter till Tableau Server med AI aktiverat.Mer information om hur du använder Tableau Agent med Tableau Server finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

## Förutsättningar för att aktivera AI i Tableau Cloud

**Obs!** AI i Tableau är inte tillgängligt för Government Cloud-användare.

Det finns några olika alternativ för Tableau Cloud-kunder som vill konfigurera generativ AI på sina platser.Vilka steg du behöver utföra beror på vilka funktioner du har åtkomst till och vill använda.

- Tableau Pulse-funktioner, som insiktssammanfattningar och bättre semantisk matchning för Ask Q&A, måste aktiveras i platsinställningarna för Tableau Cloud, men kräver inte att du loggar in på en Salesforce-organisation.
- Tableau Agent i Pulse måste vara aktiverat i platsinställningarna för Tableau Cloud och kräver även anslutning till en Salesforce-organisation.Mer information finns i [Konfigurera Tableau Cloud-platser för AI](#GenAI_config_SF_Tab) och [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai).
- Du måste ha Tableau Cloud+ eller Tableau+ för att använda generativ AI med andra funktioner, som Tableau Cloud-webbredigering, Tableau Prep och Tableau Catalog, och det krävs konfiguration i både Tableau och Salesforce.Instruktioner finns i [Konfigurera Tableau Cloud-platser för AI](#GenAI_config_SF_Tab).Om du vill aktivera AI i Tableau för de här funktionerna behöver du följande:
    
    - En Tableau Cloud-plats med Tableau Cloud+ eller Tableau+.Mer information finns i [Om Tableau Cloud+-utgåvan](https://help.tableau.com/current/online/sv-se/to_tab_cloud_plus_features.htm) eller [Om Tableau+](https://help.tableau.com/current/online/sv-se/to_tab_plus_features.htm)
    - En Salesforce-organisation med generativ AI med Einstein konfigurerat.När du köper Tableau Cloud+ eller Tableau+ provisioneras en Salesforce-organisation åt dig om du inte redan har en, men den måste sedan konfigureras för generativ AI med Einstein.Instruktionerna nedan leder dig genom det hela.
    - En Data Cloud-instans.När du köper Tableau Cloud+ eller Tableau+ tillhandahålls en Data Cloud-instans, om du inte redan har en.
    - Lämpliga behörigheter och inloggningsuppgifter för Tableau och Salesforce.Dessa förklaras nedan.
    
    Fullständiga instruktioner finns i [Konfigurera Tableau Cloud-platser för AI](#GenAI_config_SF_Tab) nedan.

### Behörigheter och inloggningsuppgifter för att ansluta Tableau och Salesforce

Du behöver inloggningsuppgifter med följande roller och behörigheter för att ansluta din Salesforce-organisation till din Tableau-plats:

- **Tableau**: Rollen _platsadministratör i Tableau Cloud (Explorer eller Creator)_.Mer information om inställning av denna platsroll och dess behörigheter finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm).
- **Salesforce**: Profilbehörigheten _Customize Application_.Mer information om denna behörighet finns i [Användarbefogenheter med profilbehörigheten ”Customize Application”](https://help.salesforce.com/s/articleView?id=000386451&type=1) (på engelska) i Salesforce-hjälpen.
    
    Om du får felmeddelandet ”API\_CURRENTLY\_DISABLED: API:et är inaktiverat för den här användaren” när du försöker ansluta till Salesforce-organisationen ska du kontrollera användarprofilen under System > Systembehörigheter och säkerställa att kryssrutan API-aktiverat är markerad.

**Obs!** När Salesforce-organisationen provisioneras för Tableau Cloud+- eller Tableau+-kunder bör administratörsanvändaren som skapas redan ha behörigheten Anpassa program tilldelad.Mer information om denna behörighet finns i [Anpassade behörigheter](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5) och [Bevilja behörigheter i anpassade inställningar](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) (på engelska) i Salesforce-hjälpen.

## Konfigurera Tableau Cloud-platser för AI

Du måste göra konfigurationsändringar i både Salesforce och på din Tableau Cloud-plats för att dra full nytta av generativ AI i Tableau.Det här är en process i flera steg och följande procedurer beskriver hur du går tillväga.De här alternativen är tillgängliga för Tableau+-kunder.

Kortfattat innehåller konfigurationen två huvudsakliga delar – konfiguration av generativ AI med Einstein i Salesforce och därefter konfiguration på din Tableau Cloud-plats.

**Obs!** Om du har en befintlig instans av Salesforce med Tableau+ måste du samarbeta med Salesforce-administratören för att se till att Salesforce-organisationen konfigureras korrekt.När Salesforce-administratören har slutfört konfigurationen av Salesforce-organisationen kan denne ge Tableau-administratören inloggningsuppgifter med de nödvändiga behörigheterna.Tableau-administratören kan sedan använda dessa inloggningsuppgifter för att aktivera anslutningen för AI i Tableau och den aktuella Salesforce-organisationen.

Här är en översikt över stegen, följt av detaljerade instruktioner:

- Konfigurera generativ AI med Einstein i Salesforce:
    
    [Steg 1: Aktivera Salesforce-organisationen](#GenAI_activate_SForg).
    
    [Steg 2: Konfigurera en Data Cloud-arkitekt](#setup_dc_permissions).
    
    [Steg 3: Aktivera Data Cloud](#GenAI_enable_DC).
    
    [Steg 4: Konfigurera Salesforce-organisationen](#configure_SF_org).

- [Konfigurera AI i Tableau](#GenAI_config_Tab)

### Konfigurera generativ AI med Einstein i Salesforce

För att ställa in generativ AI med Einstein för din Salesforce-organisation ska du slutföra följande steg.

#### Steg 1: Aktivera Salesforce-organisationen

När köpet har slutförts mejlar Salesforce en inbjudan till dig så att du kan aktivera den nya Salesforce-organisationen, om du inte redan har en.Aktiveringen provisionerar Salesforce-organisationen och slutför skapandet av Salesforce-organisationens användare.

**Obs!** Om du tillhandahöll en befintlig Salesforce-organisation ska du samarbeta med din Salesforce-administratör för att aktivera Data Cloud och generativ AI med Einstein.Om organisationen är konfigurerad som en Data Cloud One Companion måste du utföra stegen för att konfigurera generativ AI i den hemorganisation som den är ansluten till.Mer information finns i avsnittet [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) i Salesforce-hjälpen.

#### Steg 2: Konfigurera en Data Cloud-arkitekt

Om du vill aktivera Data Cloud måste du ha behörighetsuppsättningen Data Cloud Architect (Data Cloud-arkitekt).Om du inte ser Data Cloud Setup (Data Cloud-konfiguration) på konfigurationsmenyn slutför du stegen i det här avsnittet.Annars fortsätter du till nästa avsnitt för att aktivera Data Cloud.

Mer information om behörighetsuppsättningar för Data Cloud finns i [Standardbehörighetsuppsättningar för Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) i Salesforce-hjälpen.

![Konfigurationsmenyn i Salesforce.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_data_cloud_setup2.png)

##### Lägga till behörighetsuppsättningen Data Cloud Architect (Data Cloud-arkitekt) till en användare

1. I det övre högra hörnet väljer du konfigurationsikonen![Kugghjulsikon för Salesforce-konfiguration](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_icon_19x20.png).
2. Välj Setup (Konfiguration) i listrutemenyn.
    
    ![Menyalternativet Setup (Konfiguration) i Salesforce.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_data_cloud_setup3.png)
3. I rutan för snabbsökning skriver du Users (Användare) och väljer sedan **Users (Användare)** i resultatet.
    
    ![Konfigurationsmenyn för användare](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_users.png)
4. På sidan Users (Användare) väljer du den användare som ska ha Data Cloud-behörighet.Klicka på User name (Användarnamn), Alias eller User name (Användarnamn) för att öppna och redigera användarprofilen.
    
    ![Sida med lista över administratörsanvändare i Salesforce.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_user_list.png)
5. Om du vill visa behörighetsuppsättningarna som tilldelats användaren hovrar du över Permission Set assignments (Tilldelade behörighetsuppsättningar) på sidan med användarprofilen och väljer sedan Edit Assignments (Redigera tilldelningar).Om användaren redan har tilldelats behörighetsuppsättningen Data Cloud Architect (Data Cloud-arkitekt) eller Data Cloud Marketing Admin (Data Cloud-marknadsföringsadministratör) visas detta i de första fem behörighetsuppsättningarna.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_user_permissions.png)
6. På sidan Permission Sets (Behörighetsuppsättningar) väljer du behörigheten Data Cloud Architect (Data Cloud-arkitekt) i Available Permission Sets (Tillgängliga behörighetsuppsättningar) och sedan Add (Lägg till) för att lägga till den i Enabled Permissions Sets (Aktiverade behörighetsuppsättningar).Klicka sedan på Spara.
    
    ![Sidan Permissions Sets (Behörighetsuppsättningar) i Salesforce.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_add_permissions.png)

Nu bör du se Data Cloud Setup (Data Cloud-konfiguration) på menyn Setup (Konfiguration).

![Konfigurationsmeny i Salesforce med menyalternativet Data Cloud Setup (Data Cloud-konfiguration) markerat](/tableau/current/sv-se/online/sv-se/Img/tab_gai_data_cloud_setup.png)

#### Steg 3: Aktivera Data Cloud

Aktivera Data Cloud i din etablerade Salesforce-organisation.Användare måste ha behörighetsuppsättningen Data Cloud-arkitekt för att kunna aktivera Data Cloud.Mer information om hur du konfigurerar Data Cloud i Salesforce finns i [Konfigurera och slå på Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) i Salesforce-hjälpen.

1. Logga in på din Salesforce-organisation i Salesforce.
2. I det övre högra hörnet väljer du konfigurationsikonen![Kugghjulsikon för Salesforce-konfiguration](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_icon.png).
3. Välj Data Cloud-konfiguration i listrutan.Om du inte ser det här alternativet kanske dina användare inte har konfigurerat Data Cloud-behörigheter.Om så är fallet följer du stegen i [Steg 2: Konfigurera en Data Cloud-arkitekt](#setup_dc_permissions).
    
    ![Konfigurationsmeny i Salesforce med menyalternativet Data Cloud Setup (Data Cloud-konfiguration) markerat](/tableau/current/sv-se/online/sv-se/Img/tab_gai_data_cloud_setup.png)
4. I det nedre vänstra hörnet av sidan Data Cloud Setup (Data Cloud-konfiguration) väljer du Get Started (Kom igång) för att börja provisionera organisationens Data Cloud.Detta kan ta några minuter.
    
    ![Sidan Data Cloud Setup (Data Cloud-konfiguration) i Salesforce-organisationen.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_datacloud.png)

Processen körs automatiskt.När du är klar ser sidan ut ungefär som sidan nedan.

![Skärmen Welcome to Data Cloud (Välkommen till Data Cloud) när den första konfigurationen är klar.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_datacloud2.png)

#### Steg 4: Konfigurera Salesforce-organisationen

Konfigurera din Salesforce-organisation för att aktivera generativ AI med Einstein.Data Cloud-konfigurationen måste vara klar innan du kan aktivera Einstein Förtroendelager, ställa in datamaskering och aktivera datainsamling och -lagring med Einsteins generativa AI.

Du måste göra följande:

- Aktivera generativ AI med Einstein för att synkronisera Einstein och Data Cloud och använda funktioner för generativ AI.
- Konfigurera Einstein Förtroendelager och ställa in datamaskering för personligt identifierbar information (PII).
- (Valfritt) Aktivera datainsamling och datalagring med Einstein för att lagra gransknings- och feedbackdata från Einsteins generativa AI i Data Cloud.

Mer information finns i [Konfigurera generativ AI med Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) (på engelska) i Salesforce-hjälpen.

##### Aktivera Einstein

1. Om du inte redan är på sidan Setup (Konfiguration) i Salesforce-organisationen väljer du konfigurationsikonen ![Kugghjulsikon för Salesforce-konfiguration](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_icon.png) i det övre högra hörnet på sidan.Välj sedan Setup (Konfiguration) på listrutemenyn.
2. I rutan för snabbsökning skriver du Einstein Setup (Einstein-konfiguration) och väljer sedan Einstein Setup (Einstein-konfiguration) i resultatet.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_einstein.png)
3. Aktivera Aktivera Einstein.

![Dialogrutan Einstein-konfiguration med alternativ för att aktivera generativ AI med Einstein, Trust och granskning](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_einstein_setup.png)

##### Konfigurera Einstein Förtroendelager

Einstein Förtroendelager identifierar och maskerar känsliga uppgifter i promptarna innan de skickas till den stora språkmodellen (LLM).Einstein Förtroendelager använder datamaskering för att skydda känsliga data, till exempel personligt identifierbar information (PII), från att överföras till externa språkmodeller.Slutför det här steget för att bygga tillit till generativ AI och anpassa dataintegritetskontroller som integreras i slutanvändarupplevelsen.

**Obs!** Data Cloud-konfigurationen måste vara klar innan du kan aktivera Einstein Förtroendelager och konfigurera datamaskering.

1. Välj Gå till Einstein Förtroendelager i Konfigurera inställningar för Einstein Förtroendelager på sidan Einstein-konfiguration.
2. På sidan Einstein Trust Layer (Einstein Förtroendelager) aktiverar du Large Language Model Data PII Masking (Datamaskering med stor språkmodell) och anger maskeringsalternativen för personligt identifierbar information för din organisation.
    
    ![Sidan med inställningar för Einstein Förtroendelager och maskering av personligt identifierbar information.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_trust_pii_2.png "Inställningar för Einstein Förtroendelager och maskering av personligt identifierbar information.")

##### Aktivera datainsamling och datalagring med generativ AI med Einstein

Spåra användningen av generativ AI i Salesforce-organisationen och se till att AI-användningen följer företagets policyer för säkerhet, integritet, regelverk och AI-styrning.Den här funktionen kan förbruka Data Cloud-krediter.Mer information finns i [Användning av AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage.htm).

**Obs!** Data Cloud-konfigurationen måste vara klar innan du kan aktivera datainsamling och datalagring med generativ AI med Einstein.

1. I rutan för snabbsökning skriver du Einstein Audit (Einstein-granskning) och väljer sedan Einstein Audit, Analytics, and Monitoring Setup (Konfiguration av granskning, analys och övervakning i Einstein) i resultatet.
    
    ![Rutan för snabbsökning i Salesforce med sökning efter sidan med Einstein-feedback.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_feedback.png)
2. Aktivera Audit and Feedback (Granskning och feedback) på sidan Einstein Audit, Analytics, and Monitoring Setup (Konfiguration av granskning, analys och övervakning i Einstein).Det kan ta några timmar innan granskningsdata från Einsteins generativa AI är tillgängliga i Data Cloud.
    
    ![Sidan Einstein Feedback (Einstein-feedback) i Salesforce-organisationen.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_sf_setup_feedback2.png)

### Konfigurera AI i Tableau

Följ procedurerna nedan för att aktivera generativ AI för specifika funktioner i Tableau Cloud.För vissa funktioner kan du välja att aktivera det för en enskild grupp användare eller för alla användare på platsen.Mer information finns i [Aktivera AI i Tableau för användare i en grupp](#AI_user_groups).

**Obs!** Den här funktionen använder generativ AI, som bygger på Einstein Förtroendelager. Dina data skyddas tack vare data- och integritetskontroller som är omärkbart integrerade i användarupplevelsen. Mer information finns i [Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm).

1. Logga in på Tableau Cloud som platsadministratör.
2. På den plats där du vill aktivera generativ AI väljer du Inställningar.
3. (Valfritt) I avsnittet AI-inställning per funktion väljer du menyn Åtgärder![Menyn Åtgärder.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_actions_menu_24x13.png) och Aktivera bredvid Tableau Pulse: Sammanfattar insikter om nyckelmätvärden och Tableau Pulse: Hittar bättre semantiska matchningar för insikter på alla språk när du ställer frågor.De här funktionerna kräver inte någon Salesforce-organisation.
4. Logga in i Salesforce-organisationen.
    
    - Välj Anslut till Salesforce.
    - På sidan Logga in | Salesforce anger du Salesforce-inloggningsuppgifterna för Salesforce-organisationen.
        
        - Användar-ID:et i Salesforce måste ha profilbehörigheten Anpassa program.Mer information finns i [Användarbefogenheter med profilbehörigheten ”Customize Application”](https://help.salesforce.com/s/articleView?id=000386451&type=1) (på engelska) i Salesforce-hjälpen.
        - Salesforce-organisationen måste ha generativ AI med Einstein aktiverat.
        
        ![Salesforce-inloggningssida med fält för användarnamn och lösenord och en blå Logga in-knapp.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_login_sf.png)
    - Välj Tillåt på sidan Tillåt åtkomst.
    - När du har anslutit till Salesforce-organisationen kan du även redigera, testa eller ta bort anslutningen efter behov.
        
        ![Platsinställningen för AI i Tableau som visar avsnittet Connect.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. För varje AI i Tableau-funktion som du vill aktivera väljer du menyn Åtgärder ![Menyn Åtgärder](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_actions_menu.png) och sedan Aktivera.Välj bland följande funktioner:
    
    - Tableau Agent i Pulse: Upptäcker djupare insikter med konversationsbaserad analys: Ge användare möjlighet att utforska grupper med mätvärden med hjälp av Tableau Agent i Pulse.Tableau Agent i Pulse använder statistiska algoritmer för att undersöka grupperade mätvärden och hitta insikter som är relevanta, intressanta och värda att undersöka.Mer information om den här funktionen finns i [Aktivera Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Obs!** Enhanced Q&A (Upptäck) har bytt namn till Tableau Agent i Pulse.Funktionerna förblir desamma.Det är bara namnet som har ändrats.
    - Tableau Agent i utveckling: Skapar visualiseringar eller slutför uppgifter åt dig med hjälp av ett konversationsbaserat användargränssnitt: Gör det möjligt för användarna att skapa visualiseringar samt att skapa och förstå beräkningar med hjälp av Tableau Agent i Tableau Cloud-webbredigering och i Tableau Desktop (version 2025.1 och senare).Mer information om Tableau Agent finns i [Utforska data med Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm).
    - Tableau Agent på instrumentpaneler: Ger instrumentpanelssammanfattningar och insikter och låter användarna ställa frågor om sina data på naturligt språk: Gör det möjligt för instrumentpanelskonsumenter att snabbt få en översikt över eller insikter om sina instrumentpaneler samt skicka frågor till den underliggande datakällan om sina data.Instrumentpanelsutvecklare kan styra åtkomsten till de här funktionerna samt konfigurera vilka arbetsblad och insikter som ska inkluderas.Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).
        
        **Obs!**Tableau Agent på instrumentpaneler kräver att användare har behörighet för funktionerna AI-åtkomst och Fullständig datafråga i alla arbetsböcker där de vill använda Tableau Agent.Behörigheten Fullständig datafråga säkerställer att agenten har tillgång till de underliggande data som behövs för att fungera.Som administratör kan du även konfigurera ett alternativ för att låta användare begära åtkomstbehörigheter direkt i Tableau Agent.Mer information finns i [Låt användare begära behörighet för åtkomst till Tableau Agent på instrumentpaneler](#request_permissions) och [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).
    - Tableau Agent i Tableau Prep: Föreslår steg för att rensa och omvandla data: Gör det möjligt för användarna att rensa data, skapa beräknade fält och bygga flöden med hjälp av Tableau Agent.Den här funktionen är tillgänglig i Tableau Prep-webbredigering, Tableau Cloud och Tableau Prep Builder (version 2025.2 och senare).Mer information om Tableau Agent i Tableau Prep finns i [Skapa beräknade fält med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm).
    - Tableau Agent i Tableau Catalog: Skapar utkast för resursbeskrivningar: Gör det möjligt för användarna att automatiskt generera beskrivningar av datakällor, arbetsböcker och tabeller.Mer information om generativ AI i Tableau Catalog finns i [Hantera webbinnehåll](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm).
    - Tableau Knowledge: Hantera och optimera företagsinformation för att förbättra AI-agentens precision: Använd Tableau Knowledge för att skapa sammankopplade kunskapsgrafer som kombinerar betrott Tableau Cloud-innehåll (arbetsböcker, datakällor, blad) med kontext för organisationen och företagsinställningar.Mer information finns i Om Tableau Knowledge.
        
        ![Avsnittet Platsinställningar för AI i Tableau som visar listan över tillgängliga AI-funktioner.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_agent_264.1.png)

#### Aktivera AI i Tableau för användare i en grupp

Du kan aktivera AI i Tableau-funktioner för antingen en enskild grupp användare eller för alla användare på platsen.Det här alternativet är för närvarande tillgängligt för funktioner för Tableau Agent i Pulse (valda funktioner), Tableau Agent i utveckling och Tableau Agent i Tableau Prep.Mer information om hur du skapar en användargrupp för AI i Tableau-funktioner finns i [Skapa en grupp och lägga till användare i den](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm).

1. Under AI i Tableau väljer du menyn Åtgärder![Menyn Åtgärder.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_actions_menu_24x13.png) för den funktion där du vill ange gruppåtkomst.
2. Välj Aktivera om funktionen inte är aktiverad.
3. Välj menyn Åtgärder![Menyn Åtgärder.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_actions_menu_24x13.png) igen och sedan Välj användargrupp.
    
    ![Åtgärdsmenyn Välj användargrupp.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_actions_group_menu.png)
4. I dialogrutan Välj användargrupp väljer du en enskild användargrupp och klickar sedan på Använd.Det är bara användare i den här användargruppen som kan komma åt Tableau Agent för det valda funktionsområdet.Andra användare kan visserligen klicka på ikonen för Tableau Agent, men då visas det bara ett felmeddelande om behörighet.
    
    ![Dialogrutan Välj användargrupp.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_select_user_groups.png)
5. Klicka på Spara högst upp på sidan för att spara platsinställningarna.

#### Låt användare begära behörighet för åtkomst till Tableau Agent på instrumentpaneler

För att kunna använda Tableau Agent på instrumentpaneler måste användare ha beviljats både behörigheten AI-åtkomst och behörigheten Fråga om fullständiga data för arbetsboken.Du kan låta användare som öppnar Tableau Agent utan de behörigheterna begära dem direkt från instrumentpanelsvyn.När funktionen är aktiverad visas ett alternativ för att begära åtkomst när användaren öppnar Tableau Agent på en instrumentpanel.Ett mejl om åtkomstbegäran skickas till innehållsägaren eller projektägaren, som sedan kan bevilja de nödvändiga behörigheterna.

1. Logga in på din Tableau Cloud-plats som platsadministratör.
2. Klicka på Inställningar i navigeringsrutan.
3. Bläddra till avsnittet Begär åtkomst till AI-funktioner på fliken Allmänt.
4. Markera kryssrutan för Låt användare begära behörigheter för AI-åtkomst och Fråga om fullständiga data.
    
    ![Dialogrutan Platsinställningar där det går att aktivera funktionen Begär åtkomst till AI-funktioner.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_dashboard_site_settings_request_access.png)
5. Klicka på Spara längst upp eller ned på sidan Inställningar.

## Aktivera AI i Tableau med en Tableau Cloud-provversion för en ny plats

Du kan testa AI i Tableau på en ny Tableau-plats genom att registrera dig för en kostnadsfri provversion av Tableau Cloud.[Fyll i det här registreringsformuläret](https://www.tableau.com/sv-se/products/trial) eller kontakta din kontoansvariga för att komma igång med provversionen.När du har registrerat dig får du tillgång till en ny Tableau Cloud-plats.

Som provanvändare sköts det mesta av konfigurationen åt dig.Även om förfrågningar är kostnadsfria med provversionen kan gränser för antalet förfrågningar som du kan göra per timme gälla.

Tableau Cloud-provversionen för en ny plats innehåller följande AI i Tableau-funktioner.

- Tableau Agent i Pulse.Insiktssammanfattningar och semantisk matchning i Tableau Pulse när du ställer frågor kräver inte Tableau+, så du behöver ingen provversion för att aktivera de funktionerna.
- Tableau Agent-funktioner i webbredigering, Tableau Desktop (version 2025.1 och senare) och Tableau Prep Builder (version 2025.2 och senare).
- Tableau Agent på instrumentpaneler.

Följande funktioner och alternativ är inte tillgängliga när du använder provversionen:

- Tableau Agent i Tableau Catalog
- Tableau Knowledge
- Anpassad datamaskering
- Spårningslogg i Data Cloud

> [!TIP]
> 
> **Tips:** Du kan inte lägga till en provversion för alla AI i Tableau-funktioner för en befintlig Tableau-plats.Du kan däremot prova Tableau Agent i Pulse på en befintlig plats.Mer information finns i [Prova Tableau Agent på en befintlig plats](#Try-AI-Discover).

Utför följande steg för att börja använda AI i Tableau:

1. Logga in på din Tableau Cloud-provversionsplats som platsadministratör.
2. Välj Inställningar.
3. I AI-inställningar efter funktion i delen AI i Tableau väljer du menyn Åtgärder![Menyn Åtgärder](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_actions_menu.png) och sedan Aktivera.
    
    **Obs!** För vissa funktioner kan du välja att aktivera för en enskild grupp användare eller för alla användare på platsen.Mer information finns i [Aktivera AI i Tableau för användare i en grupp](#AI_user_groups).
    
    ![Sidan med platsinställningar för AI i Tableau där du kan aktivera AI-funktioner för provplatsen.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_admin_trials_264.1.png)
4. Välj bland följande funktioner:
    
    - Tableau Pulse-insiktssammanfattningar: Sammanfattar nyckelinsikter för de mätvärden som användarna följer: Gör det möjligt för användarna att få personliga insiktssammanfattningar och en snabb översikt över viktiga förändringar i mätvärdena.Mer information om generativ AI i Tableau Pulse finns i [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Semantisk matchning i Tableau Pulse: Hittar bättre matchningar för insikter på alla språk för Ask Q&A: Gör det möjligt för användarna att få de bästa semantiska resultaten när de använder Ask Q&A för att utforska ett enskilt mätvärde, oavsett språk.Mer information om den här funktionen finns i [Aktivera bättre semantiska matchningar för Ask Q&A i Tableau](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent i Pulse: Upptäcker djupare insikter med konversationsbaserad analys: Ge användare möjlighet att utforska grupper med mätvärden med hjälp av Tableau Agent i Pulse och hitta insikter som är relevanta, intressanta och värda att undersöka.Mer information om den här funktionen finns i [Aktivera Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent i utveckling: Skapar visualiseringar eller slutför uppgifter åt dig med hjälp av ett konversationsbaserat användargränssnitt: Gör det möjligt för användarna att skapa visualiseringar samt att skapa och förstå beräkningar med hjälp av Tableau Agent.Mer information om Tableau Agent i Tableau Cloud-webbredigering finns i [Utforska data med Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm).
    - Tableau Agent på instrumentpaneler: Ger instrumentpanelssammanfattningar och insikter och låter användarna ställa frågor om sina data på naturligt språk: Gör det möjligt för instrumentpanelskonsumenter att snabbt få en översikt över eller insikter om sina instrumentpaneler samt skicka frågor till den underliggande datakällan om sina data.Instrumentpanelsutvecklare kan styra åtkomsten till de här funktionerna samt konfigurera vilka arbetsblad och insikter som ska inkluderas.Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).Du måste anmäla dig till betaversionen innan du kan aktivera den här funktionen.
        
        **Obs!**Tableau Agent på instrumentpaneler kräver att användare har behörighet för funktionerna AI-åtkomst och Fullständig datafråga i alla arbetsböcker där de vill använda Tableau Agent.Behörigheten Fullständig datafråga säkerställer att agenten har tillgång till de underliggande data som behövs för att fungera.Mer information finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).
    - Tableau Agent i Tableau Prep: Föreslår steg för att rensa och omvandla dina data: Gör det möjligt för användarna att använda Tableau Agent för att få hjälp att rensa data, skapa beräknade fält och skapa flöden.Den här funktionen är tillgänglig i Tableau Prep-webbredigering, Tableau Cloud och Tableau Prep Builder (version 2025.2 och senare).Mer information om Tableau Agent i Tableau Prep finns i [Skapa beräknade fält med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm).
5. Navigera till en Tableau-arbetsbok, en instrumentpanel eller ett Tableau Prep-flöde och välj Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_desktop_agent_icon.png) för att öppna rutan Tableau Agent och ange en begäran.I Tableau Prep Builder måste användarna vara inloggade på Cloud-platsen med AI i Tableau aktiverat för att ikonen ska visas.

**Viktigt**: Om du vill fortsätta att använda AI i Tableau på din produktionsplats efter att provversionen har upphört att gälla måste du köpa Tableau Cloud+ eller Tableau+, ansluta till en Salesforce-organisation som har Einsteins generativa AI konfigurerat och slutföra konfigurationsstegen som beskrivs i det här ämnet.

## Prova Tableau Agent på en befintlig plats

Du kan testa Tableau Agent i Pulse på din befintliga Tableau-plats med Prova AI-inställningen.Den kostnadsfria provperioden är 60 dagar lång och begränsad till Tableau Agent i Pulse.Mer information finns i [Testa Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/tableau_gai_trial.htm).Tableau Agent i Pulse kallades tidigare Enhanced Q&A (Upptäck).

> [!TIP]
> 
> **Tips:** Prova AI för befintliga Tableau-platser ger inte tillgång till Tableau Agent för webbredigering eller instrumentpaneler.Om du vill prova andra AI i Tableau-funktioner måste du registrera dig för en Tableau Cloud-provversion för en ny plats.Mer information finns i [Aktivera AI i Tableau med en Tableau Cloud-provversion för en ny plats](#GenAI_trial).

Om du inte har Tableau+, men har en befintlig Tableau Cloud-plats, kan du prova Tableau Agent med platsinställningen Prova AI.

Du kan prova följande funktioner från AI i Tableau:

- Tableau Agent i Pulse
- Tableau Agent i Tableau Prep (version 2026.3.1 och senare)

Den kostnadsfria provversionen är 60 dagar lång och begränsad till följande Tableau Agent-funktioner.Tableau Agent i Pulse kallades tidigare Enhanced Q&A (Upptäck).Mer information finns i [Testa Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/tableau_gai_trial.htm).Mer information om Tableau Agent i Tableau Prep finns i [Prova Tableau Agent i Prep kostnadsfritt](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Aktivera din provversion

**Obs!**: Kontrollera att Tableau Pulse redan har konfigurerats på platsen innan du aktiverar provversionen.Mer information om hur du aktiverar Tableau Pulse finns i [Konfigurera din plats för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm).

Det finns inget sätt att pausa provversionen när den har inletts.När du aktiverar provversionen aktiveras Tableau Agent i Pulse och Tableau Agent i Tableau Prep automatiskt för din plats.Du kan inaktivera enskilda funktioner när provversionen har aktiverats.Men provversionen fortsätter köras under hela 60-dagarsperioden.

1. Välj Inställningar i Tableau Cloud-navigeringsrutan.
2. Under AI i Tableau > Prova AI väljer du Skaffa kostnadsfri provversion.
3. Välj Spara högst upp på inställningssidan.
    
    ![Platsinställning för AI i Tableau för att prova AI kostnadsfritt.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Det krävs ingen ytterligare konfiguration för provversionen.AI i Tableau drivs av generativ AI med Einstein i Salesforce, men du behöver inte ansluta Tableau-platsen till Salesforce under provversionen.Provversionen ansluter automatiskt till en delad Salesforce-organisation.

### Begränsa provversionen till vissa användare

Som standard är Tableau Agent i Tableau Pulse och Tableau Prep tillgängligt för alla användare på din plats.Om du bara vill att vissa användare ska kunna testa Tableau Agent i Tableau Prep kan du begränsa åtkomsten till specifika användargrupper.

1. Välj Inställningar i Tableau Cloud-navigeringsrutan.
2. Under AI i Tableau > AI-inställningar efter funktion väljer du menyn Åtgärder (...) för din funktion.
3. Välj Användaråtkomst.
4. Välj de användargrupper som du vill begränsa åtkomsten till och välj sedan Använd.
    
    ![Dialogrutan Välj användargrupp.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_site_setting_select_user_groups.png)
5. Välj **Spara** högst upp på inställningssidan.