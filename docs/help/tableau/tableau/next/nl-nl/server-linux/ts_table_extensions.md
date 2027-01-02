---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd2077f4f09a8a67b87673543705fcf30cd98f9ba766fc930d09ee2b21e5dfa5
title: Tabeluitbreidingen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6beac039162b4d4f4318439c8429d1b8d54c0d6f7d3de6c986529e11ea7a748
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
    
    ![verbindingen-menu](/tableau/next/nl-nl/server-linux/nl-nl/Img/new_table_extension.png)
4. (Optioneel) Sleep werkbladen naar het deelvenster voor tabeluitbreidingen.
5. Selecteer een analyse-uitbreiding onder **Een verbinding kiezen**.
    
    ![vervolgkeuzemenu voor analyse-uitbreidingen](/tableau/next/nl-nl/server-linux/nl-nl/Img/choose_analytics_extension.png)
6. Geef uw script op in **Script**.
7. Selecteer **Toepassen**.
8. Kies **Nu bijwerken**. De resultaten verschijnen in het tabblad **Uitvoertabel**.
    
    ![tabel met uitvoerresultaten](/tableau/next/nl-nl/server-linux/nl-nl/Img/table_extension_output_table.png)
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