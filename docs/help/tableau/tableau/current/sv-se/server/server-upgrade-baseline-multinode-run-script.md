---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23c86a01939ddcac8ca1f9aebd0474d3233915dcb47a6570d7af9113df9afe28
title: Uppgradering av flera noder -- Kör uppgraderingsskript
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 628f8e3df30a0f1aeeaebc306044f3aed7487d94a6ce67d32fb0292edfdb4786
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradering av flera noder -- Kör uppgraderingsskript

**Viktigt:** I miljöer där Active Directory-autentisering används måste det konto som kör uppgraderingsskriptet vara en domänanvändare. Användaren ska dessutom vara medlem i den lokala administratörsgruppen på den ursprungliga noden. Om skriptet körs med ett lokalt konto som inte ingår i domänen orsakar det ett kommunikationsfel i Active Directory.

## Kör uppgraderingsskript

1. När du har installerat den nya versionen på _varje nod i klustret_ ska du köra uppgraderingsskriptet på den ursprungliga noden. Om Tableau Server körs kommer skriptet att meddela dig och erbjuda dig att stoppa det. Tableau Server måste stoppas för att kunna köra uppgraderingen.
    
    Om den sista installationsskärmen fortfarande är öppen kan du välja Starta uppgraderingsskriptet automatiskt och ett kommandofönster öppnas för att köra skriptet. Alternativt kan du köra skriptet direkt från en kommandotolk.
    
    **Obs!** Om uppgraderingsskriptet misslyckas visas information om felet i kommandofönstret och du kan köra skriptet igen för att försöka uppgradera igen. Skriptet startar om när det inte slutförs ordentligt. Detta sparar tid och är ett bra första steg om din uppgradering inte slutförs. Mer information finns i [Uppgraderingen misslyckas](https://help.tableau.com/current/server/sv-se/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - Så här kör du uppgraderingsskriptet från installationsprogrammet:
        
        1. Välj Starta uppgraderingsskriptet automatiskt och klicka på OK:
            
            ![En dialogruta som anger att uppgraderingen av Tableau Server fortfarande pågår.](/tableau/current/sv-se/server/sv-se/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Ett kommandofönster öppnas för skriptet. Eftersom du är inloggad som användare med lokala användarrättigheter körs skriptet med dina autentiseringsuppgifter. Ange ditt lösenord om du tillfrågas.
        
        Om du klickar på OK stängs dialogrutan Installera program. Om du har avmarkerat alternativet att starta uppgraderingsskriptet automatiskt måste du köra skriptet manuellt från kommandoraden.
    - Så här kör du uppgraderingsskriptet från en kommandotolk:
        
        1. Öppna en kommandotolk som administratör.
            
            Du måste öppna ett nytt kommandofönster eftersom installationsprogrammet uppdaterar sökvägen för den nya installationen.
        2. Navigera till skriptkatalogen för den nya versionen som du just installerat.
            
            Som standard:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Kör uppgraderingsskriptet:
            
            `upgrade-tsm`
            
            Eftersom du är inloggad som användare med lokala användarrättigheter körs skriptet med dina autentiseringsuppgifter. Ange ditt lösenord om du tillfrågas. Du kan ange en annan användare och ett annat lösenord genom att använda `--username` och `--password`.
            
            Om du vill se alla alternativ för skriptet upgrade-tsm (uppgradera TSM) använder du alternativet `-h`
            
            `upgrade-tsm -h`
        
        Uppgraderingsskriptet kommer att ta en del tid att slutföra.
2. tarta Tableau Server när uppgraderingsskriptet är slutfört. Du kan göra detta från webbgränssnittet för TSM eller från en kommandotolk.
    
    - Klicka på Tableau Server har avbrutits i TSM och därefter Starta Tableau Server:
        
        ![En listrutemeny med alternativet Starta Tableau Server valt.](/tableau/current/sv-se/server/sv-se/Img/tsm-ui-start-server.png)
    - Från en kommandotolk:
        
        1. Öppna en ny kommandotolk som administratör.
        2. Ange detta kommando:
            
            `tsm start`

Fortsätt till [Verifiera Tableau Server-uppdatering](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-verify-ug.htm).