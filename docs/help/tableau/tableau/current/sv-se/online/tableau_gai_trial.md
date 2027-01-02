---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71e173d7749a913b5bcc45f300d4e64fb3af83aafc88b756588d75612873024c
title: Testa Tableau Agent i Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/sv-se/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6eb4367dfada5052fe5c3b86040f3ebccc878f8d3e27455b26e06216fdd68afb
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Testa Tableau Agent i Pulse

**Obs!** Enhanced Q&A (Upptäck) har bytt namn till Tableau Agent i Pulse.Funktionerna förblir desamma.Det är bara namnet som har ändrats.Du kommer att se namnbytet i kommande versioner.

Prova AI är en 60-dagars provversion av utvalda Tableau Agent-funktioner för befintliga Tableau Cloud-platser.Tableau Agent i Pulse ingår i den här provversionen.Med Tableau Agent i Pulse har användarna ett konversationsbaserat sätt att utforska grupper med mätvärden och få insikter.Det finns ingen gräns för hur många frågor användarna kan ställa under provversionen.Mer information om Tableau Agent i Pulse finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm).

Utanför provversionen kräver Tableau Agent i Pulse en Tableau+-licens.När provversion har upphört kan du kontakta din säljare för att köpa en Tableau+-licens och ge användarna fortsatt åtkomst.

Prova AI är det enda sättet att testa Tableau Agent i Pulse på en befintlig Tableau-plats.Prova AI ger inte tillgång till andra AI i Tableau-funktioner, som Tableau Agent i webbredigering eller Tableau Agent på instrumentpaneler.Det enda sättet att testa de här AI i Tableau-funktionerna är med en provversion för en ny Tableau Cloud-plats.Det finns inget sätt att testa de här funktionerna på en befintlig Tableau-plats.Mer information finns i [Aktivera AI i Tableau med en Tableau Cloud-provversion för en ny plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#GenAI_trial).

De två ytterligare AI i Tableau-funktionerna för Tableau Pulse är insiktssammanfattningar och semantisk matchning när man ställer frågor.De här funktionerna är tillgängliga utan Tableau+-licens, så du behöver inte Prova AI för att aktivera dem.

## Så här skyddar AI i Tableau dina data

Tableau Agent i Pulse bygger på Salesforces Einstein Förtroendelager, som håller dina data säkra.Dessutom använder Tableau Agent i Pulse Azure OpenAI för att säkerställa datalagring och geoscaling.Einstein Förtroendelager detekterar känsliga data, som identitetsuppgifter (PII), och maskerar automatiskt den informationen innan promptar skickas till den stora språkmodellen (LLM).Dina data sparas inte av LLM-leverantören och används inte för att träna LLM.Mer information om hur AI i Tableau skyddar dina data finns i [AI i Tableau och dataanvändning](https://help.tableau.com/current/tableau/sv-se/tableau_gai_data.htm), [AI i Tableau och förtroende](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm) och [AI i Tableau och Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm).

Einstein Förtroendelager samlar in data om promptar, svar och feedback.Den här informationen lagras på ett säkert sätt i Salesforce Data 360 i granskningssyfte, men delas inte med LLM-leverantören.Mer information om data som Einstein Förtroendelager samlar in finns i [Om generativ AI-granskning och feedbackdata](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5).

## Starta din provversion av Tableau Agent i Pulse

Kontrollera att Tableau Pulse har konfigurerats på platsen innan du inleder provversionen.Mer information om hur du aktiverar Tableau Pulse finns i [Konfigurera din plats för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm).

Det finns inget sätt att pausa provversionen när den har inletts.Provversionen fortsätter att köras även om du inaktiverar Tableau Agent i Pulse eller inaktiverar Tableau Pulse helt.

1. Välj Inställningar i Tableau Cloud-navigeringspanelen.
2. Under AI i Tableau > Prova AI väljer du Skaffa kostnadsfri provversion.När du aktiverar provversionen aktiveras samtidigt Tableau Agent i Pulse och Tableau Agent i Tableau Prep för platsen.Mer information om Tableau Agent i Tableau Prep finns i [Komma igång med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm#launch-tableau-agent).
3. Välj Spara högst upp på inställningssidan.

Det krävs ingen ytterligare konfiguration för provversionen.AI i Tableau drivs av generativ AI med Einstein i Salesforce, men du behöver inte ansluta Tableau-platsen till Salesforce under provversionen.Provversionen ansluter automatiskt till en delad Salesforce-organisation, vilket är samma metod som driver insiktssammanfattningar i Tableau Pulse.

### Nästa steg när provversionen har upphört

Användarna förlorar åtkomsten till Tableau Agent i Pulse när provversionen upphör.Om användarna interagerar med gamla e-postsammanfattningar som har länkar till Tableau Agent i Pulse kommer de länkarna inte längre att öppna Tableau Agent i Pulse-upplevelsen.När Tableau Agent i Pulse besvarar en fråga under provversionen skapar den automatiskt mätvärden och föreslår att användarna följer de mätvärdena.Användarna behåller åtkomsten till alla mätvärden som skapas under provversionen.

Du kan köpa en Tableau+-licens för att ge användarna fortsatt tillgång till Tableau Agent i Pulse.Om du köper en Tableau+-licens får du en dedikerad Salesforce-organisation för att driva Tableau Agent i Pulse.I samband med det ansluts din Tableau-plats till den dedikerade Salesforce-organisationen.Mer information om hur du konfigurerar din Salesforce-organisation och ansluter den till Tableau efter provversionen finns i [Konfigurera Tableau Cloud-platser för AI](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Begränsa provversionen till specifika användargrupper (valfritt)

Som standard är Tableau Agent i Pulse tillgänglig för alla användare på din plats.Om du bara vill att vissa av användarna ska kunna testa Tableau Agent i Pulse begränsar du åtkomsten till specifika användargrupper.

1. Välj Inställningar i Tableau Cloud-navigeringspanelen.
2. Under AI i Tableau > AI-inställningar efter funktion väljer du menyn Åtgärder (...) för Tableau Agent i Pulse: Hitta djupare insikter med konversationsbaserad analys.
3. Välj Användaråtkomst.
4. Välj de användargrupper som du vill begränsa åtkomsten till och välj sedan Använd.
5. Välj Spara högst upp på inställningssidan.

## Introducera användarna

Se till att användarna följer mätvärden som de kan utforska och hjälp dem att förstå vilka typer av frågor de kan ställa för att de ska få ut mesta möjliga av Tableau Agent i Pulse.

- Mer information om hur du skapar mätvärdesdefinitioner och mätvärden finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).
- Mer information om hur du lägger till följare för mätvärden finns i [Hantera följare](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Manage).
- Mer information om hur du kommer åt Tableau Agent i Pulse finns i [Utforska grupper av mätvärden med Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#Explore).
- Mer information om typerna av frågor som Tableau Agent i Pulse kan besvara finns i [Exempelfrågor för Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#example-questions).