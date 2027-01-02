---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30c0fa6933ce7e13443cb40decc142ff9355ae659afb8f9d423ffdaf0801b924
title: Konfigurera SMTP-inställningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: effc20056eb3cb08b20fec02399a0dbc2645b02d55cedf2be410dbade7d5ad0f
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SMTP-inställningar

Tableau Server kan skicka e-postmeddelanden till serveradministratörer om systemfel och till användare av e-postserver om prenumerationsvyer och datadrivna aviseringar. Först måste du emellertid konfigurera SMTP-servern som Tableau Server använder för att skicka e-post. När du har konfigurerat SMTP slutför du stegen för att konfigurera aviseringar ([Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server-linux/sv-se/email.htm)). När du sedan startar eller startar om servern kommer detta att utlösa ett e-postmeddelande som bekräftar att du har konfigurerat aviseringarna korrekt.

För att konfigurera SMTP måste du starta om Tableau Server-tjänsterna.

## Säker SMTP

För att aktivera och konfigurera TLS för SMTP måste du använda TSM CLI enligt beskrivningen i detta ämne. Tableau Server har endast stöd för STARTTLS (opportunistisk eller explicit TLS).

Om din organisation inte använder offentliga certifikat för att verifiera TLS-anslutningar kan du ladda upp ett privat certifikat till Tableau Server för att verifiera betrodda anslutningar. Mer information finns i kommandot [tsm security custom-cert add](https://help.tableau.com/current/server-linux/sv-se/cli_security_tsm.htm#custom-cert-add).

Du kan även konfigurera SMTP TLS för endast kryptering genom att inaktivera processen för certifikatvalidering. Mer information finns i avsnittet _Referens för konfigurationsfiler_ under fliken _Använd TSM CLI_ nedan.

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).
2. Klicka på Aviseringar på fliken Konfiguration och klicka på E-postserver.
3. Ange information om SMTP-konfiguration för din organisation:
4. Klicka på Spara väntande ändringar när du har angett konfigurationsinformationen.
5. Klicka på Väntande ändringar längst upp på sidan:
    
    ![Ett Tableau Server Manager-verktygsfält som indikerar att det finns väntande ändringar.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-pending-changes-btn.png)
6. Klicka på Tillämpa ändringarna och starta om.
7. Visa och verifiera anslutningskonfigurationen genom att köra kommandot `tsm email test-smtp-connection`. Läs mer i avsnittet om [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/sv-se/cli_email.htm#tsm).

För den inledande konfigurationen av SMTP rekommenderar vi att du använder mallen för konfigurationsfiler nedan för att skapa en json-fil. Du kan även konfigurera en enskild konfigurationsnyckel som anges nedan med syntaxen som beskrivs i [tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration_tsm.htm#TSMSet).

1. Kopiera följande JSON-mall till en fil.
    
    **Viktigt**: Mallen nedan innehåller vanliga alternativ för de flesta driftsättningar. När du har kopierat mallen till en textfil måste du redigera alternativvärdena för dina SMTP-serverkrav. Du kanske måste ta bort eller lägga till alternativ. Se referensavsnittet nedan för mer information om alla SMTP-nyckelalternativ som stöds.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Kör `tsm settings import -f file.json` för att skicka json-filen med lämpliga värden till Tableau Services Manager för att konfigurera Tableau Server för SMTP. Tableau Services Manager kommer att validera entitetsvärdena.
3. Tillämpa ändringarna genom att köra kommandot `tsm pending-changes apply`. Läs mer i avsnittet om [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).
4. Visa och verifiera anslutningskonfigurationen genom att köra kommandot `tsm email test-smtp-connection`. Läs mer i avsnittet om [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/sv-se/cli_email.htm#tsm).

### Referens för SMTP CLI-konfiguration

Denna tabell anger alla alternativ som kan användas för att konfigurera SMTP med TSM CLI.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Alternativ</th><th>Beskrivning</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Adress för SMTP-server.<p>Exempel:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Användarnamn för SMTP-konto.</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Portnummer för SMTP-server. Standardvärdet är 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Lösenord för SMTP-serverkonto.<p>Exempel:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Anger om anslutningen till SMTP-servern är krypterad eller inte. Standardvärdet är false.</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Om den är aktiverad kommer Tableau Server vägra att ansluta till SMTP-servrar utan att använda TLS. Alternativet <code>svcmonitor.notification.smtp.ssl_enabled</code> måste också anges till true.</p><p>Standardvärdet är false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Om den anges till true kommer Tableau Server att kontrollera SMTP-serveridentiteten enligt <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a>. Dessa ytterligare kontroller som baseras på innehållet i serverns certifikat är avsedda att förhindra man-i-mitten-attacker.</p><p>Standardvärdet är false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>När du använder TLS, kan du lita på certifikat från alla e-postservrar och ignorera giltigheten av certifikatets förtroendekedja. Genom att ställa in denna nyckel till true kommer TLS endast att användas för att kryptera trafiken till SMTP-värden.</p><p>Standardvärdet är false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>Standardchiffer och uppsättningar av chiffersviter som stöds definieras av den version av JDK&nbsp;som är installerad på Tableau Server. Se avsnittet nedan om <a href="#TLS_ciphers" class="xref">TLS-chiffer</a> för en lista över stödda och standardchiffer.</p><p>Om du vill uppdatera de chiffersviter som används av Tableau Server för SMTP&nbsp;TLS-anslutningar anger du en blankstegsseparerad lista med chiffersviter för detta värde. Till exempel <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>Standardversionerna av TLS som är aktiverade på denna version av Tableau Server är TLSv1, TLSv1.1, TLSv1.2 och TLSv1.3.</p><p>Stödet för TLS-versionen definieras av den JDK-version som är installerad på Tableau Server.</p><p>Följande är TLS-versioner som stöds <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Om du vill uppdatera de versioner som används av Tableau Server för SMTP&nbsp;TLS-anslutningar anger du en blankstegsseparerad lista med versioner för detta värde. Till exempel <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>E-postadress som skickar ett meddelande vid ett systemfel. E-postadressen måste ha en giltig syntax (till exempel ITalerts@bigco.com eller noreply@mycompany) men den måste inte vara ett faktiskt e-postkonto på Tableau Server. (Vissa SMTP-servrar kan emellertid kräva ett faktiskt e-postkonto.)<p class="note"><strong>Obs!</strong> Du kan åsidosätta den systemomfattande e-postadressen per plats. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/sites.htm" class="xref">Vad är en plats</a>.</p><p>Exempel:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>E-postadress för att ta emot meddelanden. Om e-postmeddelanden är aktiverade måste du inkludera minst en adress. Skilj flera adresser åt med komman.<p>Exempel:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL till Tableau Server. Ange <code>http://</code> eller <code> https://</code> följt av namnet eller IP-adressen till Tableau Server. Används i sidfoten på prenumerationsmejlet.<p>Exempel:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### TLS-chiffer

Nedan följer en lista över TLS-chiffer som stöds av JDK som ingår i Tableau Server. I den här versionen av Tableau Server är alla dessa chiffer aktiverade som standard. Du kan ange en anpassad lista med chiffer för din SMTP-konfiguration genom att ange en blankstegsseparerad lista med alternativet `svcmonitor.notification.smtp.ssl_ciphers` som beskrivs i tabellen ovan.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Andra artiklar i det här avsnittet