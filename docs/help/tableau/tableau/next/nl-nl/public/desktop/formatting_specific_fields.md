---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9b8143cf5011c484c239c97ff99bbd7b48a8ddfc258e27b270fc52097291848
title: Velden en veldlabels opmaken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02145f0bc21f6f5f46bdf1c9a6281687812bbb7105cf3ea9f1baca010ad6161c
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Velden en veldlabels opmaken

U kunt een specifiek veld in een weergave opmaken, evenals afzonderlijke veldlabels. Wanneer u op deze manier opmaakt, worden uw opmaakwijzigingen alleen toegepast op de plek waar het veld in de weergave voorkomt of alleen op een afzonderlijk label.

## Een veld opmaken

In de onderstaande weergave is het veld Maand(Besteldatum) zo opgemaakt dat de kopteksten het Tableau-lettertype Semibold gebruiken, in blauw. U ziet dat de waarden van de koptekst langs de as Winst niet worden beïnvloed.

![Menu met kleurkiezer en een blauwe kleuroptie geselecteerd voor een veld.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/field1.png)

**Om een specifiek veld op te maken:**

1. Klik met de rechtermuisknop (Control+Klik op Mac) op de veld en selecteer Opmaken.
    
    ![Een vervolgkeuzemenu met opties om een veld in de container Rijen op te maken.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/field2.png)
    
    Het deelvenster Opmaken wordt geopend met de instellingen voor het geselecteerde veld.
2. Breng uw wijzigingen aan in het deelvenster Opmaken.
    
    Voor discrete velden, zoals Regio of Klantnaam, kunt u eigenschappen voor lettertype en uitlijning opgeven voor zowel de koptekst als het deelvenster. Voor continue velden, zoals Winst of Verkoop, kunt u de eigenschappen van het lettertype voor het deelvenster en de as opmaken, evenals de kleuren van de getallen en de maatstreepjes. Zie [Assen bewerken](https://help.tableau.com/v0.0/public/desktop/nl-nl/formatting_editaxes.htm) voor meer informatie over overige asopties. De weergave wordt bijgewerkt terwijl u wijzigingen aanbrengt. Zo ziet u snel welke kleuren en opmaken bij uw weergave passen.

## Een veldlabel opmaken

Veldlabels zijn kopteksten voor rijen en kolommen die aangeven welke datavelden worden gebruikt om een weergave te maken. Standaard worden veldlabels getoond in Tableau, maar u kunt ervoor kiezen om deze te verbergen. Wanneer veldlabels worden getoond, verschijnen ze in drie verschillende delen van de weergave: rijen, kolommen en in de hoek. In de onderstaande weergave ziet u een voorbeeld van elk van deze typen veldlabels.

![Labels van de velddatums van categorie en regio/order gehighlight in een visualisatie.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/field_label1.png)

U kunt het lettertype, de arcering, de uitlijning en de scheidingstekens voor elk van deze typen veldlabels opmaken.

**Om een specifiek veldlabel op te maken:**

1. Klik met de rechtermuisknop (Control+Klik op Mac) op het veldlabel en selecteer Opmaken.
2. Geef in het deelvenster Opmaken de instellingen op voor het lettertype, de arcering en uitlijning van veldlabels.

**Opmerking:** Wanneer u meerdere dimensies in de containers Rijen en Kolommen hebt, worden de veldlabels naast elkaar in de tabel weergegeven. Elk veldlabel wordt van de andere gescheiden door een schuine streep. Geef een ander scheidingsteken op in het deelvenster Opmaken.