---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f499a7863ab34938ec70cb764f377e99ae9f5f2c2abc2aeadec352edd22a1337
title: Konfigurera initiala nodinställningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/config_general.md
canonical_url: https://help.tableau.com/current/server/sv-se/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60acb9c2f43a7907f4ddf6509ee207ab71ad7be626852f9e315261248efcf45f
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera initiala nodinställningar

Detta ämne beskriver hur du konfigurerar viktiga serverinställningar som en del av den inledande installationsprocessen för Tableau Server.

## Förutsättning

Innan du fortsätter med stegen i det här avsnittet ser du till att följande krav är uppfyllda enligt beskrivningen i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server/sv-se/install_config_top.htm):

- [Installera TSM](https://help.tableau.com/current/server/sv-se/setup.htm)
- [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server/sv-se/activate.htm)

När du har aktiverat och registrerat Tableau Server visar installationsprogrammet konfigurationssidan.

**Obs!** Om du behöver konfigurera Tableau Server för att ansluta till en LDAP-katalog som inte är Active Directory, måste du använda TSM-kommandoradsgränssnittet.

![Ett konfigurationsformulär med anpassningsbara installationsinställningar.](/tableau/current/sv-se/server/sv-se/Img/config_setup_default_win.png)

### Inställningar för identitetsregistret

Du måste konfigurera inställningarna för identitetsregistret för datorn med Tableau Server. Identitetsregistret hanterar Tableau Server-konton. Du kan konfigurera identitetsregistret så det synkroniserar med en extern katalog (till exempel OpenLDAP eller Active Directory) eller så kan du konfigurera identitetsregistret så det hanterar och lagrar konton på Tableau Server. Om du kommer att använda en lösning för enkel inloggning (OpenID, SAML, Kerberos etc.) bör du därefter läsa följande ämnen innan du konfigurerar identitetsregistret:

- [Identitetsregister](https://help.tableau.com/current/server/sv-se/plan_identity_store.htm)
- [Autentisering](https://help.tableau.com/current/server/sv-se/security_auth.htm)

**Viktigt**: När du väl har konfigurerat och angett inställningar för identitetsregistret kan du inte ändra dessa.

![Fönstret Identitetsregister med Active Directory valt och ett meddelande om att du inte kan ändra identitetsregistret efter initialisering.](/tableau/current/sv-se/server/sv-se/Img/tsm-ui-setup-id-store-ad.png)

Om du väljer Active Directory fyller Tableau Server i fälten Domän och NetBIOS från datorn som installationsprogrammet körs på. I vissa fall kan det hända att installationsprogrammet inte visar dessa attribut. Mer information om hur Tableau Server ansluter till och kommunicerar med Active Directory finns i [Användarhantering i driftsättningar med externa identitetsregister](https://help.tableau.com/current/server/sv-se/users_manage_ad.htm).

**Tillåt okrypterad kommunikation med Active Directory**

Active Directory-infrastrukturen bör hantera certifikat och förtroende med domänanslutna datorer. Då krypteras kanalkommunikationen mellan resurser i Tableau Server och Active Directory. Som standard kräver Tableau Server en krypterad kanal till Active Directory. Vi avråder bestämt från att tillåta okrypterad kommunikation med Active Directory, eftersom den konfigurationen är sårbar för man-i-mitten-attacker. I vissa driftsättningsscenarier krypterar organisationer dock inte kanalen under den initiala konfigurationen. Om du tillfälligt behöver tillåta okrypterad kommunikation med Active Directory kan du återaktivera upprätthållande av krypterad kommunikation senare genom att köra tsm-kommandot [wgserver.domain.allow\_insecure\_connection](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm#wgserver6), eller genom att gå till TSM-användargränssnittet och ändra inställningen under Användaridentitet och åtkomst > Identitetsregister.

### Kör som tjänst-konto

Som standard körs Tableau Server under Network Service-kontot. Om du vill använda ett konto som möjliggör NT-verifiering med datakällor anger du ett användarnamn och lösenord. Mer information om hur du skapar och använder ett specifikt användarkonto finns i [Kör som tjänst-konto](https://help.tableau.com/current/server/sv-se/runas.htm).

**Viktigt**: Inkludera domännamnet med användarnamnet – till exempel `example\tableaurunas`.

Ange lösenordet som du skapade för det här kontot.

![En dialogruta med inställningar för Kör som tjänst-konto.](/tableau/current/sv-se/server/sv-se/Img/config_setup_runas.png)

### Gatewayport

Standardporten för webbåtkomst till Tableau Server (via HTTP) är port 80. Om installationsprogrammet fastställer att port 80 används när Tableau Server installeras för första gången används en alternativ port (t.ex. 8000) och visas i rutan Portnummer.

Du kan behöva ändra porten för andra nätverksbehov. Om det till exempel finns en maskinvarubrandvägg eller proxy framför Tableau Server-värden kan det vara oklokt att köra ett underliggande-system på port 80.

![Standardnumret för gatewayporten är 80.](/tableau/current/sv-se/server/sv-se/Img/config_setup_gw.png)

### Produktanvändningsdata

Som standard delar Tableau Server användningsdata med Tableau som hjälper oss att bättre förstå hur våra produkter används, förbättra den övergripande upplevelsen och bygga intelligenta funktioner som gör Tableau ännu mer kraftfullt.

Rensa det här alternativet om du inte vill att användardata ska skickas till Tableau.

![Ett alternativ för att inaktivera möjligheten att skicka användningsdata till Tableau.](/tableau/current/sv-se/server/sv-se/Img/config_setup_prod_usage.png)

Du kan även ändra denna inställning efter installationen, på fliken TSM-underhåll i TSM:s webbgränssnitt eller med hjälp av TSM:s kommandoradsgränssnitt. Du hittar mer information i [Serveranvändningsinformation](https://help.tableau.com/current/server/sv-se/usage_data_server.htm).

### Exempel på arbetsboksinstallation

Som standard installerar Tableau Server exempelarbetsböcker på standardplatsen när servern initieras.

![En konfigurationsruta med alternativet att inkludera exempelarbetsböcker.](/tableau/current/sv-se/server/sv-se/Img/config_setup_samples.png)

Alternativt kan du använda tabcmd-kommandot [publishsamples](https://help.tableau.com/current/server/sv-se/tabcmd_cmd.htm#publishsamples) för att publicera exempel efter installationen.

### Installationen initieras

När du har konfigurerat alternativen på den här sidan klickar du på Initiera.

Initieringsprocessen kan ta tid. När initieringen är klar visas följande sida:

![En dialogruta om att initieringen har slutförts.](/tableau/current/sv-se/server/sv-se/Img/config_setup_initialize_complete.png)

Konfigurera först identitetsregistret, gatewayinställningarna och installationen av exempelarbetsboken. Tillämpa sedan ändringarna, verifiera LDAP-anslutningen (valfritt), och initiera sedan Tableau Server.

### Konfigurera inställningar för identitetsregistret

Du måste konfigurera inställningarna för identitetsregistret för datorn med Tableau Server.

**Viktigt**: När du väl har konfigurerat och angett inställningar för identitetsregistret kan du inte ändra dessa.

Använd json-mallen i [identityStore Entity](https://help.tableau.com/current/server/sv-se/entity_identity_store.htm) för att skapa en json-fil. När du angett önskade värden för alternativen kan du skicka JSON-filen med det här kommandot:

`tsm settings import -f path-to-file.json`.

### Konfigurera gateway-inställningar (valfritt)

Beroende på dina nätverkskrav kan du behöva konfigurera gateway-inställningarna för Tableau Server-datorn. Om du till exempel aktiverar SSL eller konfigurerar åtkomst till Tableau Server med en omvänd proxy kan du behöva konfigurera gateway-inställningarna. Läs mer i [gatewaySettings Entity](https://help.tableau.com/current/server/sv-se/entity_gateway.htm).

Använd json-mallen i [gatewaySettings Entity](https://help.tableau.com/current/server/sv-se/entity_gateway.htm) för att skapa en json-fil. När du angett önskade värden för alternativen kan du skicka JSON-filen med det här kommandot:

`tsm settings import -f path-to-json-file.json`.

### Konfigurera produktanvändningsdata (valfritt)

Som standard delar Tableau Server användningsdata med Tableau för att hjälpa oss att bättre förstå hur våra produkter används. Detta gör att vi kan förbättra den övergripande upplevelsen och bygga intelligenta funktioner som gör Tableau ännu mer kraftfullt.

Tableau samlar endast in beteende- och användningsdata, aldrig några av dina konfidentiella databasvärden, och dina användningsdata kommer aldrig att delas eller säljas – dess enda syfte är att förbättra din Tableau-upplevelse.

Om du inte vill dela produktanvändningsdata använder du json-mallen i [shareProductUsageDataSettings Entity](https://help.tableau.com/current/server/sv-se/entity_usage.htm) för att skapa en json-fil och anger värdet till `false`. Skicka sedan json-filen med detta kommando:

`tsm settings import -f path-to-json-file.json`.

Du kan även ändra den här inställningen efter installationen, på fliken TSM-underhåll eller med TSM:s kommandoradsgränssnitt. Du hittar mer information i [Serveranvändningsinformation](https://help.tableau.com/current/server/sv-se/usage_data_server.htm).

### Konfigurera installation av exempelarbetsbok (valfritt)

Som standard installerar Tableau Server exempelarbetsböcker på standardplatsen när servern initieras.

Om du inte vill installera exempelarbetsböcker under installationen kör du följande kommando:

`tsm configuration set -k install.component.samples -v false`

Du kan publicera exempel efter installationen genom att använda tabcmd-kommandot [publishsamples](https://help.tableau.com/current/server/sv-se/tabcmd_cmd.htm#publishsamples).

### Tillämpa väntande konfigurationsändringar

Nu när du har skapat och konfigurerat den initiala konfigurationen måste du tillämpa dem. När du tillämpar konfigurationsändringar veriifierar TSM de inställningar du har angett innan de utförs

Kör det här kommandot för att tillämpa konfigurationsändringar på Tableau Server:

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).

När detta kommando har slutförts körs TSM-processer och Tableau Server är konfigurerad men körs inte.

### Verifiera LDAP-konfiguration (valfritt)

Om ditt identitetsregister använder LDAP rekommenderar vi att du verifierar LDAP-anslutningen innan du fortsätter.

För att göra detta kör du följande kommandon innan du initierar servern:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

Användar- och gruppnamn måste vara giltiga namn som finns på LDAP-servern som du ansluter till. Om LDAP-anslutningen är konfigurerad korrekt returneras användar- eller gruppattributen till gränssnittet. Om anslutningen inte är konfigurerad korrekt returneras ett fel.

### Initiera och starta Tableau Server

- Använd alternativet `--start-server` för att initiera och starta Tableau Server.
    
    `tsm initialize --start-server --request-timeout 1800`
    
    Detta sparar tid genom att starta servern som körs efter initieringen.
- Om du ska omkonfigurera Tableau Server efter initieringen lämnar du alternativet `--start-server` inaktiverat:
    
    `tsm initialize --request-timeout 1800`
    
    Detta stoppar servern efter initiering.

Starta Tableau Server. Om du inte använde alternativet `--start-server` under initieringen och är klar med konfigureringen av Tableau Server använder du det här kommandot för att starta servern:

`tsm start --request-timeout 900`

## Nästa steg

När initieringen är klar skapar du Tableau Server-administratörens användarkonto. Läs mer i [Lägg till ett administratörskonto](https://help.tableau.com/current/server/sv-se/startup.htm).

## Andra artiklar i det här avsnittet