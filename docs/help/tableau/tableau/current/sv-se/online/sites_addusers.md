---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f1f58b8f2946c476061706a2d5ba591ccfdef0156bdde9d72ee3edc39c91eab
title: Lägga till användare på en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/sv-se/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1f4596a5b8e96f14d76073725345b8e0a90d24af37e012912a055bf9bbae6e2
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till användare på en plats

Alla som behöver åtkomst till Tableau Cloud – oavsett om de vill bläddra i, publicera, redigera innehåll eller administrera platsen – måste läggas till som användare. Administratörer har följande alternativ för att lägga till användare:

- Ange användarnas användarnamn (e-postadresser) individuellt.
- [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm) via en CSV-fil som du skapar med [Riktlinjer för import av CSV-fil](https://help.tableau.com/current/online/sv-se/csvguidelines.htm).

Det här ämnet är avsett för platsadministratörer och diskuterar hur man lägger till användare på platsnivå. För molnadministratörer som lägger till användare till Tableau Cloud Manager, se [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

### Lägga till användare

1. Välj **Användare** när du har loggat in på platsen Tableau Cloud.
2. Klicka på Lägg till användare på sidan Användare och klicka sedan på Lägg till användare efter användarnamn.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/users_add_online.png)
3. Välj den autentiseringsmetod som du vill att importerade användare ska använda för att logga in på Tableau Cloud. Om ingen autentisering har konfigurerats för platsen tilldelas importerade användare Tableau-inloggning med flerfaktorsautentisering.
    
    **Obs!** Du kan gå till sidan Användare för att ändra användarnas autentiseringstyp när som helst efter att användarna har lagts till.
4. I textrutan **Ange användarnamn** anger du användarnas användarnamn (i e-postadressformat). Om du lägger till fler än en användare skiljer du namnen åt med semikolon.
    
    Exempel: _t.dahlgren@företag.se; j.johansson@företag.se; h.nilsson@företag.se_
5. Välj en platsroll i listrutan för att tilldela den platsrollen till alla användare som du lägger till.
    
    Information om definitioner för platsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm).
6. Klicka på Lägg till användare.

Om en ny användares användarnamn redan är kopplat till ett konto på tableau.com uppmanas användaren att logga in med den befintliga e-postadressen och det befintliga lösenordet för det kontot.

Om en ny användares användarnamn inte är kopplat till ett konto på tableau.com uppmanas användaren att tillhandahålla för- och efternamn och ett lösenord.

Innan användaren har tillhandahållit de här värdena visas en punkt före deras e-postadress i användarlistan för Tableau Cloud. Exempel:

`.snguyen@example.com`

När användaren har loggat in uppdateras posten så att det fullständiga namnet visas. Exempel:

`Susan Nguyen`