---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbe2e4468ce0570437af48e251d8e17e474d470f982e14ece13f607b5add4651
title: Domänförtroendekrav för Active Directory-driftsättningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/runas_domain.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/runas_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45f28c2e9ae1e90d584fa8230872f7d2a5f23f40aaaebf3cae2fb50121c437ec
description: Understand domain trust requirements for Active Directory deployments of Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Domänförtroendekrav för Active Directory-driftsättningar

När Tableau Server körs i en Active Directory-miljö över flera olika domäner (antingen i samma Active Directory-skog eller i olika skogar), är viss funktionalitet i Tableau beroende av förtroendeförhållandet mellan domänerna. Till exempel hanterar vissa administratörer användare i domäner som är separata från där de driftsätter serverapplikationer, såsom Tableau Server. I andra organisationer kan en Tableau Server-driftsättning delas med externa partner eller med olika partner inom organisationen. Slutligen kan Windows-autentiserade datakällor såsom SQL Server, MSAS eller Oracle, och som Tableau Server ansluter till, även finnas på andra domäner.

Om så är möjligt rekommenderar vi att ett dubbelriktat förtroende konfigureras mellan alla domäner som interagerar med Tableau Server. Om det inte är möjligt kan Tableau Server konfigureras med stöd för användarautentisering där ett enkelriktat förtroende har konfigurerats. I det här fallet stöds ett enkelriktat förtroende mellan domäner när domänen, där Tableau Server är installerat, är konfigurerad till att lita på domänen där användarkonton finns.

Följande bild visar enkelriktat förtroende mellan domänen, där Tableau Server är installerat, och domänen där användarkonton finns:

![Två trianglar, en som är märkt ”users.lan” och en ”dev.local”, med en pil som betecknar ”trust” riktad mot den första.](/tableau/current/sv-se/server-linux/sv-se/Img/runas_oneway_trust.png)

I det här scenariot finns Tableau Server på domänen dev.local och användare från Active Directory-domänen users.lan importeras till Tableau Server. Ett enkelriktat förtroende krävs för det här scenariot. Detta gäller specifikt för domänen dev.local som är konfigurerad att lita på domänen users.lan. Användare på domänen users.lan kan komma åt Tableau Server i dev.local med sina vanliga Active Directory-inloggningsuppgifter. Du kan dock behöva uppdatera smeknamnet för domänen på Tableau Server innan användare loggar in med smeknamnet. Se [Tableaus kunskapsbas](http://kb.tableau.com/articles/Issue/users-from-new-domain-unable-to-log-in-and-do-not-appear-in-user-list?lang=sv-se) för mer information.

När Tableau Server konfigureras för det här scenariot ska du ange den primära användardomänen under installationen. Läs mer i [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm). Om du vill säkerställa att Tableau Server kan ansluta till andra Active Directory-domäner måste du även ange andra domäner som Tableau Server ansluter till genom ställa in alternativet `wgserver.domain.accept_list` till TSM. Mer information finns i [wgserver.domain.accept\_list](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#wgserver-domain-acceptlist).

### Duplicera bindning av konton för domänförtroende

Tableau Server på Linux förlitar sig på JDK:ers LDAP-implementering som använder en enkel bindning för autentisering med Active Directory. Enkel bindning är inte domänmedveten och har därför inte stöd för en bindning över flera domäner. När det ursprungliga identitetsregistret konfigureras måste du ange det bundna kontot som ska användas för autentisering med Active Directory.

För att aktivera förtroende över flera domäner och katalogsökningar måste du duplicera det bundna konto på varje måldomän. Varje bundna konto i varje domän måste använda samma användarnamn (`sAMAccountName` eller `dn`) och lösenord.

Kerberos enkel inloggning stöds i det här scenariot med enkelriktat förtroende.

Granska [Användarhantering i driftsättningar med externa identitetsregister](https://help.tableau.com/current/server-linux/sv-se/users_manage_ad.htm) för att förstå hur flera domäner, domännamngivning, NetBIOS och format på Active Directory-användarnamn påverkar användarhanteringen av Tableau.

### Ansluta till livedata i scenarier med enkelriktat förtroende

I scenarier med enkelriktat förtroende kan användare, som ansluter till Tableau Server, även ansluta till livedata som finns i molnet eller på någon annan lokal datakälla och som inte är beroende av Windows-autentisering.

Datakällor som kräver Windows-autentisering kan ha ytterligare autentiseringskrav som komplicerar scenariot. De kan till och med hindra Tableau Server-användare från att ansluta. Detta sker då Tableau Server använder en tjänst kontot för autentisering med sådana datakällor. Om du kör Tableau Server i en domän med datakällor som inte använder Windows-autentisering ska du kontrollera att tjänsten kontot som används för Tableau Server, kan komma åt datakällan.