---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 900670edfa4ab6ed07dc8609a11a1cbfdd6850c003d97727083996ff0ee87212
title: Konfigurera inställningar för anslutning av datakälla
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/sv-se/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f30d7141342789fa748dcf0fcb0c531d326e4a88c29e9d97805bd4c20fc9054c
description: Configure data source connection settings for Windows-authenticated data.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för anslutning av datakälla

Om du vill att användarna ska autentiseras automatiskt när arbetsboken de använder ansluter till en Windows-autentiserad livedatakälla konfigurerar du Tableaus dataanslutning med alternativet Använd Windows-autentisering markerat:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Windows-autentisering</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Användarnamn och lösenord</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Autentisera med serverns tjänstkonto med Kör som användare</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Alla Tableau Server-användare uppmanas använda sina inloggningsuppgifter för databasen</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/sv-se/Img/auth1.png" style="text-align: left;" alt="En dialogruta med tomma fält för inloggning på Microsoft SQL&nbsp;Server för autentisering."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/sv-se/Img/auth2.png" style="text-align: left;" alt="En dialogruta med användarnamn och lösenord angett för inloggning på Microsoft SQL&nbsp;Server för autentisering."></td></tr></tbody></table>

Det är viktigt att förstå hur funktionen Kör som tjänst-konto kommer åt data för användare i din organisation. I många fall kan användare oavsiktligen komma åt data som deras användarkonton inte har uttrycklig behörighet för. Innan du tillåter att användarna får tillgång till data med Kör som tjänst-kontot läser du [Dataåtkomst med Kör som tjänst-kontot](https://help.tableau.com/current/server/sv-se/runas_access.htm).