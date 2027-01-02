---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b0884d55e6ec9319b917e56d6ab64c0598a0c8db05cb3e75eb8a1dfa63fdde5
title: Lägg till återstående användare till Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67b7aada0f1c6f973528a66be59991f8e8a191c6f7909fcae1532cf0e51f967c
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till återstående användare till Tableau Cloud

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

När allt innehåll har migrerats och alla projekt, grupper och behörigheter ställts in, kan du lägga till resten (eller alla) av användarna.

I det här avsnittet beskriver vi hur man lägger till användare på en plats. Molnadministratörer kan använda Tableau Cloud Manager för att lägga till eller ta bort användare och ändra deras platsroller på flera olika platser. Mer information finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

## Lägg till användare

Direkt när användare läggs till får de åtkomst till innehållet. Se till att följa procedurerna i [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm) innan användare läggs till.

Vi rekommenderar även att du läser om användarplatsroller innan migreringen sker till Tableau Cloud. Se [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm).

Du kan lägga till användare manuellt såsom visas nedan. Se [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm) om du har många användare och vill importera dem i grupper med en CSV-fil.

### Lägga till användare manuellt

1. Välj **Användare** när du har loggat in på platsen Tableau Server.
2. Klicka på Lägg till användare på sidan Användare och klicka sedan på Lägg till användare efter användarnamn.
    
    ![](/tableau/current/sv-se/guides/migration/sv-se/Img/users_add_online.png)
3. Välj den autentiseringsmetod som du vill att importerade användare ska använda för att logga in på Tableau Cloud. Om ingen autentisering har konfigurerats för platsen tilldelas importerade användare Tableau-inloggning med flerfaktorsautentisering.
    
    **Obs!** Du kan gå till sidan Användare för att ändra användarnas autentiseringstyp när som helst efter att användarna har lagts till.
4. I textrutan **Ange användarnamn** anger du användarnas användarnamn (i e-postadressformat). Om du lägger till fler än en användare skiljer du namnen åt med semikolon.
    
    Exempel: _t.dahlgren@företag.se; j.johansson@företag.se; h.nilsson@företag.se_
5. Välj en platsroll i listrutan för att tilldela den platsrollen till alla användare som du lägger till.
    
    Information om definitioner för platsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm).
6. Klicka på Lägg till användare.

Om en ny användares användarnamn redan är kopplat till ett konto på tableau.com uppmanas användaren att logga in med den befintliga e-postadressen och det befintliga lösenordet för det kontot.

Om en ny användares användarnamn inte är kopplat till ett konto på tableau.com uppmanas användaren att tillhandahålla för- och efternamn och ett lösenord.

Innan användaren har tillhandahållit de här värdena visas en punkt före deras e-postadress i användarlistan för Tableau Server. Exempel:

`.snguyen@example.com`

När användaren har loggat in uppdateras posten så att det fullständiga namnet visas. Exempel:

`Susan Nguyen`

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. **Du är här**: Lägga till användare i Tableau Cloud
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)