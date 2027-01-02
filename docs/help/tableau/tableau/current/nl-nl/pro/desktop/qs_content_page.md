---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3931bd0ac45e8c36d797d73f9f486ad364a5b773bf503317d4b07dd3ef1614a5
title: Webinhoud beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31f10f893e85a23d277584f97acfcac8a85d1363624e11d40ac2945aa6a5d71c
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Webinhoud beheren

Gebruik de opties die in dit onderwerp worden beschreven om itembeschrijvingen te bewerken of acties uit te voeren, zoals het verplaatsen of hernoemen van items op uw Tableau-site. De opties die voor u beschikbaar zijn, zijn gebaseerd op uw siterol en machtigingen.

**Opmerking:** Als Tableau Catalog op uw site is ingeschakeld, kunt u beschrijvingen toevoegen aan velden op een gepubliceerde databronpagina. U krijgt ook toegang tot externe assets (databases en tabellen). Sommige opties voor externe assets verschillen van de opties voor Tableau-inhoud (project, werkmappen, weergaven, databronnen, datarollen en flows).

Tableau Catalog is beschikbaar als onderdeel van Databeheer voor Tableau Server en Tableau Cloud. Zie Over Tableau Catalog in de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie.

## Toegangsopties

Bovenaan de pagina van elk item worden de naam van het item en de eigenaar of contactpersoon weergegeven. Op sommige pagina's wordt mogelijk aanvullende informatie weergegeven, zoals een beschrijving van het item of de datum waarop het item voor het laatst is gewijzigd.

![Inhoudsopties](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_menus.png)

U kunt de pictogrammen naast de itemnaam gebruiken om:

