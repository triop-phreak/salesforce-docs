---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ebbf1d6ecda3ecf65c1fe85e69e30ae68ef00c589f383bddfdc1e8d349eb790
title: Databronnen opslaan
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/export_connection.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/export_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8d4a5bda3aa42bb7299b4354e0d8721ebb253a38a8187bf9b6e07dadd8cbb84
description: Save a data source to a .tds or .tdsx file to reuse or share locally.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronnen opslaan

Als u een dataverbinding hebt gemaakt die u mogelijk wilt gebruiken met andere werkmappen of wilt delen met collega's, kunt u de databron exporteren (opslaan) naar een bestand. Mogelijk wilt u dit ook doen als u gekoppelde tabellen, standaardeigenschappen of aangepaste velden (zoals groepen, sets, berekende velden en velden in een bin) aan het deelvenster Data hebt toegevoegd.

**Opmerking:** in dit onderwerp wordt beschreven hoe u een databron die u opnieuw gebruikt lokaal opslaat als u deze niet publiceert naar Tableau Server of Tableau Cloud. Zie [Databronnen en werkmappen publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_overview.htm) voor informatie over het delen van databronnen op een server.

## Opties voor het opslaan van een lokale databron

U kunt een databron opslaan in een van de volgende indelingen:

![Het pictogram Verbinding exporteren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/export_connection3.png)Databron (.tds): bevat alleen de informatie die u nodig hebt om verbinding te maken met de databron, waaronder het volgende:

- Type databron
- Verbindingsgegevens die op de databronpagina is opgegeven, bijvoorbeeld het adres van de databaseserver, de poort, de locatie van lokale bestanden, tabellen
- Groepen, sets, berekende velden, bins
- Standaardveldeigenschappen, bijvoorbeeld getalopmaak, aggregatie en sorteervolgorde

Gebruik deze indeling als iedereen die de databron gaat gebruiken toegang heeft tot het onderliggende bestand of de onderliggende database die in de verbindingsgegevens is gedefinieerd. De onderliggende data zijn bijvoorbeeld een csv-bestand op uw computer en u bent de enige die het bestand gebruikt. Het kan ook zijn dat de data op een cloudplatform wordt gehost en dat al uw collega's dezelfde toegang hebben als u.

![Het pictogram Verbinding exporteren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/export_connection4.png)Databronpakket (.tdsx): bevat alle informatie in het databronbestand (.tds), evenals een kopie van alle lokale bestandsgebaseerde data of extracten.

Een databronpakket is een enkel gezipt bestand. Gebruik deze indeling als u uw databron wilt delen met mensen die geen toegang hebben tot de onderliggende data die in de verbindingsgegevens is gedefinieerd.

## Een databron opslaan

1. Open in Tableau Desktop de werkmap die verbinding heeft met de data die u als bestand wilt opslaan.
2. Klik met de rechtermuisknop (of Control + klik op Mac) bovenaan het deelvenster Data op de naam van de databron en selecteer vervolgens Aan opgeslagen databronnen toevoegen.
3. Voer een bestandsnaam in, selecteer het bestandstype (.tds of .tdsx) en klik vervolgens op Opslaan.

## Uw databron verbinden

Standaard slaat Tableau .tds- en .tdsx-bestanden op in de map Databronnen onder uw Tableau-opslagplaats. Wanneer u de standaardlocatie gebruikt, kunt u verbinding maken met de databron in het venster Verbinding.

![Een verbindingsmenu met een gemarkeerde knop met het label Verkoopverbinding.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/export_connection2.png)

Als u een andere locatie hebt opgegeven, kunt u verbinding maken met de databron door Bestand > Openen te selecteren en er naartoe te navigeren.

## Een databron bijwerken nadat de onderliggende datalocatie is gewijzigd

Als u een lokaal databestand waarnaar een .tds-bestand verwijst verplaatst, wordt u gevraagd om de oorspronkelijke databron te zoeken of te vervangen wanneer u de databron in Tableau probeert te openen. Als u de oorspronkelijke databron vervangt, moet de vervangende data van hetzelfde type zijn (bijvoorbeeld Excel of MySQL). Om te voorkomen dat u een specifiek bestandspad opslaat, slaat u de databron op als een .tdsx-bestand.