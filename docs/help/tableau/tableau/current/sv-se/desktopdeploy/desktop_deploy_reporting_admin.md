---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40dcdf702db9267b0068ff5d3bf8d68456411b6b95e323808baa5d836782a60a
title: Hantera Tableau Desktop-licensanvändning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_reporting_admin.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaa20c1246851e8b5522236d39e50708db0675307fd4997ebc59dc2a06e05ff0
description: Configure Tableau Desktop license usage reporting to send data to Tableau Server.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera Tableau Desktop-licensanvändning

Konfigurera rapporteringen av Tableau Desktop\-licensanvändning för att samla in användningsinformation från enskilda instanser av Tableau Desktop och skicka informationen till en instans av Tableau Server som du anger. Du kan använda den insamlade informationen för att hjälpa dig hantera Tableau Desktop\-licenserna i din organisation. Information om hur du spårar användningen av Server-licenser finns i [Visa Server-licenser](https://help.tableau.com/current/server/sv-se/view_licenses.htm) i Tableau Server-hjälpen.

Tableau tillhandahåller följande verktyg för att hjälpa dig att spåra och hantera licensiering och användning i din organisation.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Verktyg</td><td>Beskrivning</td></tr><tr><td>Kundportal</td><td><p>På sidan <a href="http://customer.tableau.com/" target="_blank">Kundportal</a> på Tableaus webbplats kan du köpa, hantera och visa registreringsinformation för produktnycklar som tilldelats till dina användare. Du kan hantera ditt Tableau-konto på uppdrag av din organisation, ladda ner <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-installationspaket samt öppna och hantera aktuella och tidigare fallinteraktioner med Tableaus tekniska supportteam.</p><p>Portalen tillhandahåller inte detaljerade användningsdata. Du kan emellertid avgöra vem som har installerat Tableau-installationer i din organisation enligt de användarregistreringsposter som finns tillgängliga i portalen.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-rapportering</td><td><p>För <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (version 10.0 och senare) kan du konfigurera <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-rapportering för att rapportera användningsinformation till en instans av Tableau Server som körs i din organisation. Denna funktion är endast för kunder som använder produktnycklar och inte för kunder som använder <span class="mc-variable Variables.IBA_lowercase variable">inloggningsbaserad licenshantering</span>.</p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-rapportering samlar in användningsinformation från enskilda instanser av <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och skickar informationen till Tableau Server, där du kan använda administrativa vyer för att spåra och rapportera om användning.</p><p>Genom att konfigurera <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> att rapportera användningsinformation kan du också validera att de registreringspar för produktnyckel som visas i portalen matchar de aktiverade <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-användarparen i din organisation. Du hittar mer information i <a href="#enable" class="xref">Aktivera och konfigurera Tableau Desktop-rapportering</a>. Information om hur du spårar användningen av Server-licenser finns i <a href="https://help.tableau.com/current/server/sv-se/view_licenses.htm" target="_blank">Visa Server-licenser</a> i Tableau Server-hjälpen.</p></td></tr><tr><td>Stöd för virtuella datorer</td><td><p>Du kan konfigurera <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (version 10.5 och senare) för att automatiskt inaktivera en licens efter en förutbestämd tidsperiod. Den här funktionen är avsedd att stödja organisationer som använder icke-beständiga virtuella datorer som kan återvinnas ofta, vilket orsakar en ny aktiveringsförfrågan.</p><p>När du konfigurerar dina <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-instanser för automatiska aktiveringsreturer kommer, om en virtuell dator&nbsp;återvinns eller en dator avbildas på nytt, alla aktiverade licenser eller <span class="mc-variable Variables.IBA_lowercase variable">inloggningsbaserad licenshantering</span>-leasingavtal på den virtuella datorn&nbsp;eller datorn automatiskt att returneras efter en förinställd tidsperiod, vilket ger dig möjlighet att aktivera en annan dator.</p><p>För information om hur du konfigurerar stöd för virtuella datorer, se <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_license_deactivate.htm" class="xref">Konfigurera stöd för virtuell dator</a></p></td></tr><tr><td>Användningsrapport för inloggningsbaserad licens</td><td><p>Du kan visa inloggningsbaserad licensanvändning för <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> eller Tableau Server. Rapporten visar aktiveringar, skaparplatser som används, skaparplatser som inte används och när en skaparplats senast användes. Mer information om hur du aktiverar inloggningsbaserad licenshantering finns i <a href="https://help.tableau.com/current/server/sv-se/license_lblm.htm" target="_blank">Inloggningsbaserad licenshantering</a>.</p></td></tr></tbody></table>

## Aktivera och konfigurera Tableau Desktop\-rapportering

Tableau Desktop\-rapportering är som standard inaktiverat. För att använda funktionen måste du göra följande:

1. Aktivera rapportering på Tableau Server.
2. Konfigurera Tableau Desktop\-installationer för att rapportera till en eller flera instanser av Tableau Server.

### Steg 1: Aktivera rapportering på Tableau Server

En TSM-administratör för Tableau Server kan aktivera rapportering med TSM-webbgränssnittet eller från en kommandorad via TSM CLI. Du behöver bara göra detta med hjälp av en av procedurerna som anges nedan.

#### Använd webbgränssnittet för TSM

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server/sv-se/sign_in_tsm.htm) i hjälpavsnittet för Server.
2. Klicka på Aviseringar på fliken Konfiguration och sedan klicka på Händelser.
3. Under **Övervakning av serverns hälsa** väljer du rutan **Aktivera licensrapportering för Tableau Desktop**. Detta konfigurerar Tableau Server för skrivbordsrapportering.
4. Klicka på Spara väntande ändringar när du har angett konfigurationsinformationen.
5. Klicka på Väntande ändringar längst upp på sidan:
    
    ![Ett Tableau Server Manager-verktygsfält som indikerar att det finns väntande ändringar.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/tsm-ui-pending-changes-btn.png)