- **A** - het item toe te voegen aan uw [favorieten](https://help.tableau.com/current/pro/desktop/nl-nl/favorites.htm);
- **B** - de details van het item te bekijken;
- **C** - [acties uit te voeren](#ContentActions) voor het item.

## Beschrijvingen toevoegen of bewerken

Met beschrijvingen kan iedereen in uw organisatie gemakkelijker de juiste items vinden. Als u eigenaar bent van het item of over de juiste machtigingen beschikt, kunt u de beschrijving van het item bewerken.

### Projecten, werkmappen en databronnen beschrijven

1. Selecteer Verkennen in het navigatiedeelvenster.
2. Navigeer naar het project, de werkmap of de databron die u wilt beschrijven.
3. Klik op het Details-pictogram ![i-pictogram](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/i_icon.png).
4. Klik op Bewerken rechts van Over.
5. Voer in het veld Over een beschrijving in. U kunt de tekst in een bericht vetgedrukt, onderstreept en cursief opmaken, en een link of afbeelding toevoegen. Om tips voor tekstopmaak te zien, klikt u op Opmaaktips weergeven onder het tekstvak.
6. Klik op Opslaan.

![Projectbeschrijving](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/description_project.png)

Vanaf juni 2024 kunt u in Tableau Cloud, als zowel Tableau Catalog als AI in Tableau zijn ingeschakeld, een concept van werkmap- en databronbeschrijvingen laten opstellen door generatieve AI. Zie [AI gebruiken om een concept op te stellen van werkmap-, databron- en tabelbeschrijvingen](#gen-ai-description) voor meer informatie.

### Statistieken, datarollen, Data opvragen-lenzen en verzamelingen beschrijven

1. Selecteer Verkennen in het navigatiedeelvenster.
2. Navigeer naar de inhoud die u wilt beschrijven.
3. Voor statistieken en datarollen wijst u met de muis de koptekst Beschrijving aan en klikt u ergens op de grijze achtergrond die verschijnt. (De verouderde functie Statistieken is in februari 2024 buiten gebruik gesteld voor Tableau Cloud en in Tableau Server versie 2024.2. Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor meer informatie.)
    
    ![Beschrijving van statistiek](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/description_metric.png)
    
    Voor lenzen en verzamelingen beweegt u de muis over de beschrijvingstekst en klikt u ergens op de grijze achtergrond die verschijnt.
    
    ![Beschrijving van verzameling](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/collections_description.png)
4. Voer een beschrijving in en klik vervolgens op Opslaan.

### Flows beschrijven

1. Selecteer Verkennen in het navigatiedeelvenster.
2. Selecteer Alle flows in het vervolgkeuzemenu.
3. In de kolom Naam selecteert u de flow die u wilt beschrijven.
4. Op het tabblad Overzicht klikt u op het bewerkingspictogram naast Beschrijving.
5. Voer een beschrijving in. U kunt de tekst in een bericht vetgedrukt, onderstreept en cursief opmaken, en een link of afbeelding toevoegen. Om tips voor tekstopmaak te zien, klikt u op Opmaaktips weergeven onder het tekstvak.
6. Klik op Opslaan.

![Beschrijving van een flow](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/description_flow.png)

### Databases en tabellen beschrijven (beschikbaar als Tableau Catalog is ingeschakeld)

1. Selecteer Externe assets in het navigatiedeelvenster.
2. Selecteer Databases en bestanden of Tabellen en objecten.
3. In de kolom Naam selecteert u de asset die u wilt beschrijven.
4. Selecteer Beschrijving bewerken in het vervolgkeuzemenu Acties (…) rechts van de naam van de asset.
    
    ![Het dialoogvenster Beschrijving bewerken openen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/description_database.png)
5. In het dialoogvenster Beschrijving bewerken voert u een beschrijving in. Maak de tekst vetgedrukt, onderstreept en cursief op, en voeg een link of afbeelding toe. Klik op Handleiding voor opmaak onder het tekstvak voor tips voor tekstopmaak.
6. Klik op Opslaan. Het kan even duren voordat uw wijziging wordt weergegeven.

Vanaf juni 2024 kunt u in Tableau Cloud, als zowel Tableau Catalog als AI in Tableau zijn ingeschakeld, een concept van tabelbeschrijvingen laten opstellen door generatieve AI. Zie [AI gebruiken om een concept op te stellen van werkmap-, databron- en tabelbeschrijvingen](#gen-ai-description) voor meer informatie.

### Tabelkolommen beschrijven (beschikbaar als Tableau Catalog is ingeschakeld)

1. Selecteer Externe assets in het navigatiedeelvenster.
2. Selecteer Databases en bestanden of Tabellen en objecten.
3. Selecteer in de lijst de naam van de asset met de kolom die u wilt beschrijven.
4. Selecteer de naam van de kolom op de tabelpagina onder Kolommen.
5. In het dialoogvenster Kolomdetails selecteert u het bewerkingspictogram rechts van Beschrijving.
    
    ![Het dialoogvenster Kolombeschrijving openen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cat_col_description.png)
6. Voer in het veld Beschrijving een beschrijving in. U kunt de tekst in een bericht vetgedrukt, onderstreept en cursief opmaken, en een link of afbeelding toevoegen. Klik op Handleiding voor opmaak onder het tekstvak voor tips voor tekstopmaak.
7. Klik op Opslaan.

Wanneer u de beschrijving toevoegt, kan het even duren voordat uw wijziging wordt weergegeven. Nadat de beschrijving is toegepast, kunt u deze in de kolom Beschrijving op het tabelpaginatabblad Herkomst zien staan.

### Velden in een gepubliceerde databron beschrijven (beschikbaar als Tableau Catalog is ingeschakeld)

1. Selecteer Verkennen in het navigatiedeelvenster.
2. Selecteer Alle databronnen uit het vervolgkeuzemenu.
3. Klik op de naam van de databron om de databronpagina te openen.
4. Selecteer het veld dat u wilt beschrijven op het tabblad Herkomst.
5. In het dialoogvenster Veldgegevens selecteert u het bewerkingspictogram rechts van Beschrijving.
6. Voer in het veld Beschrijving een beschrijving in. U kunt de tekst in een bericht vetgedrukt, onderstreept en cursief opmaken, en een link of afbeelding toevoegen. Klik op Handleiding voor opmaak onder het tekstvak voor tips voor tekstopmaak.
7. Klik op Opslaan.

![Een voorbeeld van het invoeren van een veldbeschrijving](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_writable_descrip_col.png)

Wanneer u de beschrijving toevoegt, kan het even duren voordat uw wijziging wordt weergegeven. Nadat de beschrijving is toegepast, kunt u deze in de kolom Beschrijving op het databronpaginatabblad Herkomst zien staan. Wanneer u een visualisatie bouwt, kunt u de beschrijving op het tabblad Data zien staan door met de muis de veldnaam aan te wijzen.

### Hoe veldbeschrijvingen worden overgenomen (als Tableau Catalog is ingeschakeld)

Wanneer er een beschrijving stroomopwaarts van een veld bestaat dat geen lokale beschrijving heeft, neemt dat veld de dichtstbijzijnde stroomopwaartse beschrijving over. Er wordt ook informatie weergegeven over waar de beschrijving vandaan komt.

Bij webauthoring op Tableau Server of Tableau Cloud worden overgenomen beschrijvingen altijd weergegeven. In Tableau Desktop worden overgenomen beschrijvingen alleen weergegeven wanneer u verbonden bent met Tableau Server of Tableau Cloud.

Opmerking: Overgenomen beschrijvingen worden niet weergegeven bij gebruik van virtuele verbindingen in Tableau Desktop of webauthoring.

![Een voorbeeld van een overgenomen beschrijving in Tableau Desktop en Web Authoring](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_descrip_inherit_webauthoring.png)

In Tableau Server en Tableau Cloud worden overgenomen beschrijvingen ook weergegeven op herkomstpagina's en in deelvensters met datadetails.

![Een voorbeeld van een overgenomen beschrijving op herkomstpagina's](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_descrip_inherit_lineage.png)

![Een voorbeeld van een overgenomen beschrijving in het deelvenster Datadetails](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_descrip_inherit.png)

Bij overgenomen beschrijvingen gelden de volgende kanttekeningen. Ze:

- worden niet weergegeven voor berekende velden;
- worden niet ondersteund als uw databron of werkmap meer dan 500 velden bevat;
- worden niet ondersteund als uw databron of werkmap zo groot is dat de overnamequery wordt gepauzeerd.

### AI gebruiken om een concept op te stellen van werkmap-, databron- en tabelbeschrijvingen

Vanaf juni 2024 kunt u in Tableau Cloud, als zowel Tableau Catalog als AI in Tableau zijn ingeschakeld, een concept van werkmap-, databron- en tabelbeschrijvingen laten opstellen door generatieve AI. Deze functie is alleen beschikbaar in Tableau Cloud. Zie [AI in Tableau inschakelen voor uw site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) in de Help bij Tableau Cloud-producten voor informatie over het inschakelen van AI in Tableau.

**Opmerking:** Deze functie maakt gebruik van generatieve AI, die is gebouwd op de Einstein Trust Layer. Uw gegevens blijven veilig en beschermd dankzij gegevens- en privacycontroles die naadloos zijn geïntegreerd in de gebruikerservaring. Zie [Einstein Trust Layer](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) voor meer informatie.

**Een concept van een werkmap- of databronbeschrijving opstellen met behulp van AI**

1. Selecteer het menu Acties (…) voor de asset en vervolgens Beschrijving bewerken....
2. In het dialoogvenster Beschrijving bewerken gebruikt u de knop Concept met AI om een suggestie te genereren op basis van metadata, zoals veldnamen. Klik meerdere keren op de knop Concept met AI om alternatieve suggesties te zien.
3. Pas indien nodig het concept aan. U kunt de tekst wijzigen of opmaken met vet, onderstreept en cursief. U kunt ook een link of een afbeelding toevoegen. Selecteer Handleiding voor opmaak onder het tekstvak voor tips voor tekstopmaak.
4. Selecteer Opslaan.

![Dialoogvenster Beschrijving bewerken met Concept met Einstein-knop](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/catalog-description-draft-with-genai.png)

**Een concept van een tabelbeschrijving opstellen met behulp van AI**

1. Selecteer Externe assets in het navigatiedeelvenster.
2. Selecteer Databases en bestanden of Tabellen en objecten.
3. In de kolom Naam selecteert u de tabel die u wilt beschrijven.
4. Selecteer Beschrijving bewerken in het vervolgkeuzemenu Acties (…) rechts van de tabelnaam.
5. Selecteer de knop Concept met AI om een suggestie te genereren op basis van metadata, zoals tabel- en kolomnamen. Klik meerdere keren op de knop Concept met AI om alternatieve suggesties te zien.
6. Pas indien nodig het concept aan. Maak de tekst vetgedrukt, onderstreept en cursief op, en voeg een link of afbeelding toe. Klik op Handleiding voor opmaak onder het tekstvak voor tips voor tekstopmaak.
7. Klik op Opslaan.

## Toegang tot uw inhoud

Om de inhoud te zien die u bezit, klikt u op uw profielafbeelding of initialen bovenaan de pagina en klikt u vervolgens op Mijn inhoud.

![Uw opties](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_menus_content.png)

Op uw inhoudspagina worden uw gebruikersgegevens en de inhoud waarvan u de eigenaar bent, weergegeven. Op deze pagina hebt u ook toegang tot uw meldingen, abonnementen en accountinstellingen. Zie [Uw accountinstellingen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm) voor meer informatie.

![Uw inhoudspagina](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_mypage.png)

Voor de weergaven die u bezit, kunt u zien welke gebruikers naar een bepaalde weergave hebben gekeken door te selecteren **Wie heeft deze weergave bekeken?**.

![Afbeelding van Wie heeft deze weergave bekeken? geselecteerd in het actiemenu](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_actions_who.png)

## Acties uitvoeren

Klik op de selectievakjes om items te selecteren en klik vervolgens op het Acties\-vervolgkeuzemenu om toegang te krijgen tot de opdrachten die voor die items beschikbaar zijn.

Als u geen machtiging hebt om een actie uit te voeren op het geselecteerde item, wordt de actie uitgeschakeld. Als u meerdere items selecteert en u geen machtiging hebt om een actie uit te voeren op een van de geselecteerde items, krijgt u een foutmelding wanneer u de actie op dat item probeert uit te voeren.

![Menu Acties](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/navigate_select_content.png)

**Opmerking:** Voor verschillende soorten items zijn verschillende acties beschikbaar. Als u meer dan één type selecteert, bijvoorbeeld een werkmap en een databron, worden de acties die u ziet, beperkt tot de acties die de typen gemeen hebben.

Open het actiemenu voor het item dat u momenteel hebt geopend door op … bovenaan de pagina te klikken. Dit actiemenu is uitgeschakeld als u selectievakjes voor andere items op de pagina hebt geselecteerd. Gebruik in plaats daarvan het hierboven weergegeven actiemenu om de aangevinkte items te wijzigen.

![Toegang tot actie voor inhoud die momenteel geopend is](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mycontent_wkbk_actions.png)

In de rasterweergave hebt u vanuit de rechterbenedenhoek van een miniatuur toegang tot het actiemenu.

![Acties openen vanuit miniatuur](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/actions_content_ellipse_thumb.png)

In de lijstweergave hebt u toegang tot het actiemenu rechts van de naam van het item.

![Acties openen vanuit lijst](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/actions_content_ellipse_list.png)

### Inhoud verwijderen

Om inhoud te kunnen verwijderen, moet u aan een van de volgende criteria voldoen:

- een siterol hebben van Explorer (kan publiceren) of Creator EN de mogelijkheid hebben om de inhoud te verwijderen;
- de eigenaar van de inhoud zijn.
- Als het item zich in een project bevindt en niet in de persoonlijke ruimte: u moet de projecteigenaar of projectleider van de locatie zijn waar de inhoud zich bevindt.

Zie [Effectieve machtigingen](https://help.tableau.com/current/server/nl-nl/permission_effective.htm) voor meer informatie over de manier waarop machtigingen en siterollen zich tot elkaar verhouden.

> [!TIP]
> 
> Wees voorzichtig bij het verwijderen van inhoud van uw site. Verwijderen is een permanente actie voor alle soorten inhoud, behalve voor weergaven.

Om inhoud te verwijderen:

1. Selecteer Verkennen in het navigatiedeelvenster.
2. Navigeer naar de inhoud die u wilt verwijderen.
3. Selecteer Verwijderen in het vervolgkeuzemenu Acties (…).

Sommige onderdelen van uw site, zoals verzamelingen, aanbevelingen en externe middelen, bevatten links of verwijzingen naar items. Deze links of verwijzingen hebben geen invloed op de items zelf. U kunt een item uit een collectie verwijderen of een aanbeveling verbergen zonder dat u zich zorgen hoeft te maken dat u het oorspronkelijke item verwijdert.

#### Gevolgen van het verwijderen van inhoud

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>Type inhoud</th><th>Gevolg</th></tr></thead><tbody><tr><td>Werkmappen, statistieken, flows en datarollen</td><td>De inhoud wordt permanent verwijderd. U kunt deze actie niet ongedaan maken.</td></tr><tr><td>Weergaven</td><td>De weergave wordt van de site verwijderd, maar is nog steeds toegankelijk als u de werkmap bewerkt of downloadt. Het effect is hetzelfde als wanneer de weergave bij publicatie verborgen zou zijn. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_howto.htm#show-hide" class="xref">Bladen weergeven of verbergen</a> voor meer informatie.</td></tr><tr><td>Projecten</td><td><p>Het project en alle Tableau-inhoud binnen het project worden permanent verwijderd.</p><p>Externe assets worden verplaatst naar het <span class="uicontrol">Standaardproject voor externe assets</span>. (In Tableau Server 2022.3 en eerder zijn externe assets irrelevant, omdat ze zich in eerste instantie niet in een map kunnen bevinden.)</p></td></tr><tr><td>Verzamelingen</td><td>De verzameling wordt permanent verwijderd, maar de items die aan de verzameling zijn toegevoegd, worden niet verwijderd.</td></tr></tbody></table>