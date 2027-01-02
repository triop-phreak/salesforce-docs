---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db3e9572ac45de2738c1b537ebfb578e18e9ae1a22c2246618e53bff4840b3ab
title: Installera TSM
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/setup.md
canonical_url: https://help.tableau.com/current/server/sv-se/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c0dd09368dc46282aad6f55514c3cdfef82852f75abe81dd26692149f9570ea
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Installera TSM

Detta ämne guidar dig genom processen för att installera Tableau Server Tableau Services Manager (TSM).

**Viktigt:** Installera inte en betaversion av Tableau Server i din produktionsmiljö. Du bör inte heller återställa en produktionsinstallation Tableau Server med hjälp av en säkerhetskopia av en betaversion.

## Förutsättningar

Läs [Innan du installerar …](https://help.tableau.com/current/server/sv-se/requ.htm) Innan du går vidare.

## Köra inställning

När du har hämtat installationsfilen för Tableau Server följer du instruktionerna nedan för att installera servern.

**Viktigt:** Installera inte en betaversion av Tableau Server i din produktionsmiljö. Du bör inte heller återställa en produktionsinstallation Tableau Server med hjälp av en säkerhetskopia av en betaversion.

1. Logga in som en användare med administratörsåtkomst till den dator där du vill installera Tableau Server och dubbelklicka på installationsfilen.
2. Slutför konfigurationen och installera programmet genom att följa anvisningarna på skärmen.
    
    ![Bild från konfigurationen som visar hur du kan ändra filsökvägen](/tableau/current/sv-se/server/sv-se/Img/tsm-install-path.png)
    
    Standardsökvägen för installationen är `C:\Program Files\Tableau\Tableau Server\<version>`. Installationsprogrammet visar installationsvägen utan versionen, så här: `C:\Program Files\Tableau\Tableau Server`. Du kan välja en annan plats, även en annan enhet, antingen genom att bläddra fram till dess sökväg eller skriva in den. Tänk på att om du bläddrar till en plats läggs installationsprogrammet `\Tableau Server` till i slutet av sökvägen. Du kan ta bort detta om det inte är den plats du vill ha.
    
    Om du uppgraderar från Tableau Server version 2018.1 eller tidigare och Tableau installerades till en icke-standardplats, måste du ange platsen för din befintliga version. Uppgraderingsstegen varierar beroende på din målversion och installationsplats. Se [Översikt över uppgradering av Tableau Server](https://help.tableau.com/current/server/sv-se/upgrade.htm) för information om hur du väljer dina uppgraderingssteg.
    
    **Obs!** Klicka på Tillåt åtkomst om du så uppmanas av Windows Defender-brandväggen. Du kan behöva göra detta flera gånger för att installationen ska slutföras.
3. Klicka på Nästa.
    
    ![Bild från konfigurationen som visar hur du kan ändra installationstyp](/tableau/current/sv-se/server/sv-se/Img/tsm-install-type.png)
    
    På sidan Serverinstallationstyp kan du ange huruvida du installerar den första noden av en serverinstallation eller ytterligare noder i en installation med flera noder. Du behöver inte ändra detta från standardinställningen (Skapa en ny Tableau Server-installation) såvida du inte gör en installation av Tableau Server på flera noder. Information om hur man gör distribuerade installationer av Tableau Server finns i [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server/sv-se/install_additional_nodes.htm).
4. Klicka på Nästa.
    
    **Viktig:** Den här skärmen visas inte längre från och med version 2025.1.0. ATR-tjänsten används som standard. Om du vill använda den äldre licensieringstjänsten måste du installera Tableau Server från kommandoraden med hjälp av `ACTIVATIONSERVICE`\-växeln för att ange alternativet som inte är standard. Mer information finns i [Installera växlar och egenskaper för Tableau Server](https://help.tableau.com/current/server/sv-se/silent_installer_flags.htm).
    
    ![Bild från konfigurationen som visar hur du kan ändra installationstyp](/tableau/current/sv-se/server/sv-se/Img/tsm-install-activation-type.png)
    
    På sidan Typ av produktaktivering väljer du om du vill använda ATR-tjänsten för att aktivera (standard) och klickar Tableau Serversedan på Installera. Mer information om ATR-tjänsten finns i [Aktivera Tableau Server med ATR-tjänsten (auktorisering att köra)](https://help.tableau.com/current/server/sv-se/atr_service.htm).
5. Klicka på Slutför när installationen är klar. Installationsprogrammet öppnar sedan webbsidan för TSM-konfiguration på den dator där du installerar Tableau Server.
    
    Om du behöver stödja tecken som inte är Latin-1-uppsättningen installerar du Windows språkpaket via Kontrollpanelen > Regionala och språkalternativ. Språkpaketen måste installeras på den initiala servern liksom eventuella ytterligare noder.

### Installera Tableau Server

1. Öppna en kommandotolk som en användare med administratörsåtkomst till den dator där du vill installera Tableau Server.
2. Hämta installationsprogrammet från sidan [Nedladdningar för Tableau Server](https://www.tableau.com/sv-se/support/releases/server/).
3. Gå till katalogen dit du kopierade installationsprogrammet.
4. Kör installationsprogrammet från kommandoraden med egenskaperna `/silent flag` (kör obevakat och tyst utan UI-meddelanden), `ACCEPTEULA` (acceptera slutanvändarlicensavtalet) och `ACTIVATIONSERVICE` (använd server-ATR för att aktivera Tableau Server):
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **Obs!** Det finns ett antal olika installationsalternativ som du kan ange under CLI-installationen, till exempel för att ändra installations- och loggningsvägar, eller för att ange TSM-styrenhetens port. För en fullständig lista över växlar som du kan ange under CLI-installation, se [Installera växlar och egenskaper för Tableau Server](https://help.tableau.com/current/server/sv-se/silent_installer_flags.htm).
5. Stäng kommandofönstret och öppna ett nytt och bekräfta sedan att TSM är installerad och kör:
    
    tsm status -v
    
    Statusen kommer att vara `STOPPED` men de tsm-specifika processerna kommer att köras:
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Konfigurera Tableau Server med en proxy för vidarebefordran

Om organisationen använder en lösning med en proxy för vidarebefordran för att komma ut på internet konfigurerar du Tableau Server att använda den proxyservern. Tableau Server måste komma åt internet för att få kartdata och för att licensieringen ska fungera.

Vi rekommenderar att du konfigurerar Tableau Server för en proxylösning för vidarebefordran vid den här punkten i installationsprocessen. Se [Konfigurera Tableau Server på Windows för att fungera med en proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/proxy.htm#Configure4-win-forward-proxy).

## Nästa steg

- [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server/sv-se/activate.htm)