6. Klicka på Tillämpa ändringarna och starta om.

#### Använd TSM CLI

För att aktivera rapportering på Tableau Server, använd följande `tsm`\-kommandon på varje Tableau Server-instans som Tableau Desktop kommer att rapportera till:

tsm configuration set -k features.DesktopReporting -v true 
tsm pending-changes apply 
tsm restart

För mer information om hur du använder `tsm`, se [tsm-kommandoradsreferens](https://help.tableau.com/current/server-linux/sv-se/tsm.htm) i Tableau Server-hjälpavsnittet.

### Steg 2: Konfigurera skrivbord för rapportering

Du kan konfigurera Tableau Desktop för att rapportera licensinformation på ett av två sätt:

**Under installation eller ominstallation (endast Windows)**

- För Tableau-installationer på Windows-datorer kan du använda installationskommandots egenskaper för att ange en instans av Tableau Server att rapportera till och ställa in ett annat frekvensintervall för rapportering.
- Egenskapen `REPORTINGSERVER` anger en eller flera Tableau Server-instanser där information om licensrapportering skickas. För att ange en instans av Tableau Server, använd den URL som du normalt skulle använda för att ansluta till servern, inklusive porten, om denna inte är standardporten 80.
    
    Om Tableau Server använder SSL måste du tillföra prefixet `https://` till webbadressen, i annat fall använd `http://`.
- `SCHEDULEREPORTINTERVAL`\-egenskapen ställer in intervallet i sekunder som Tableau kommer att använda för rapportering till servern eller servrarna.

**Exempel**

Följande kommando installerar Tableau Desktop och konfigurerar det till att rapportera till två Tableau Server-instanser till rapporteringsintervallet 2 timmar.

En (1) instans (`http://mytableau`) använder standardporten och använder inte SSL. Den andra instansen (`https://mytableau02`) använder SSL och standardport 443.

tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 SCHEDULEREPORTINTERVAL=7200 REPORTINGSERVER="https://mytableau02,http://mytableau"

För mer information om att använda kommandoradsegenskaper, se [Installera från kommandoraden](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm).

**Efter installation**

- Lägg till en Windows-registreringsnyckel (`ReportingServer`) eller ett `.plist`\-Mac-filvärde (`com.tableau.ReportingServer.plist`) med adressen till en eller flera Tableau Server-instanser dit du vill skicka licensinformationen.
- Du kan konfigurera Tableau Desktop\-instansen för att skicka rapporteringsinformation till upp till sex olika servrar. Du kan också redigera registret eller .plist-filen för att ange ett icke-standards intervall för rapporteringsfrekvens.
    
    För mer information, se [Aktivera Tableau Desktop-rapportering efter installation](#update) i detta ämne.

Om du uppdaterar registret eller .plist-filen efter att Tableau Desktop har installerats måste du starta om Tableau Desktop för att ändringarna ska träda i kraft.

## Aktivera Tableau Desktop\-rapportering efter installation

Om din organisation redan har driftsatt Tableau Desktop och vill använda Desktop-rapportering, måste du uppdatera registernyckeln eller `.plist`\-filvärdet på varje dator där Tableau Desktop finns installerat.

### Windows

1. Säkerhetskopiera registerfilen som administratör på datorn som kör Tableau Desktop innan du gör några ändringar i filen.
2. Öppna registereditorn och expandera `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`. Redigera sedan registret för att skapa en ny nyckel kallad `ReportingServer` med följande värden:
    
    - **Namn**: Lägg till ett strängvärde med namnet `Server`.
    - **Data**: Lägg till webbadressen eller webbadresserna till de Tableau Server-instanser som Tableau Desktop\-instansen kommer att skicka rapporteringsdata till. Inkludera protokollet (`http` eller `https`) och portnumret vid behov. Separera flera adresser med ett kommatecken (,). Du kan inkludera upp till sex adresser. Alla adresser efter den sjätte ignoreras.
        
        Till exempel instruerar följande `Server`\-värde Tableau Desktop att rapportera till två Tableau Server-instanser: Det första värdet, `https://mytableau02`, är konfigurerat för SSL och lyssnar till standardport 443. Det andra värdet, `http://mytableau`, använder inte SSL och lyssnar till standardporten 80.
        
        `https://mytableau02,http://mytableau`
    - **Namn**: Lägg till ett strängvärde med namnet `ScheduleReportInterval`.
    - **Data**: Lägg till det intervall, i sekunder, då du vill att Tableau Desktop ska rapportera till servern.
        
        Ett `ScheduleReportInterval`\-värde på `14400` konfigurerar till exempel Tableau Desktop att rapportera var fjärde timme.
    
    Bilden nedan visar hur `Server`\- och `ScheduleReportInterval`\-nycklarna ser ut i registereditorn.

![Nycklarna för Server och ScheduleReportInterval i registereditorn.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/license_reporting_server.png)

4. Starta om Tableau så att ändringen börjar gälla.

### Mac

#### Uppdatera .plist-filen från /Library/Preferences

1. Säkerhetskopiera `.plist`\-filen innan du gör några ändringar i den.
2. Gör `/Library/Preferences`\-platsen synlig genom att köra följande kommando:
    
    `defaults write com.apple.finder AppleShowAllFiles YES`
3. Skapa en `com.tableau.ReportingServer.plist`\-fil i `/Library/Preferences` med en `Server`\-nyckel inställd på adressen till den server som du vill att Tableau Desktop\-instansen ska rapportera till, och en `scheduleReportInterval`\-nyckel inställd på den frekvens i sekunder då Tableau Desktop ska rapportera till servrarna.
    
    **Exempel**:
    
    En `.plist`\-fil som är konfigurerad att skicka information var fjärde timme till två servrar, `https://mytableau02` och `http://mytableau`.
    
    <?xml version="1.0" encoding="UTF-8"?>
    <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
    <plist version="1.0">
      <dict>
        <key>Server</key>
        <string>https://mytableau02,http://mytableau</string>
        <key>scheduleReportInterval</key>
        <string>14400</string>
      </dict>
    </plist>
4. Starta om Tableau så att ändringen börjar gälla.

#### Uppdatera .plist-filen från kommandoraden

1. Säkerhetskopiera `.plist`\-filen innan du gör några ändringar i den.
2. Öppna en terminalprompt som administratör och använd följande kommandon för att ställa in adressen till servern som du vill att Tableau Desktop\-instansen ska rapportera till, och en `scheduleReportInterval`\-sträng för att ställa in den frekvens i sekunder då Tableau Desktop ska rapportera till servrarna.
    
    **Exempel**:
    
    Skicka information var fjärde timme till två servrar, `https://mytableau02` och `http://mytableau`:
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer Server -string "https://mytableau02,http://mytableau"`
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer scheduleReportInterval -string "14400"`
    
    **Viktigt:** Kopiera och klistra inte in exemplen ovan i terminalen. Skriv in dem manuellt för att undvika fel.
3. Starta om Tableau så att ändringen börjar gälla.

## Visa information om användning och utgångsdatum för Tableau Desktop på Tableau Server

När du har konfigurerat instanser av Tableau Desktop för rapportering skickar det användningsinformation till Tableau Server. Om du har aktiverat rapportering på Tableau Server kan du använda den administrativa vyn för Tableau Desktop\-licensanvändning för att se licensanvändningsdata.

![En tabell med upphörandeinformation om eviga licenser, testlicenser och villkorslicenser.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/adminview_desktop_expiration.png)

Den administrativa vyn för Tableau Desktop\-licensanvändning kan besvara frågor som exempelvis:

- Vilka typer av licenser som finns installerade i din organisation.
- Vilka användare som har Tableau-licenser.
- Vilka licenser som används oftast och mest sällan.
- Vilka licenser som har löpt ut eller snart kan komma att löpa ut.
- När underhållsförnyelser ska göras i din organisation.

Du kan också använda den administrativa vyn för att identifiera tung användning, och du kan avgöra huruvida specifika användare inte har använt Tableau och kan behöva ytterligare utbildning.

Mer information finns i [Användning av skrivbordslicenser](https://help.tableau.com/current/server/sv-se/adminview_desktop_license_usage.htm) och [Utgångsdatum för skrivbordslicenser](https://help.tableau.com/current/server/sv-se/adminview_desktop_license_expiration.htm) i hjälpen för Tableau Server.

## Visa inloggningsbaserad licensanvändning

Du kan visa inloggningsbaserad licensanvändning för Tableau Cloud eller Tableau Server. Rapporten visar användare, värdar, användarroll, produkt, version, aktiveringar, Creator-platser som används, Creator-platser som inte används och när en Creator-plats senast användes. Du kan visa data för de senaste 30 dagarna upp till som mest 183 dagar.

Så här visar du den administrativa vyn för Inloggningsbaserad licenshantering:

1. I navigeringsrutan i Tableau Cloud eller Tableau Server klickar du på Platsstatus.
    
    ![Sidan Platsstatus med en lista över instrumentpaneler som övervakar platsaktivitet.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/lblm.png)
2. På sidan Platsstatus klickar du på Inloggningsbaserad licensanvändning.
3. Valfritt. I rapportfönstret kan du ändra tidsfönstret så att det visar när licenser användes senast, filtrera efter åtgärder, filtrera efter användarnamn och sortera efter kolumn.
    
    ![Ett exempel på en inloggningsbaserad användningsrapport för licenshantering.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/lblm_usage_report.png)