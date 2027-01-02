---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1e335f3f08dbad4772aa4a53a72f17f8d689445d20a6f79b7dbb8972b1e2b8b
title: Användning av inloggningsbaserad licens
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd284f3d476d7c2c2318de5ed5af9fb4bb278ba9334feb874c16f9959824b86a
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[Hoppa till huvudinnehåll](#main-content)

# Användning av inloggningsbaserad licens

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer och serveradministratörer när inloggningsbaserad licenshantering har aktiverats på Tableau Server. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/current/server-linux/sv-se/adminview.htm) .

I vyn Användning av inloggningsbaserad licens kan serveradministratörer visa inloggningsbaserad licensaktivering för Tableau Cloud eller Tableau Server. I vyn Användning av inloggningsbaserad licens kan du få hjälp med att hantera licenser effektivt och fastställa om du behöver fler eller färre licenser. Du kan besvara följande frågor med den här vyn:

- Vem använder en Tableau Desktop\- eller Tableau Prep Builder\-licens i mitt företag?
- Har en Creator-roll delats eller överförts?
- Har någon aktiveringsaktivitet förekommit på en dator där den inte borde ha förekommit?
- På vilken värd har aktiveringen använts?
- Vilken roll har användaren tilldelats?
- För vilken Tableau-produkt används licensen?
- För vilken Tableau-version används licensen?
- Aktiverades Creator-rollen genom Tableau Desktop eller Tableau Prep Builder?
- Har Creator-licensen aktiverats?
- Hur många Creator-licenser används?
- Hur många Creator-licenser används inte?
- När användes en Creator-licens senast?

![Ett exempel på en inloggningsbaserad användningsrapport för licenshantering.](/tableau/current/sv-se/server-linux/sv-se/Img/lblm_usage_report.png)

Utöver administratörsvyn för inloggningsbaserad licensanvändning har du även tillgång till data för inloggningsbaserad licensanvändning ([`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor), [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) och [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor)) i PostgreSQL-”arbetsgruppsdatabasen” på Tableau Server-lagringsplatsen. Innan du kan komma åt dessa data måste du [aktivera åtkomst till Tableau Server-lagringsplatsen](https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

### Filter

I rapportfönstret kan du ändra tidsfönstret så att det visar när licenser användes senast, filtrera efter åtgärder, filtrera efter användarnamn och sortera efter kolumn.

- **Tidsfönster i dagar**. Ange det antal dagar för vilka du vill visa inloggningsbaserad licenshantering\-aktiverade klientanvändningsdata. Du kan visa data för de senaste 30 dagarna upp till som mest 183 dagar.
- **(Alla)**. Tillämpa alla filter på vyn.
- **Aktiverat**. Visa Creator-användare som har aktiverat med inloggningsbaserad licenshantering.
- **i bruk**. Visa Creator-användare som har aktiverat med inloggningsbaserad licenshantering och vars licenser används.
- **senast använd**. Visar när inloggningsbaserad licenshantering\-klienten användes senast.
- **ej tilldelade**. Visar vilka inloggningsbaserad licenshantering\-aktiverade Creator-licenser som för tillfället inte är tilldelade.
- **användarnamn**. Visar de inloggningsbaserad licenshantering\-aktiveringar som används av den angivna användaren.

När du hovrar över filterkortet visas en snabbmenyikon. Klicka på ikonen för att ange om vyn ska omfatta data som matchar filtret (standard) eller utesluta data som matchar filtret:

![En listrutemeny med två alternativ: Inkludera värden och Exkludera värden.](/tableau/current/sv-se/server-linux/sv-se/Img/filter_include_exclude.png)

## **Vilka Creator-licenser har använts under de senaste <nn> dagarna?**

I det här området på instrumentpanelen visas en lista med tre typer av licenser (aktiverade, använda och ej tilldelade). Om du hovrar över en som markerats som aktiverad, använd eller ej tilldelad visas information om bl.a. den här Tableau-kopians registrerade användare. Sortera listan genom att klicka på en kolumnrubrik.

## **Vilka Creator-licenser har inte använts under de senaste <nn> dagarna?**

I den här delen av instrumentpanelen visas en lista över licenser som inte har använts under den angivna tidsperioden. En tidslinje visar senaste användningsdatum. Om du hovrar över en markering för senast använt visas information, som bland annat registrerad användare för den kopian av Tableau.