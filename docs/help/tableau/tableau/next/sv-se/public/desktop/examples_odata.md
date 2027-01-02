---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c73c8f4e0796dfcbc5853e070e3fcbc207575a1600b6f727fc190a64b5c66bc
title: OData
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/examples_odata.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 666980803757f6a21cd650553362255cc5835153d1e5421b434d101ef7f28b9f
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# OData

I den här artikeln beskrivs hur du ansluter Tableau till en OData-datakälla. Tableau kan ansluta till OData V1, V2 och V4.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- URL för den server som du vill ansluta till
- Inloggningsuppgifter (användarnamn och lösenord) vid behov

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du OData. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    1. I **Server** skriver du något av följande:
        - En tjänst-URL för åtkomst till alla flöden i tjänsten.
        - En flödes-URL för att komma åt en specifik dataflöde.
    2. I listrutan **Autentisering** väljer du autentiseringsläget för den här anslutningen.
        
        - Om du väljer Användarnamn och Lösenord skriver du även ett användarnamn och lösenord.
        
        - Annars väljer du **Ingen autentisering**.
    3. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
        
        Obs! Om du publicerar datakällan till Tableau Server eller Tableau Cloud är datakällans namn begränsat till 255 tecken. Längre namn orsakar ett `RepositoryException` \-fel.
    2. Välj bladflik för att starta analysen.

## Stöd för OData-koppling

- OData-kopplingen stöder endast extrakt, vilket innebär att vissa OData V4-funktioner inte stöds. Till exempel interaktiva frågeargument som `$expand` eller`$select`.
- Tableau stöder dessa OData-versioner och -format:
    - OData V1 och V2 – Vi har stöd för OData XML/Atom-format för flödessvar.
    - OData V4 och V4.01 - Vi har stöd OData-JSON-format för flödessvar.
- Tableau antar att metadata för alla OData-tjänster som stöds är i XML-format.
- Insamlingsvärderade egenskaper stöds inte. Tableau tolkar dem som null-värden.

**Obs!** Tableau kan inte garantera att data ansluts och extraheras om du använder en OData-tjänst från en annan tillverkare, t.ex. Intelex, eller en OData-feed. Tableau kundsupport erbjuder en grundläggande nivå av felsökning för OData-anslutningar från andra tillverkare. Tableau kundsupport har inte tillgång till Apache Olingo-biblioteket. Kontakta din systemadministratör för djupgående OData-felsökning.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/v0.0/public/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/v0.0/public/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.