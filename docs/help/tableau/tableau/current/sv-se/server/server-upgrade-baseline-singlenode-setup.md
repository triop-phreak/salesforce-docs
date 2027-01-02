---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92b9f6abfcd3160bfbcbce39cbad020acf053abf621b0fbb45d0f8a7629e783d
title: Uppgradera en enskild server -- Kör installationsprogrammet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b1fe494aa7fccb0f9543b09e3391401788187cd487629d76cf391f078568c3e
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradera en enskild server -- Kör installationsprogrammet

## Kör installationsprogrammet

Följ de här stegen för att uppgradera en enkelnodsinstallation av Tableau Server.

1. Logga in på datorn med ett konto som är medlem i den lokala administratörsgruppen.
    
    **Obs!** Om Tableau Server använder Active Directory/LDAP för autentisering måste du använda ett domänkonto när du loggar in. Att använda ett lokalt administratörskonto kommer att resultera i fel när uppgraderingsskriptet körs.
2. Navigera till mappen där du kopierade installationsprogrammet för Tableau Server och kör det.
3. Installationsprogrammet kontrollerar systemresurserna för att bekräfta att datorn uppfyller minimikraven och rekommendationerna.
4. Installationsprogrammet visar platsen för din befintliga version och installerar den nya versionen sida vid sida på samma plats. Du kan inte ändra platsen.
5. När installationen är klar anger den sista sidan i installationsprogrammet att uppgraderingen ännu inte är slutförd. Du måste köra ett uppgraderingsskript `upgrade-tsm` för att slutföra uppgraderingen.. Om Tableau Server körs kommer skriptet att meddela dig och erbjuda dig att stoppa det. Tableau Server måste stoppas för att slutföra uppgraderingen.
    
    **Obs!** Om uppgraderingsskriptet misslyckas visas information om felet i kommandofönstret och du kan köra skriptet igen för att försöka uppgradera igen. Skriptet startar om när det inte slutförs ordentligt. Detta sparar tid och är ett bra första steg om din uppgradering inte slutförs. Mer information finns i [Uppgraderingen misslyckas](https://help.tableau.com/current/server/sv-se/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    Kör uppgraderingsskriptet på ett av två sätt.
    
    - Från installationsprogrammet:
        
        1. Välj Starta uppgraderingsskriptet automatiskt och klicka på OK:
            
            ![En dialogruta som anger att uppgraderingen av Tableau Server fortfarande pågår.](/tableau/current/sv-se/server/sv-se/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Ett kommandofönster öppnas för skriptet. Eftersom du är inloggad som användare med lokala användarrättigheter körs skriptet med dina autentiseringsuppgifter. Ange ditt lösenord om du tillfrågas.
        
        Om du klickar på OK stängs dialogrutan Installera program. Om du har avmarkerat alternativet att starta uppgraderingsskriptet automatiskt måste du köra skriptet manuellt från kommandoraden.
    - På kommandoraden:
        
        1. Öppna en kommandotolk som administratör på den initiala noden.
            
            Du måste öppna ett nytt kommandofönster eftersom installationsprogrammet uppdaterar sökvägen för den nya installationen.
        2. Navigera till mappen med skript för den nya installationen.
            
            Som standard:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Kör uppgraderingsskriptet:
            
            `upgrade-tsm`
            
            Eftersom du är inloggad som användare med lokala användarrättigheter körs skriptet med dina autentiseringsuppgifter. Ange ditt lösenord om du tillfrågas. Du kan ange en annan användare och ett annat lösenord när du kör skriptet med alternativen `--username` och `--password`.
            
            Om du vill se alla alternativ för skriptet `upgrade-tsm` använder du alternativet `-h`:  
            `upgrade-tsm -h`
6. Starta Tableau Server. Du kan göra detta från webbgränssnittet för TSM eller från en kommandotolk.
    
    - Klicka på Tableau Server har avbrutits i TSM och därefter Starta Tableau Server:
        
        ![En listrutemeny med alternativet Starta Tableau Server valt.](/tableau/current/sv-se/server/sv-se/Img/tsm-ui-start-server.png)
    - Från en kommandotolk:
        
        1. Öppna en ny kommandotolk som administratör.
        2. Ange detta kommando:
            
            `tsm start`
            
            Om du får ett fel om att kommandot inte känns igen stänger du alla kommandofönster och öppnar sedan en kommandotolk som administratör.
7. Uppgraderingsprocessen lämnar dina befintliga mappar på plats. Du kan identifiera dessa med hjälp av versionskoden. Exempel:
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

Fortsätt till [Verifiera Tableau Server-uppdatering](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-verify-ug.htm).