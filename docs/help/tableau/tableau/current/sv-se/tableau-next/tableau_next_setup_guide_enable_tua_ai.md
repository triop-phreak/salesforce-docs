---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b95eaa1366597ff274c2c6aebd1685dc47e6b0ff7323471e8010140b8506495a
title: "Steg 4: Aktivera AI-funktionerna i Tableau Next"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cccc689c37967af2af96f5051fe4265950ee431a528e468b9f3d840d8d27c77d
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 4: Aktivera AI-funktionerna i Tableau Next

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Tableau Next\-administratör, Slack-administratör

**Om det här steget:** Även om de här funktionerna är valfria är de viktiga för Tableau Next.

## Konfigurera Agentforce för analys

**Varför:** Agentforce för analys har flera användbara funktioner. Med Data Pro kan du skapa och förfina beräknade fält i Tableau Next. Med Kuratering av semantiska modeller kan du få relationsförslag och skapa relationer i Tableau-semantik. Concierge: Med Frågor och svar om analys kan du ställa frågor för att utforska data på Agentforce-panelen (på en sida med mätvärdesinformation eller en instrumentpanelsvy). En mer ingående översikt över Agentforce för Analytics och konfiguration finns i [Agentforce för Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) i Tableau Next\-hjälpen.

Det här steget består av fyra delar.

Så här går det till

### Aktivera Agentforce för analys

1. I rutan Snabbsökning i Konfiguration skriver du `Tableau Next` och väljer Tableau Next\-funktioner.
2. Aktivera Agentforce för Analytics.
3. Aktivera agentfunktionerna:
    
    1. Concierge: Frågor och svar om analys: Inkluderar subagenten Dataanalys
    2. Data Pro – Framtagning av semantisk modell: Inkluderar subagenten Data Pro – förberedelse och modellering
    3. Inspector: Proaktiva aviseringar: Inkluderar subagenten för hantering av dataaviseringar

### Skapa en agent med mallen för analys och visualisering

Tableau Next\-administratören behöver bara skapa den här agenten en gång.

