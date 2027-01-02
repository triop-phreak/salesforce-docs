---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f09e1eae39fc66ee33c51814f38807535314f762fc3ce35ecd0570eb7cdca12b
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fcb7ff92adf135807940a01aad2caa3fa99f562ade41e92f7bfbc1180515bc8
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Azure Data Lake Storage Gen2

In dit artikel wordt beschreven hoe u verbinding maakt met Azure Data Lake Storage Gen2 en hoe u de databron instelt.

## Voordat u begint

Bekijk de items in de volgende lijst voordat u begint.

- Houd uw accountgegevens voor Azure Active Directory via OAuth bij de hand
- Zoek de URL op voor uw Azure-opslageindpunt
- Tableau ondersteunt alleen OAuth voor verificatie. Om verificatie toe te staan moet u 'connectors.tableau.com' op de acceptatielijst zetten.

**Opmerking**: Deze connector gebruikt alleen de standaardtenant voor uw Azure-account. Azure Data Lake Storage Gen2-resources kunnen alleen in Tableau worden gebruikt, als ze aan de standaardtenant zijn gekoppeld.

## Aanbeveling

### Een aangepaste OAuth-client instellen om het IT-beleid van uw bedrijf te gebruiken

Met een aangepaste OAuth-client kunt u uw OAuth-configuratie volledig beheren op basis van uw eigen IT-beleid. De optie om uw eigen OAuth-client te gebruiken, zorgt ervoor dat u niet langer gebonden bent aan de releasecycli van Tableau en het rotatieschema voor de OAuth-client van Tableau. Zie [Aangepaste OAuth configureren voor een site](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm#custom) voor meer informatie over het configureren van een eigen OAuth-client.

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder Verbinding maken Azure Data Lake Storage Gen2. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.
2. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:
    
    1. Meld u met uw Azure-account aan bij Azure Data Lake Storage Gen2. Kies er een uit de lijst, of kies Een ander account gebruiken om uw e-mailadres of telefoonnummer in te voeren.
    2. Selecteer Accepteren zodat Tableau toegang heeft tot uw Azure Data Lake Storage Gen2-data.
    3. Sluit het browservenster wanneer u daarvoor een melding krijgt.
3. Doe het volgende op de databronpagina:
    
    1. Voer op het tabblad Bladeren het Azure-opslageindpunt voor uw Azure-account in.
        
        **Opmerking**: Voor het opslagaccount moet 'Data Lake Storage Gen2' zijn ingeschakeld.
    2. Navigeer naar het bestand dat u wilt gebruiken en selecteer het.
    
    of
    
    - Ga naar het tabblad Bestands-URL en voer de URL voor het bestand in.

### Over Azure-opslagaccounts

Wanneer u Tableau gebruikt met Azure Data Lake Storage Gen2, moet het door u gebruikte opslagaccount met ten minste een van de volgende opties zijn geconfigureerd:

- Leesrechten die expliciet zijn verleend voor de bestanden waartoe u toegang wilt (lezen/uitvoeren voor mappen)
- De rol Opslagblob-datalezer of Opslagblob-dataeigenaar is aan het account toegewezen

Zie [Een opslagaccount maken voor gebruik met Azure Data Lake Storage Gen2](https://learn.microsoft.com/nl-nl/azure/storage/blobs/create-data-lake-storage-account) op de Microsoft-site voor meer informatie over het configureren van een opslagaccount.

Een Azure-opslagaccount kan meerdere eindpunten hebben die aan verschillende services zijn gekoppeld. In Tableau maakt u verbinding met het opslageindpunt dat is ingeschakeld voor 'Data Lake Storage Gen2'.

Wanneer het opslagaccount is geconfigureerd, moeten deze CORS-opties voor de Blob-service worden ingeschakeld om de juiste toegang vanuit Tableau mogelijk te maken:

Toegestane oorsprongen ingesteld op "\*" toegestane methoden ingesteld op "OPTIES OPHALEN"

Toegestane kopteksten ingesteld op "\*"

Een Azure-opslagaccount kan meerdere eindpunten hebben die aan verschillende services zijn gekoppeld. In Tableau maakt u verbinding met het opslageindpunt dat is ingeschakeld voor 'Data Lake Storage Gen2'.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.