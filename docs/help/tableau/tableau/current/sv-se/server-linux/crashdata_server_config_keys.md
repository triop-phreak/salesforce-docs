---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b1275632ba17c4239e2a7ad7adf7931063f8cc09079d6bb885f1d3d37595004
title: Konfigurera serverkraschrapporteraren
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/crashdata_server_config_keys.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/crashdata_server_config_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e17035e616ef584327505654182cb6a654759a604e333f634169ca76c0786b1
description: Enable and configure the Server Crash Reporter, including proxy settings.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera serverkraschrapporteraren

Serverkraschrapporteraren är inaktiverat som standard. I det här avsnittet beskrivs hur du aktiverar och konfigurerar serverkraschrapporteraren. Kraschrapporter krypteras och skickas till Tableau. Läs mer i [Serverkraschrapporteraren](https://help.tableau.com/current/server-linux/sv-se/crashdata_server.htm).

Om din organisation använder en proxyserver för att ansluta till internet måste du konfigurera serverkraschrapporteraren så att proxyn används. Även om du redan har konfigurerat Tableau Server att använda en proxy måste du konfigurera Serverkraschrapporteraren separat. Om du vill konfigurera en proxy för serverkraschrapporteraren måste du använda TSM CLI-proceduren enligt beskrivningen i det här avsnittet.

**Viktigt:** Aktivera inte kraschrapportering om du har data som omfattas av sekretessbestämmelser.

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).
2. Klicka på fliken Underhåll.
3. Under Andra underhållsuppgifter i Serverkraschrapporterare väljer du Aktivera kraschrapportering:
    
    ![En serverkraschrapporterare med alternativet att aktivera kraschrapportering.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-crash-reporter.png)
4. Ange den schemalagda tiden på dagen för överföring av kraschrapporterna till Tableau.
5. När du är klar klickar du på Väntande ändringar och sedan på Tillämpa ändringarna och starta om.

Skapa en JSON-fil med hjälp av mallen för konfigurationsfiler nedan. När du har fyllt i alternativen med lämpliga värden skickar du JSON-filen och tillämpar inställningarna genom att köra följande kommandon:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

Eftersom konfigurationsfilen använder configKey-klassen validerar TSM inte de värden som du godkänner när du använder configEntities-klassen. Du kan verifiera och ställa in individuella alternativ med hjälp av [tsm configuration](https://help.tableau.com/current/server-linux/sv-se/cli_configuration_tsm.htm)\-kommandon.

### Inställningar för kraschrapporteraren

Kraschrapporterarens inställningar i mallen nedan anger ett antal alternativ för att ställa in att Tableau Server ska skicka kraschrapporter till Tableau.

### Konfigurationsmall

Använd den här mallen för att konfigurera gateway-inställningarna.

Mer information om konfigurationsfiler, entiteter och nycklar finns i [Exempel på konfigurationsfil](https://help.tableau.com/current/server-linux/sv-se/config_file_example.htm).

 {
	"configKeys": {
	 "servercrashupload.enabled": "true",
	 "servercrashupload.scheduled\_time": "1:00:00 UTC",
	 "servercrashupload.proxy\_server\_host": " ,
	 "servercrashupload.proxy\_server\_port": " ,
	 "servercrashupload.proxy\_server\_username": " ,
	 "servercrashupload.proxy\_server\_password": " ,
	 "servercrashupload.preserve\_upload\_packages": "false",
	 "servercrashupload.delete\_completed\_dumps": "false"
	 }
 }

### Referens för konfigurationsfiler

Den här tabellen innehåller nycklar som du kan ställa in för att konfigurera kraschrapportering.

servercrashupload.enabled

Standard: `false`.

Ange som `true` för att aktivera kraschrapportering.

servercrashupload.scheduled\_time

Standard: `1:00:00 UTC`

Anger den schemalagda tiden då kraschöverföringar startar. Ange tid på dagen i 24-timmarsformat.

servercrashupload.proxy\_server\_host

Om din organisation använder en proxyserver för att kommunicera med internet anger du värdnamnet.

servercrashupload.proxy\_server\_port

Om din organisation använder en proxyserver för att kommunicera med internet anger du portnumret.

servercrashupload.proxy\_server\_username

Om proxyservern kräver autentisering anger du användarnamnet med den här nyckeln.

servercrashupload.proxy\_server\_password

Om proxyservern kräver autentisering anger du lösenordet med den här nyckeln.

servercrashupload.preserve\_upload\_packages

Standard: `false`.

Om du vill spara alla paket som skapas för en kraschrapportering ställer du in den här nyckeln på `true`.

Som standard sparas paketen i `/var/opt/tableau/tableau_server/data/tabsvc/clustercontroller/tabcrashreporter`.

servercrashupload.delete\_completed\_dumps

Standard: `false`.

Om du vill ta bort alla dumper när de har skickats ställer du in den här nyckeln på `true`.