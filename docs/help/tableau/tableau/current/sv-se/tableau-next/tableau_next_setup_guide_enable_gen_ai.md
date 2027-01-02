---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da6ceed6013f0ecacff319cbffac6760020b10bf61494887b3ce2dcd56817f13
title: "Steg 3: Aktivera generativ AI"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a3c564eae215c99e03a5bb0f8753a9724d46356a6812948003bcd93021ccaae
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 3: Aktivera generativ AI

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Salesforce-administratör

**Om det här steget:** Även om det inte behövs så används AI av många viktiga funktioner i Tableau Next. Det här steget bör utföras om du planerar att använda analysagenten, Data Pro, Concierge, AI-assisterad modellering eller om du planerar att samla in feedback- och granskningsdata.

**Obs!** Det här steget är valfritt, men rekommenderas för att dra full nytta av Tableau Next.

## Konfigurera generativ AI med Einstein (på engelska)

**Varför:** Aktivera Einstein för att använda generativ AI i Salesforce.

Så här går det till

1. I rutan Snabbsökning i Konfiguration skriver du Einstein Setup och väljer sedan Einstein Setup.
2. Aktivera Aktivera Einstein.

**Obs!** Om du inte hittar Einstein-konfigurationen kontrollerar du att organisationen uppfyller kraven för de generativa AI-funktioner som du tänker använda. Kontakta din Salesforce-kontoansvarige om du behöver mer support.

Läs mer: [Generativ AI med Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm) (på engelska)

## Konfigurera Einstein Förtroendelager (på engelska)

**Varför:** Einstein Förtroendelager upprätthåller sekretess och säkerhet för AI-funktioner.

Så här går det till

1. I rutan Snabbsökning i Konfiguration skriver du `Einstein` och väljer sedan Einstein Förtroendelager. Konfigurationssidan för Förtroendelager har två flikar, en för LLM-datamaskering och en för innehållssäkerhet.
2. Datamaskering är aktiverat som standard. På fliken Datamaskering kan du aktivera datamaskering om det är inaktiverat om du vill att Einstein Förtroendelager ska identifiera och maskera känsliga data. Om du vill veta mer om de olika alternativen för datamaskering kan du läsa innehållet överst på sidan. Enskilda entiteter eller kategorier kan inaktiveras eller aktiveras. Det kan ta några minuter innan ändringarna träder i kraft. Datamaskering är inaktiverat för agenter.

## Aktivera datainsamling och datalagring med generativ AI med Einstein

**Varför:** Krävs för att spara feedback- och granskningsdata.

Så här går det till

1. I rutan Snabbsökning i Konfiguration skriver du `Einstein Audit` och väljer sedan Einstein Audit, Analytics, and Monitoring Setup (Konfiguration av granskning, analys och övervakning i Einstein).
2. Aktivera Audit and Feedback (Granskning och feedback) på sidan Einstein Audit, Analytics, and Monitoring Setup (Konfiguration av granskning, analys och övervakning i Einstein).
3. Välj ett [måldatautrymme](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) (på engelska), där gransknings- och feedbackdata ska lagras.
4. Om du använder den associerade Data Cloud One-anslutningen för att ansluta organisationer till Data Cloud visas bara de datautrymmen som delas med den associerade organisationen.
5. Kontrollera att de [färdiga rapporterna och instrumentpanelerna har installerats och är tillgängliga](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm) (på engelska). Det kan ta några minuter innan konfigurationen är klar.
6. Om du vill skydda åtkomsten till insamlade data som är känsliga läser du [Implementera datastyrningsbehörigheter för gransknings- och feedbackobjekt](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5) (på engelska).

Du kan när som helst inaktivera datainsamling och datalagring. När du inaktiverar datainsamling och datalagring pausas den dataström som samlar in data.

Mer information om generativ AI med Einstein finns i [Aktivera datainsamling och datalagring med generativ AI med Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm) (på engelska).

## Aktivera Agentforce (på engelska)

**Varför:** För att börja bygga, anpassa, testa och starta AI-agenter.

Så här går det till

1. I rutan Snabbsökning i Konfiguration skriver du Agent och väljer sedan Agentforce-agenter. Om Agenter inte visas i konfigurationen kontrollerar du att generativ AI med Einstein är aktiverat för organisationen.

1. Aktivera Agentforce genom att aktivera Agentforce.

## Du är klar!

Grattis! Nu är allt klart för att konfigurera AI-funktionerna i Tableau Next.

_Fortsätt till_ [Steg 4: Aktivera AI-funktionerna i Tableau Next](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_enable_tua_ai.htm)

## Resurser

- [Aktivera generativ AI med Einstein för Tableau Next (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Konfigurera generativ AI med Einstein (på engelska)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Konfigurera Einstein Förtroendelager (på engelska)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Konfigurera granskning och feedback med Einsteins generativa AI (på engelska)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Aktivera Agentforce (på engelska)](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)