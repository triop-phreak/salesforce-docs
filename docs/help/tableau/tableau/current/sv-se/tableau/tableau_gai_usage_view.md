---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a391702ad8c890932294c1ae0acfa2979b889e479588ca800fd6d9b4e1e5cf4e
title: Visa kreditförbrukning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 150c22e0fa907e99f3e64f5d42528fd3a8fc7f4682da37f84f7c2a7b252110c7
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Visa kreditförbrukning

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Obs!** Från och med oktober 2025 förbrukar AI i Tableau inte längre krediter för Einstein-förfrågningar vid AI-användning. Andra tjänster, till exempel Data 360-tjänster, kan fortfarande förbruka andra typer av krediter. Mer information finns i [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) (på engelska).

Om du använder funktionerna för generativ AI i Tableau kan det förbruka Data 360-krediter om du använder funktionen för datainsamling och datalagring med Einstein (kallas även spårningslogg). Mer information om den här funktionen finns i [Gransknings- och feedbackdata för generativ AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) (på engelska) i Salesforce-hjälpen.

För att du lättare ska kunna hålla reda på detta kan du använda följande alternativ:

**I Salesforce Data 360**:

- Använd Digital Wallet (Digital plånbok) för att visa det totala antalet Data 360-krediter som förbrukats och hur många förfrågningar som återstår.
    
    **Obs!** Det kan visas ett saldo för Einstein-förfrågningar i din digitala plånbok. Einstein-förfrågningar kommer emellertid inte längre att förbrukas av AI i Tableau-funktioner från och med den 6 oktober 2025.
- Titta på färdiga instrumentpaneler för att visa antalet användare, antalet förfrågningar, tokenanvändning per vecka och användarfeedback efter funktionsområde.

**I Tableau**:

- Anslut till Data 360 och bygg visualiseringar med hjälp av data från Digital Wallet-tabeller (Digital plånbok-tabeller). Mer information om hur du ansluter till Digital Wallet-datatabeller (Digital plånbok-datatabeller) i Tableau finns i [Skicka frågor om Digital Wallet-data (Digital plånbok-data) i Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) (på engelska) i Salesforce-hjälpen.

## Visa kreditförbrukning med Digital Wallet (digital plånbok)

Digital Wallet (Digital plånbok) är ett kostnadsfritt kontohanteringsverktyg som ingår i Data 360 för Salesforce-organisationen. Den tillhandahåller data i princip i realtid samt verktyg för att hantera förbrukningen. På startsidan för Digital Wallet (Digital plånbok) visas en sammanfattning av antalet förbrukade krediter och hur många som återstår. Du kan också fördjupa dig i detaljerna och visa hur användningen fördelas efter typ, dag och tidpunkt. Mer information om Digital Wallet (Digital plånbok) finns i [Om Digital Wallet (Digital plånbok)](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) (på engelska) i Salesforce-hjälpen.

![Sammanfattningssida för digital plånbok i Salesforce Data Cloud.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_digital_wallet_summary.png)

### Behörigheter

För att komma åt Digital Wallet (Digital plånbok) i Salesforce-organisationen måste du tilldelas behörigheten View Consumption (Visa förbrukning). Om din användarprofil är System Administrator (Systemadministratör) är den här behörigheten aktiverad som standard och du kommer åt Digital Wallet Consumption Cards (Förbrukningskort för digital plånbok) för att visa kreditförbrukningen.

Som systemadministratör kan du lägga till behörigheten View Consumption (Visa förbrukning) i en anpassad behörighetsuppsättning. Sedan kan den behörighetsuppsättningen användas med olika profiler och enskilda användare. Mer information om anpassade behörigheter finns i [Anpassade behörigheter](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) (på engelska) i Salesforce-hjälpen.

Du kan också lägga till behörigheten View Consumption (Visa förbrukning) i en User profile (Användarprofil) för att ge alla användare med den profiltypen tillgång. Mer information om behörigheter för Digital Wallet (Digital plånbok) finns i [Behörigheter för Digital Wallet (Digital plånbok)](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) (på engelska) i Salesforce-hjälpen.

Gör följande för att aktivera den här behörigheten för en användarprofil:

1. I det övre högra hörnet i Salesforce-organisationen väljer du konfigurationsikonen ![Kugghjulsikon för Salesforce-konfiguration](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_setup_icon_19x20.png).
2. Välj Setup (Konfiguration) i listrutemenyn.
    
    ![Menyalternativet Setup (Konfiguration) i Salesforce.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_data_cloud_setup3.png)
3. I rutan för snabbsökning skriver du Users (Användare) och väljer sedan **Profiles (Profiler)** i resultatet.
    
    ![Konfigurationsmenyn för användare i Salesforce med profilalternativ.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_setup_user_profile_menu.png)
