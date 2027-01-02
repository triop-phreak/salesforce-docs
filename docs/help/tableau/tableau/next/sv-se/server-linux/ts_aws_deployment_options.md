---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95f76458ac7b9ca3ac0f1a04d15e82cf4fdaf4b9e198c78c043c78eab2a5485e
title: Driftsättningsalternativ för Tableau Server på AWS
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8db5f57f0a3fe6b4d3de2edb5f476a6a43b1f51e5ef023832a164ae2f66e2736
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Driftsättningsalternativ för Tableau Server på AWS

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan självdriftsätta Tableau Server på en Amazon EC2-instans som du etablerar, driftsätta Tableau Server med hjälp av AWS CloudFormation-mallar i Tableau Server på AWS Quick Start eller driftsätta Tableau Server på AWS med hjälp av en AWS CloudFormation-mall på AWS Marketplace. Följande tabell visar skillnaderna mellan varje alternativ.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">AWS självdriftsättning</th><th style="text-align: center;">AWS Quick Start</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Produktionsklar</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>Uppgraderingsbar</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Installera på Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Installera i Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Uppskalning</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Utskalning (lägg till noder)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>Active Directory-stöd</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/redx.png" alt="En röd ikon i form av ett kryss."></td></tr><tr><td>BYOL-licens</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Stöder senaste versionen av Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr></tbody></table>

Var och en av distributionsalternativen beskrivs mer utförligt nedan:

- **Självdriftsätt till en Amazon EC2-instans** – Ger dig mest flexibilitet och alternativ för att anpassa Tableau Server för din miljö. Om du snabbt vill starta ett system använder du i stället erbjudandet Tableau Server på AWS Quick Start eller Tableau Server (BYOL) på AWS Marketplace.
    
    Självdriftsättning av Tableau Server till en Amazon EC2-instans rekommenderas för utvecklings-, test- och produktionsmiljöer som börjar enkelt men kan behöva skalas upp eller skalas ut senare. Du kan uppgradera Tableau Server utan att behöva byta ut din VM.
    
    Mer information om självdriftsättning finns i [Självdriftsätta en enskild Tableau Server på AWS](https://help.tableau.com/v0.0/server-linux/sv-se/ts_aws_single_server.htm). Mer information om att driftsätta i en distribuerad miljö finns i [Självdriftsätta Tableau Server på AWS i en distribuerad miljö](https://help.tableau.com/v0.0/server-linux/sv-se/ts_aws_multiple_server.htm).
- **Tableau Server på AWS Quick Start** – Installerar Tableau Server på en fristående Amazon EC2-instans eller på ett kluster med fristående Amazon EC2-instanser som kör Microsoft Windows Server, CentOS eller Ubuntu Server med hjälp av en AWS CloudFormation-mall. Den här distributionsstrategin låter dig gå live snabbt och begränsar dina totala kostnader.
    
    Tableau Server på AWS Quick Start rekommenderas för utvecklings-, test- och produktionsmiljöer som börjar enkelt men kan behöva skalas upp eller skalas ut senare. Du kan använda din egen licens (BYOL) eller [kontakta försäljningen](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel. Du kan uppgradera Tableau Server utan att behöva byta ut din VM. Mer information om hur du installerar Tableau Server med hjälp av Quick Start finns i [Tableau Server på AWS Quick Start](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    För andra specialiserade Tableau Server på AWS Quick Starts, se:
    
    - [Molnanalysmodernisering på AWS Quick Start: molnanalys från slutpunkt till slutpunkt med Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server på AWS för hälsovård Quick Start: Tableau Server på AWS för HIPAA-arbetsbelastningar](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) på AWS Marketplace** – Installerar en enskild nod-instans av Tableau Server (BYOL) på AWS med bara några klick. Den här lösningen använder sig av AWS CloudFormation-skript som distribuerar Tableau Server vid start för att bättre vara i linje med hur AWS Quick Starts fungerar idag och för att tillse en enhetlig kundupplevelse.
    
    Du kan [kontakta försäljningen](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel eller så kan du köpa en Tableau Server\-licens och aktivera den associerade produktnyckeln efter att Tableau Server är igång på Amazon EC2-instansen. Mer information om AWS Marketplace finns i [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). Tableau Server AWS Marketplace-erbjudanden har följande begränsningar:
    
    - Endast uppskalning (lodrät skalning) för enskild dator.
    - Ingen Active Directory. Endast lokal autentisering. Om du behöver Active Directory-autentisering kan du se [Självdriftsätta en enskild Tableau Server på AWS](https://help.tableau.com/v0.0/server-linux/sv-se/ts_aws_single_server.htm).
    - Kan driftsättas till en specifik uppsättning optimala Amazon EC2-instanstyper och -storlekar.
    - Stöder Windows och Linux.
    - Stöder de senaste versionerna av Tableau.
    - Uppgradera Tableau Server utan att behöva byta ut din VM.

Mer information om licensieringsalternativ för Tableau Server finns i [Licensieringsöversikt](https://help.tableau.com/v0.0/server-linux/sv-se/license_server_overview.htm).