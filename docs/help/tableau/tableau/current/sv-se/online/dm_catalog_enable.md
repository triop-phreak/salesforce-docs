---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 417a2fda2b75bce10d3ab9e0bc4d64166985330a77c7a21c5373586829b59572
title: Aktivera Tableau Catalog
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/sv-se/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a385e77b45a41465d29a9e5ef70af0f8021329cce1eda00bda676217a4a920cf
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm) identifierar och indexerar allt innehåll på Tableau Cloud-platsen eller Tableau Server, inklusive arbetsböcker, datakällor, blad, mätvärden och flöden.(Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).) Indexering används för att samla in information om innehållet eller metadata om schemat och ursprunget för innehållet.Ur metadata identifierar sedan Catalog alla databaser, filer och tabeller som används av innehållet på Tableau Cloud-platsen eller Tableau Server.

Catalog är tillgängligt med Data Management\-licensen.Mer information finns i [Om Data Management](https://help.tableau.com/current/online/sv-se/dm_overview.htm).

Utöver Catalog kan metadata om innehållet även öppnas från både [Tableaus metadata-API](https://help.tableau.com/current/api/metadata_api/sv-se/index.html) och Tableau REST API med [Metadata-metoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm).

## Catalog i Tableau Cloud

Catalog aktiveras automatiskt om Tableau Cloud\-platsen har Data Management.

Om du har Tableau Cloud Standard och uppgraderar till en version som inkluderar Data Management, måste en platsadministratör aktivera Catalog en gång:

1. Logga in på Tableau Cloud med din administratörsinloggning.
2. Klicka på Inställningar i den vänstra navigeringsrutan.
3. Markera kryssrutan Aktivera Tableau Catalog på fliken Allmänt under Tableau Catalog.

När Tableau Cloud\-platsen har Data Management indexeras innehållet som finns på Tableau Cloud\-platsen.Hur lång tid det tar att indexera innehållet beror på hur mycket innehåll du har.När innehållet har indexerats övervakar Catalog nypublicerat innehåll och andra förändringar av resurser och fortsätter att indexera i bakgrunden.

Om platsen nedgraderas till Standard inaktiveras Catalog.

## Felsöka Catalog

Det kan hända att du eller någon användare stöter på ett av följande fel vid användning av Catalog.

#### Meddelanden om överskriden tidsgräns och nodgräns

För att säkerställa att Catalog-uppgifter som måste returnera ett stort antal resultat inte tar upp alla -resurser har Catalog både tidsgränser och nodgränser.

- **Timeout-gräns**
    
    När uppgifter i Catalog når timeout-gränsen får du och användarna följande meddelande:
    
    ”_Visar delresultat. Tidsgränsen för förfrågan överskreds.Försök igen senare._” eller TIME\_LIMIT\_EXCEEDED
- **Nodgräns**
    
    När uppgifter i Catalog når nodgränsen får du och användarna följande meddelande:
    
    NODE\_LIMIT\_EXCEEDED