1. Lägg till behörighetsuppsättningen till Tableau Next\-administratörsanvändaren.
    
    1. I rutan Snabbsökning i Konfiguration skriver du och väljer Användare.
    2. Välj en användare och klicka på Tilldelning av behörighetsuppsättningar.
    3. Klicka på Redigera tilldelningar.
    4. Välj en Tableau Next\-behörighetsuppsättning för användaren. Mer information om Tableau Next\-behörighetsuppsättningar finns i [Tilldela behörighetsuppsättningar för Data 360 och Tableau Next till användare](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Välj behörighetsuppsättningen Data Cloud-arkitekt och klicka på Lägg till.
    6. Välj behörighetsuppsättningen Tableau Next\-administratör och klicka på Lägg till.
    7. Spara arbetet.
2. Skapa en agent för analys och visualisering och lägg till subagenterna Dataanalys och Kuratering av semantiska modeller.
    
    1. I rutan Snabbsökning i Konfiguration skriver du Agent och väljer Agentforce-agenter.
    2. Klicka på Ny agent.
    3. Välj Skapa från en mall, välj mallen Analytics och visualisering och klicka sedan på Nästa.
    4. Granska agentens subagenter och de åtgärder som medföljer mallen.
    5. Lägg till subagenter:
        
        1. Dataanalys: Inkluderar åtgärden Analysera data
        2. Data Pro – förberedelse och modellering: Inkluderar åtgärderna Skapa beräknat fält och Skapa semantisk datamodell
        3. Hantering av dataavisering: Inkluderar åtgärden Skapa datadriven avisering
        
        De subagenter som du har lagt till tilldelas till agenten och visas på panelen Subagenterna i Agentforce Builder.
    6. Klicka på Nästa.
    7. Definiera agentens inställningar, till exempel [systemmeddelanden](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) och [språkinställningar](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm) (på engelska). De här inställningarna avgör hur agenter beter sig och presenterar sig i konversationer.
    8. Välj en datakälla som grund för agentens svar med åtgärden Svara på frågor med kunskap och klicka sedan på Skapa. Mer information finns i [Tilldela ett databibliotek till en agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm) (på engelska).
    9. Testa agenten i Agentforce Builder för att bekräfta att den fungerar som väntat och [uppfyller era säkerhetskrav](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm) (på engelska).
    10. När du är klar [aktiverar du agenten](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm) (på engelska).
3. Skapa en ny behörighetsuppsättning eller profil för agentåtkomst.
    
    Du kan skapa behörighetsuppsättningar eller profiler för att styra vilka användare som kommer åt den nya agenten för analys och visualisering. Om du redan har en behörighetsuppsättning som fungerar för analys- och visualiseringsagenten behöver du inte skapa någon ny.
    
    Så här skapar du en ny behörighetsuppsättning:
    
    1. I rutan Snabbsökning i Konfiguration skriver du och väljer Behörighetsuppsättningar.
    2. Klicka på Ny.
    3. Ange information om behörighetsuppsättningen.
    4. Lägg till nödvändiga behörigheter och inställningar i behörighetsuppsättningen. Mer information finns i [Skapa behörighetsuppsättningar](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) och [Konfigurera behörigheter och åtkomst i behörighetsuppsättningar](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) i Salesforce-hjälpen (på engelska).
4. Ge agenten åtkomst.
    
    1. I rutan Snabbsökning i Konfiguration skriver du `Agents` och väljer sedan Agentforce-agenter.
    2. På konfigurationssidan för Agentforce-agenter klickar du på namnet på din agent för att öppna dess informationssida.
    3. På sidan Agentinformation väljer du fliken Agentåtkomst.
    4. Fliken Agentåtkomst visas bara för Agentforce-medarbetaragenter.
    5. I Behörighetsuppsättningar med agentåtkomst klickar du på Lägg till.
    6. Leta upp den behörighetsuppsättning som du skapade i föregående steg.
    7. Klicka på Lägg till.

Agenten tilldelas de valda behörighetsuppsättningarna. Nu kan du visa den uppdaterade åtkomsten på fliken Agentåtkomst.

Mer information finns i [Hantera agentåtkomst för anställda](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm). En fullständig lista över agentfunktioner, inklusive valfria semantiska lagerfunktioner, finns i avsnittet Aktivera Agentforce för Analytics i [Konfigurera Agentforce för Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

När de här stegen har slutförts kan användarna välja agent och välja den nya agenten i Agentforce i Tableau Next.

![Listrutan Einstein Copilot visas och Analys och visualisering är markerat på menyn Välj agent.](/tableau/current/sv-se/tableau-next/sv-se/Img/tabnext_select_agent.png)

Läs mer: [Konfigurera Agentforce för analys](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm) (på engelska)

## Aktivera AI för semantik

Varför: Krävs för AI-assisterad modellering i Tableau-semantik, vilket inkluderar åtgärden Skapa ett beräknat fält med Agentforce.

Så här går det till

1. I Tableau Next klickar du på Administration och sedan på Inställningar.
2. Aktivera ett eller flera av följande alternativ på startsidan:
    
    - Semantisk inbyggd AI: Detta påskyndar och effektiviserar skapandet och underhållet av semantiska modeller.
    - AI-optimering av semantiska modeller (beta): Detta möjliggör automatiserade kontroller av semantiska datamodeller för att upptäcka optimeringsmöjligheter. Det här verktyget visar problem med guidade lösningar för att förbättra modellkvaliteten och tillförlitligheten för AI-drivna agenter och analyser.
    - Generator för semantisk beskrivning (beta): Detta skapar beskrivningar för dina semantiska modellentiteter med AI. Korrekta beskrivningar ökar noggrannheten i agentens svar. Se till att granska och redigera förslagen innan du sparar.
    - Kalibrering av frågor och svar (beta): Du kan komma åt det här verktyget i Tableau Next\-menyn för att testa frågor i Concierge och sedan verifiera och kalibrera resultaten.

## Du är klar!

Grattis! Du har konfigurerat Tableau Next med kraftfulla agentfunktioner för analys i arbetsflödet.

_Fortsätt till_ [Steg 5: Konfigurera och hantera Slack och insiktssammanfattningar för mätvärden](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_slack_insights.htm)

## Resurser

- [Konfigurera Agentforce för analys (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Skapa en agent från en mall för Agentforce-medarbetaragenter (på engelska)](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Skapa ett beräknat fält med Einstein (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Relationsförslag (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: [Begränsningar](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) för vanliga frågor om Analytics i Tableau Next och [Bästa praxis](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [Hantera åtkomst för medarbetaragenter (på engelska)](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)