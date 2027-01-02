---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d3eaf2c24aa05eb1f765db502d4a32650a1929731e82b6ca5c837e012a9102c
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e07025b05dcc4ef50ba31608d4f1774302ac6b05e2a6bacac8c04353c0845228
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Azure Data Lake Storage Gen2

I den här artikeln beskrivs hur du ansluter Azure Data Lake Storage Gen2 och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du granska objekten i följande lista.

- Hämta dina inloggningsuppgifter för Azure Active Directory via OAuth
- Hämta URL:en för din Azure-lagringsslutpunkt
- Tableau har bara stöd för OAuth som autentisering. Om du vill tillåta autentisering måste du lägga till ”connectors.tableau.com” i godkännandelistan.

**Obs!** Den här kopplingen använder bara ditt Azure-kontos standardklient. Om du vill använda Azure Data Lake Storage Gen2-resurser med Tableau måste de vara associerade med standardklienten.

## Rekommendation

### Konfigurera en anpassad OAuth-klient till att använda företagets IT-policyer

Med en anpassad OAuth-klient går det att helt styra OAuth-konfigurationen enligt företagets egna IT-policyer. Alternativet att använda en egen OAuth-klient gör att du inte behöver vara bunden till Tableaus utgivningscykler och Tableaus rotationsschema för OAuth-klienten. Mer information om hur du konfigurerar en egen OAuth-klient finns i [Konfigurera anpassad OAuth för en plats](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm#custom).

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Azure Data Lake Storage Gen2 under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server.
2. I den flik som Tableau öppnar i webbläsaren gör du följande:
    
    1. Logga in på Azure Data Lake Storage Gen2 med ditt Azure-konto. Välj ett alternativ i listan eller välj Använd ett annat konto och ange din e-postadress eller ditt telefonnummer.
    2. Välj Godkänn så att Tableau får åtkomst till dina Azure Data Lake Storage Gen2-data.
    3. När webbläsaren när du uppmanas att göra det.
3. På sidan Datakälla gör du följande:
    
    1. Ange ditt Azure-kontos Azure-lagringsslutpunkt på fliken Bläddra.
        
        **Obs!** Lagringskontot måste ha ”Data Lake Storage Gen2” aktiverat.
    2. Navigera till den fil du vill använda och välj den.
    
    Eller
    
    - Ange filens URL på fliken Fil-URL.

### Om Azure-lagringskonton

När du använder Tableau med Azure Data Lake Storage Gen2 måste det lagringskonto som du använder ha konfigurerats med minst ett av följande:

- Uttryckligen beviljad behörighet för de filer som du vill ha åtkomst till (Läsa/Köra för mappar)
- Kontot måste ha tilldelats rollen Storage Blob Data Reader eller Storage Blob Data Owner

Mer information om hur du kan konfigurera ett lagringskonto finns i [Skapa ett lagringskonto som ska användas med Azure Data Lake Storage Gen2](https://docs.microsoft.com/sv-se/azure/storage/blobs/create-data-lake-storage-account) på Microsofts webbplats.

Ett Azure-lagringskonto kan ha flera slutpunkter associerade med olika tjänster. I Tableau ansluter du till den lagringsslutpunkt som har aktiverats för ”Data Lake Storage Gen2”.

När du har konfigurerat lagringskontot måste du få det att aktivera följande CORS-alternativ för blobtjänsten så att den får korrekt åtkomst från Tableau:

Tillåtna ursprung inställda på ”\*” Tillåtna metoder inställda på ”GET, OPTIONS”

Tillåtna rubriker inställda på ”\*”

Ett Azure-lagringskonto kan ha flera slutpunkter associerade med olika tjänster. I Tableau ansluter du till den lagringsslutpunkt som har aktiverats för ”Data Lake Storage Gen2”.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.