4. På sidan Profiles (Profiler) väljer du Profile Name (Profilnamn) för den typ av användare som ska ha behörigheten View Consumption (Visa förbrukning). Klicka på Profile Name (Profilnamn) för att öppna och redigera behörigheterna för alla användare med den profilen.
    
    ![Sida med användarprofiler i Salesforce.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_setup_profiles.png)
5. På användarens sida Profiles (Profiler) rullar du ner till delen System och väljer System Permissions (Systembehörigheter).
    
    ![Sida med inställningar för användarprofiler i Salesforce.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_setup_sys_permissions.png)
6. På sidan System Permissions (Systembehörigheter) klickar du på Edit (Redigera).
    
    ![Alternativ för redigering av systembehörigheter i Salesforce.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Rulla ner till behörigheten View Consumption (Visa förbrukning) och markera kryssrutan Enabled (Aktiverad). Klicka sedan på Spara.
    
    ![Sida med användarprofiler i Salesforce med systembehörigheten View Consumption (Visa förbrukning) aktiverad.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_set_user_permission_dw.png)

### Visa Digital Wallet (Digital plånbok)

Du kan navigera till Digital Wallet (Digital plånbok) i Salesforce-organisationen via Consumption Cards (Förbrukningskort) i appstartaren. Mer information om hur du kommer åt Digital Wallet (Digital plånbok) finns i [Komma åt Digital Wallet (Digital plånbok)](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) (på engelska) i Salesforce-hjälpen.

1. I det övre högra hörnet i Salesforce-organisationen klickar du på appstartaren.
2. Skriv Consumption cards (Förbrukningskort) i sökrutan och välj det sedan i resultatet.
    
    ![Appstartaren i Salesforce med Consumption cards (Förbrukningskort) i sökrutan.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_view_dw.png)

## Övervaka förbrukning med färdiga instrumentpaneler

Använd instrumentpanelen Einstein Generative AI Audit & Feedback (Granskning och feedback med Einsteins generativa AI) för att övervaka användningen av funktioner med generativ AI i Tableau. Du kan visa och analysera antalet förfrågningar och användarengagemang, användarfeedback och tokenförbrukning per vecka.

För att komma åt och använda den här instrumentpanelen måste du först aktivera Einstein generative AI data collection and storage (Datainsamling och datalagring med Einsteins generativa AI) i Salesforce-organisationen. Mer information om hur du aktiverar datainsamling och datalagring med generativ AI med Einstein i Salesforce-organisationen finns i [Konfigurera Salesforce-organisationen](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-your-salesforce-org) och [Aktivera datainsamling och datalagring med generativ AI med Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) (på engelska) i Salesforce-hjälpen.

**Obs!** Om du inte ser några resultat på instrumentpanelen kontrollerar du platsinställningen för AI i Tableau och ser till att du har loggat in på Salesforce-organisationen och aktiverat AI i Tableau för Tableau Cloud-webbredigering, Tableau Prep eller Tableau Catalog. Läs mer i [Konfigurera AI i Tableau](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-tableau-ai). Resultaten bör visas inom 24 timmar.

![Instrumentpanelen Einstein Generative AI Audit and Feedback (Granskning och feedback med Einsteins generativa AI).](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Om du vill visa instrumentpanelen för granskning och feedback i Data 360 gör du följande:

1. Klicka på appstartaren i Salesforce-organisationen och skriv Data Cloud i sökfältet.
    
    ![Appstartarmenyn i Salesforce med en lista över appar.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_data_cloud.png)
2. Uppe till höger i Data 360 väljer du Dashboards (Instrumentpaneler) på listrutemenyn Mer.
    
    ![Menyn Mer i Salesforce Data Cloud.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_data_cloud_more_menu.png)
3. I den vänstra delen av instrumentpanelen, under FOLDERS (MAPPAR), klickar du på All Folders (Alla mappar).
    
    - Skriv Einstein i sökrutan.
    - Klicka på Einstein Generative AI Audit and Feedback (Granskning och feedback med Einsteins generativa AI).
        
        ![Mappen med alla instrumentpaneler i Salesforce-organisationen med mapparna för Einsteins generativa AI.](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_dashboards_all_folders.png)
4. I mappen Einstein Generative AI Audit and Feedback (Granskning och feedback med Einsteins generativa AI) klickar du på Einstein Generative AI Audit and Feedback Data (Gransknings- och feedbackdata från Einsteins generativa AI).
    
    ![Länk till instrumentpanelen Einstein Generative AI Audit and Feedback (Granskning och feedback med Einsteins generativa AI).](/tableau/current/sv-se/tableau/sv-se/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

Instrumentpanelen öppnas och läggs till i listan Recent (Senaste).