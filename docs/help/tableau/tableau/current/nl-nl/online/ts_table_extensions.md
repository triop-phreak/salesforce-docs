---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b10090dee461c5509ae1751a9cb2477bfc95e883834f13b67c76e5c10f67d7f9
title: Tabeluitbreidingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/online/nl-nl/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17b303ba7187f9f630add31ff1a7e8b37a34feacd8a350169409d135b9fe851d
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tabeluitbreidingen

Met behulp van tabeluitbreidingen kunt u nieuwe datatabellen maken met een script voor analyse-uitbreidingen. U kunt een aangepast TabPy- of Rserve-script schrijven en optioneel een of meer invoertabellen toevoegen. Tabeluitbreidingen worden ondersteund door Tableau Cloud, Tableau Server en Tableau Desktop. Dit document richt zich op Tableau Server.

**Opmerking:** de data worden vernieuwd telkens wanneer u een werkmap opent of een databron vernieuwt.

### Voordelen

Tabeluitbreidingen bieden de volgende voordelen voor zowel nieuwe als ervaren gebruikers.

- Snellere dataverwerking
- Low-code-editor
- Kan worden geïntegreerd met [Data opvragen](https://help.tableau.com/current/server/nl-NL/ask_data.htm) En [Data uitleggen](https://help.tableau.com/current/server/nl-nl/explain_data_basics.htm)
- Kan worden geïntegreerd met TabPy en Rserve
- Resultaten kunnen worden gebruikt om dashboards of visualisaties te maken.

## Vereisten

Voordat u tabeluitbreidingen kunt gebruiken, moet u de volgende lijst invullen.

- Een analyse-uitbreiding configureren
    - Zie [Verbindingen met Analytics-uitbreidingen configureren](https://help.tableau.com/current/server/nl-nl/config_r_tabpy.htm) (in het Engels) voor meer informatie.
- Uw werkmap publiceren

## Een tabeluitbreiding maken

Voer de volgende stappen uit om een nieuwe tabeluitbreiding te maken.

1. Open een gepubliceerde werkmap.

**Opmerking:** de werkmap moet worden gepubliceerd voordat u een tabeluitbreiding kunt toevoegen.

3. Kies **Nieuwe tabeluitbreiding** onder **Bladen**.
    
    ![verbindingen-menu](/tableau/current/nl-nl/online/nl-nl/Img/new_table_extension.png)
4. (Optioneel) Sleep werkbladen naar het deelvenster voor tabeluitbreidingen.
5. Selecteer een analyse-uitbreiding onder **Een verbinding kiezen**.
    
    ![vervolgkeuzemenu voor analyse-uitbreidingen](/tableau/current/nl-nl/online/nl-nl/Img/choose_analytics_extension.png)
6. Geef uw script op in **Script**.
7. Selecteer **Toepassen**.
8. Kies **Nu bijwerken**. De resultaten verschijnen in het tabblad **Uitvoertabel**.
    
    ![tabel met uitvoerresultaten](/tableau/current/nl-nl/online/nl-nl/Img/table_extension_output_table.png)
9. Voer in het veld **Naam** een unieke naam voor uw nieuwe tabeluitbreiding in.
10. Ga naar het tabblad Blad en publiceer de werkmap om deze op te slaan.

**Opmerking:** als u de invoertabel bewerkt, moet u opnieuw op **Toepassen** drukken voordat u de bijgewerkte uitvoertabeldata kunt zien of gebruiken.

> [!TIP]
> 
> **Probleemoplossingstip**: als in uw tabeluitbreiding een fout optreedt, gebruik dan de ronde knop **Data****bron** **vernieuwen** naast de knop **Opslaan**.

### **Tabeluitbreidingen versus analyse-uitbreidingen**

Tableau heeft een aantal verschillende functies met 'uitbreiding' in de naam. Hoewel sommige van deze producten niet gerelateerd zijn, zijn tabeluitbreidingen en analyse-uitbreidingen dat wel. De functie voor tabeluitbreidingen is afhankelijk van een verbinding met een analyse-uitbreiding. Laten we elke functie eens nader bekijken.

#### Tabeluitbreidingen

Met de functie voor tabeluitbreidingen kunt u werkmapberekeningen maken die data en een verwerkingsscript naar uw analyse-uitbreiding sturen. De geretourneerde resultaten worden weergegeven als een tabel op het tabblad Databron en als meetwaarden en dimensies in de werkmap.

#### Analyse-uitbreidingen

Met behulp van de functie voor analyse-uitbreidingen kunt u de dynamische berekeningen van Tableau uitbreiden met programmeertalen zoals Python en met externe tools en platforms. Nadat u een verbinding met een analyse-uitbreiding hebt gemaakt, kunt u via berekende velden communiceren met uw externe server. Zie [Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/server/nl-nl/config_r_tabpy.htm) (in het Engels) voor meer informatie.