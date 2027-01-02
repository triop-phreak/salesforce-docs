---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3656329e1b11acbf18411abb4999fb27a2df2df338718192df897489104fc21a
title: Konfigurera aviseringar för serverhändelser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0da455881d14e539051421b08d57ecccaef11225f92bc938c98fdddbe5dd36dd
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera aviseringar för serverhändelser

En Tableau Services Manager (TSM)-administratör kan konfigurera Tableau Server att tillåta aviseringar för följande händelser:

- Innehållsuppdateringar
    - Extraheringsfel (aktiveras som standard)
    - Prenumerationsvyer för användare (inaktiverad som standard)
- Övervakning av servertillstånd
    - Ändringar av serverstatus (inaktiverad som standard)
    - Desktop-licensrapportering (inaktiverad som standard)
- Enhetsutrymme
    - E-postvarningar när diskutrymmet överskrider eller förblir under förkonfigurerade tröskelvärden (inaktiveras som standard)
    - Registrerar användningshistorik (aktiverad som standard)

**Obs!** Du måste konfigurera SMTP innan du kan konfigurera prenumerationer eller meddelanden. Mer information finns i [Konfigurera SMTP-inställningar](https://help.tableau.com/current/server-linux/sv-se/config_smtp.htm).

1. Öppna TSM i en webbläsare:
    
    `https://<tsm-computer-name>:8850`.
    
    Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).
