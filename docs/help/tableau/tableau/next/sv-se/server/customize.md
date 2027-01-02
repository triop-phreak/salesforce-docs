---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e3a4bee2de1c215191dce0ffb3bdb1ec3518ceba9fddfdb3dc2c91844066e08
title: Anpassa servern
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/customize.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c6ea318bb4a01dfc0059a0476403171dc8bb15f3d038d493daa8d048fac970a
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Hoppa till huvudinnehåll](#main-content)

# Anpassa servern

Du kan anpassa webbsidorna i Tableau Server för att passa för ditt företag eller din grupp. Du kan utföra följande anpassningar:

- Ändra servernamnet som visas på webbläsarfliken, verktygstips och meddelanden.
- Ändra logotyperna som visas i webbmiljön.
    
    Du hittar mer information i [tsm customize](https://help.tableau.com/v0.0/server/sv-se/cli_customize.htm).
- Ställ in vilket språk som används i webbmiljön och vilket språk som används i vyer. Mer information finns i [Språk och språkzon för Tableau Server](https://help.tableau.com/v0.0/server/sv-se/lang_intro.htm).
- Installera anpassade teckensnitt på Tableau Server och klientdatorer som ansluter till Tableau Server. Se [Använda anpassade teckensnitt i Tableau Server](https://help.tableau.com/v0.0/server/sv-se/customize_fonts.htm).
- Lägg till en anpassad anteckning på inloggningssidan för servern. Du kan lägga till text med inställningarna för inloggning. Du kan också lägga till en URL om du vill göra texten till en länk. Den här anteckningen visas också om användaren råkar ut för ett inloggningsfel.
    
    Anpassade anteckningar visas inte i Tableau Mobile. Om Tableau Server är konfigurerat med [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) visas anmärkningen Anpassning av inloggning på både Tableau Server-landningssidan under alla inloggningsalternativ och på sidan där användare av din initiala pool (TSM-konfigurerade) anger sitt användarnamn och lösenord.
    
    Ange en anpassad anteckning genom att logga in på en webbplats på Tableau Server. Gå till den vänstra navigeringsrutan och välj Hantera alla platser i listrutan för platser. Välj Inställningar och lägg till texten i Anpassning av inloggning.
    
    Mer information finns i [Serverinställningar (allmänna och anpassade)](https://help.tableau.com/v0.0/server/sv-se/maintenance_set.htm#SignInCustom).
- Lägg till ett anpassat meddelande till välkomstmeddelandet på startsidan som alla serveranvändare kan se. Det anpassade meddelandet kan innehålla upp till 240 tecken med text och hyperlänkar samt en ny paragraf. Administratörer kan även inaktivera Tableaus välkomstmeddelande för servern.
    
    För att ställa in en anpassad välkomstbanner, logga in på en webbplats på Tableau Server. Gå till den vänstra navigeringsrutan och välj Hantera alla platser i listrutan för platser. Välj Inställningar och navigera sedan till sidan Anpassning.

Administratörer och projektledare kan också lägga till bilder för projekt i en miniatyrvy. Mer information finns i [Lägga till en projektbild](https://help.tableau.com/v0.0/server/sv-se/custom_projectimage.htm).

## Andra artiklar i det här avsnittet