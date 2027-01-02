---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16e1150b91652eb395fb837eb38165532fd2c88d3073151806ab47da67bab58b
title: Driftsättningsalternativ för Tableau Server på Microsoft Azure
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5337097dd988f22141b2a509c7138dd2bcc5ddc15a6d015a165946cd618fa110
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Driftsättningsalternativ för Tableau Server på Microsoft Azure

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Det går att driftsätta Tableau Server på Microsoft Azure genom självdriftsättning, att använda Azure-snabbstart för driftsättning på enskilda virtuella datorer med Linux eller via en förkonfigurerad driftsättning på en Azure Marketplace VM. Följande tabell visar skillnaderna mellan varje alternativ.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Autodriftsättning av Azure VM</th><th style="text-align: center;">Azure-snabbstart</th><th style="text-align: center;">Azure Marketplace VM</th></tr><tr><td>Produktionsklar</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>Uppgradera Tableau utan att byta ut den virtuella datorn</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>Installera på Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>Installera i Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Uppskalning</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Utskalning (lägg till noder)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>Active Directory-stöd</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>BYOL-licens</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr></tbody></table>

Var och en av distributionsalternativen beskrivs mer utförligt nedan:

- **Självdriftsätt till Azure VM** – det mest flexibla sättet att anpassa Tableau Server med din miljö. Om du ska använda ett system under en kortare tid (t.ex. vid tester eller utvärderingar) använder du Tableau Server på Azure Marketplace VM i stället.
    
    Självdriftsättning av Tableau Server till en Azure VM rekommenderas för utveckling, testning och produktionsmiljöer som inte är så avancerade till en början, men som kan behöva skalas upp längre fram.
    
    Mer information om självdriftsättning finns i [Självdriftsätt en enskild Tableau Server på Microsoft Azure](https://help.tableau.com/current/server-linux/sv-se/ts_azure_single_server.htm). Mer information om driftsättning i distribuerade miljöer finns i [Självdriftsätt Tableau Server i Microsoft Azure i en distribuerad miljö](https://help.tableau.com/current/server-linux/sv-se/ts_azure_multiple_server.htm).
- **Tableau Server på Azure-snabbstart** – installerar Tableau Server med en Azure Resource Manager-mall på en fristående Azure VM som kör CentOS, Redhat Enterprise Linux (RHEL) eller Ubuntu Server med alla obligatoriska infrastruktursdelar. Den här distributionsstrategin låter dig gå live snabbt och begränsar dina totala kostnader.
    
    Tableau Server med Azure-snabbstart rekommenderas för utveckling, testning och produktionsmiljöer som inte är så avancerade till en början, men som kan behöva upp- eller utskalning längre fram. Du kan använda din egen licens (BYOL) eller [kontakta försäljningen](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel. Du kan uppgradera Tableau Server utan att behöva byta ut din VM. Mer information om installation av Tableau Server med snabbstart finns i [Tableau Server Linux – enskild nod](https://azure.microsoft.com/sv-se/resources/templates/tableau-server-single-node/) på Microsoft-webbplatsen.
- **Azure Marketplace VM** – ett av de snabbaste sätten att komma igång med Tableau Server på Microsoft Azure baserat på en förkonfigurerad serverbild är via Azure Marketplace. Med det här alternativet installerar du Tableau Server på en Azure VM som kör Windows. Tableau Server i Azure Marketplace är enbart tillgänglig för BYOL-modeller (Bring Your Own License). När Tableau Server har kommit igång på Azure VM kan du köpa en Tableau Server\-licens och aktivera den tillhörande produktnyckeln. Virtuella Tableau Server Azure Marketplace-datorer rekommenderas för snabbtester och för POC-miljöer (Proof Of Concept).
    
    Så här installerar du Azure Marketplace VM:
    
    1. Gå till Azure Portal Marketplace och sök efter Tableau Server.
    2. Markera Tableau Server och ”skapa” bilden.
    3. Ange prenumerationsuppgifterna och välj en resursgrupp och driftsättningsplats.
    4. Välj storlek på den virtuella datorn.
    5. Konfigurera valfria funktioner som disktyp, lagringskonto, undernät m.m.
    6. Validera serverkonfigurationen.
    7. Driftsätt Tableau Server.

Mer information om licensieringsalternativ för Tableau Server finns i [Licensieringsöversikt](https://help.tableau.com/current/server-linux/sv-se/license_server_overview.htm).