2. Klicka på Meddelandenpå fliken Konfiguration och klicka på Händelser.
3. Konfigurera aviseringsinställningar för din organisation:
    
    - Innehållsuppdateringar
        - Skicka e-postmeddelanden om extraktuppdatingar misslyckas
            
            När det här alternativet är aktiverat (standard), kan en serveradministratör ställa in e-postmeddelanden som ska skickas när uppdateringar av extrakt misslyckas. Dessa meddelanden är konfigurerade på platsnivå, så även om det här alternativet är aktiverat, skickas inte meddelanden om inte alternativet Skicka e-post till datakälla och arbetsbokens ägare när schemalagda uppdateringar misslyckas är aktiverat för en plats (detta är aktiverat som standard). För mer information, se [Aktivera schemaläggning och felmeddelanden för uppdatering av extrakt](https://help.tableau.com/current/server-linux/sv-se/schedule_enable.htm).
        - Tillåt användare att ta emot e-post för vyer som de har prenumererat på
            
            När det här alternativet är aktiverat (som standard är det inaktiverat), kan en serveradministratör konfigurera en plats för att skicka prenumerationsmail. Dessa e-postmeddelanden är konfigurerade på platsnivå och kan endast konfigureras när det här alternativet är aktiverat. Läs mer i [Skapa en plats för prenumerationer](https://help.tableau.com/current/server-linux/sv-se/subscribe.htm).
            
            När användare prenumererar på en arbetsbok eller vy skickas en ögonblicksbild av vyn till dem på schemalagd basis, så att de kan se de senaste uppdateringarna utan att behöva logga in på Tableau Server.
            
            Om du vill tillåta användare att bifoga PDF-renderingar i prenumerationsmeddelanden väljer du Låt användare lägga till bilagor i prenumerationsvyer.
    - Övervakning av servertillstånd
        - Skicka e-postmeddelanden för Tableau Server-processhändelser (upp, ned eller reservomkoppling)
            
            Tableau Server skickar ett e-postmeddelande när datamotorn, fillagringen, gatewayen eller arkivservern stoppar eller startar om, eller när den ursprungliga Tableau Server-noden stoppar eller startar om.
            
            Om du kör en enserverinstallation (alla processer på samma dator) skickas hälsovarningar endast när Tableau Server är igång. Inga ”ned”-varningar skickas. Om du kör en distribuerad installation som är konfigurerad för reservomkoppling innebär en nedvarning att den aktiva lagringsplatsen eller en datamotorinstans har misslyckats och den efterföljande UP-varningen innebär att den passiva instansen (lagringsplatsen) eller andra instansen (datamotorn) i den processen har tagit över.
            
            **Obs!** Tableau Server är designat för att vara självkorrigerande. Om en tjänst eller process slutar svara eller inte är aktiv försöker Tableau Server starta om den. Detta kan ta mellan 15 till 30 minuter att slutföra. På grund av detta kan det vara kontraproduktivt att omedelbart reagera på alla tjänst- eller processvarningar. Detta gäller särskilt i en installation med redundanta tjänster som kan hantera förfrågningar medan systemet startas om.
        - Aktivera licensrapportering i Tableau Desktop
            
            Licensrapporteringsdata har sitt ursprung i Tableau Desktop och skickas till Tableau Server. När det här alternativet är aktiverat, kommer Tableau Server att generera och visa den administrativa rapporten för Desktop-licensrapportering. För information om rapporten, se [Användning av Tableau Desktop-licenser](https://help.tableau.com/current/server-linux/sv-se/adminview_desktop_license_usage.htm).
        - Enhetsutrymme
            
            Aktivera aviseringar (varningar) för kvarvarande diskutrymme på din Tableau-server.
            
            - Skicka e-postmeddelanden om oanvänt enhetsutrymmen sjunker under tröskelvärden
                
                Du kan konfigurera Tableau Server att skicka e-postmeddelanden när diskanvändningsutrymmet på en nod passerar en tröskel eller förblir under tröskeln. Och du kan konfigurera hur ofta tröskelmeddelanden skickas.
                
                Det finns två tröskelvärden som du måste ställa in, Varningströskel och Kritisk tröskel. Trösklarna uttrycks i procent av det återstående diskutrymmet. Det kritiska tröskelvärdet måste vara lägre än varningströskeln.
                
                Du anger också Sänd tröskelvarning var alternativet. Detta avgör hur ofta, i minuter, varningar och kritiska meddelanden ska skickas. Standardvärdet är 60 minuter.
            - Registrera informationen om diskutrymmesanvändning och tröskelvärdesöverträdelser för användning i anpassade administrationsvyer
                
                När du konfigurerar Tableau Server för att registrera diskutrymmesanvändning sparas information om ledigt diskutrymme i lagringsplatsen och du kan visa användningshistoriken med hjälp av Administrativa vyer.
4. Klicka på Spara väntande ändringar när du har angett konfigurationsinformationen.
5. Klicka på Väntande ändringar längst upp på sidan:
    
    ![Ett Tableau Server Manager-verktygsfält som indikerar att det finns väntande ändringar.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-pending-changes-btn.png)
6. Klicka på Tillämpa ändringarna och starta om.

De olika meddelandevärden som beskrivs ovan kan ställas in individuellt med kommandot [tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration_tsm.htm#TSMSet). Alternativt kan du skapa en json-fil och skicka alla konfigurationsvärden i en åtgärd. Båda metoderna beskrivs i detta avsnitt.

### Ställ in meddelandevärden individuellt

Följande tabell visar nyckel-/värdeparen som kartlägger till de aviseringshändelser som beskrivs tidigare i detta ämne. Använd kommandot [tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration_tsm.htm#TSMSet) med följande syntax för att ställa in ett enda nyckel-/värdepar:

`tsm configuration set -k <config.key> -v <config_value>`

Om du till exempel vill aktivera felmeddelanden för jobb kör du följande kommando:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Meddelandealternativ</th><th>Nyckel</th><th>Värde</th></tr><tr><td>Extraheringsfel eller flödesfel</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Aktivera prenumerationsvyer för användare</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Aktivera PDF-bilagor för prenumerationer</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Maximal bifogad storlek (MB) för prenumerationsaviseringar</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>heltalsvärde, standard är <code>150</code></td></tr><tr><td>Ändringar av serverstatus</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Licensrapportering</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Återstående utrymmesgränser: aktivera e-postmeddelanden</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Återstående utrymmeströsklar: varningsprocent</td><td><code>storage.monitoring.warning_percent</code></td><td>heltal, till exempel ，<code>20</code></td></tr><tr><td>Återstående utrymmeströsklar: kritisk procent</td><td><code>storage.monitoring.critical_percent</code></td><td>heltal, till exempel ，<code>15</code></td></tr><tr><td>Ange e-postintervall</td><td><code>storage.monitoring.email_interval_min</code></td><td>heltalsvärde, t.ex. i minuter, <code>25</code></td></tr><tr><td>Registrera användningshistorik</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

När du är klar med att ange värden måste du köra följande kommando:

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

### Ställ in alla meddelandevärden med en enda json-fil

Om du vill göra alla aviseringsinställningar med en enda konfiguration kan du skicka en json-fil.

Kopiera och redigera följande mall för att skapa en fil för din konfiguration.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

När du har sparat filen skickar du den med följande kommando:

`[import av tsm-inställningar](https://help.tableau.com/current/server-linux/sv-se/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

Tillämpa ändringar genom att köra följande kommando:

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).