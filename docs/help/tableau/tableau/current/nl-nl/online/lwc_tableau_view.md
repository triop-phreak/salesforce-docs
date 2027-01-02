---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fd041a70b47311630142d27367d779d17375c95471ad0455e3e964ab61ac260
title: Een Tableau View Lightning-webcomponent configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/nl-nl/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47d30fb9b14b3756e8b8d2cd6c49f5847f3895d77d38a395ef61d1894bf6a945
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Tableau View Lightning-webcomponent configureren

Met het Tableau View Lightning-webcomponent (LWC) kunnen Salesforce-klanten ingesloten Tableau-weergaven vanuit Tableau Cloud of Tableau Server naar Salesforce Lightning-pagina's slepen. Tableau View LWC ondersteunt insluiting op app-, start- en recordpagina's, evenals op Experience Cloud-pagina's.

Zie [Tableau Lightning-webcomponenten configureren](https://help.tableau.com/current/online/nl-nl/lwc_seamless_auth.htm) voor instructies om een Tableau LWC in te schakelen, een vertrouwde URL toe te voegen, naadloze verificatie en hosttoewijzing in te stellen en een component aan een Lightning-pagina toe te voegen.

Wanneer u een Tableau View LWC aan uw Lightning-pagina hebt toegevoegd, configureert u de componentvelden.

ComponentveldBeschrijving<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Componentveld</strong></td><td><strong>Beschrijving</strong></td></tr><tr><td>URL voor de Tableau-weergave</td><td><p>Dit veld is vereist. Voer de URL in voor de Tableau-weergave die u wilt insluiten.</p><p>Om de URL te vinden, opent u een nieuw tabblad en zoekt u de Tableau-weergave die u wilt insluiten. Selecteer <span class="uicontrol">Delen</span> en vervolgens <span class="uicontrol">Link kopiëren</span>.</p><p><strong>Opmerking</strong>: de URL moet voor een weergave zijn, niet voor een werkmap.</p></td></tr><tr><td>Eenmalige aanmelding inschakelen</td><td>Het aanvinken van dit vakje is vereist als u verificatie op basis van tokens gebruikt.</td></tr><tr><td>Site-ID</td><td>Dit veld is vereist voor naadloze verificatie als er geen hosttoewijzing is opgegeven voor de URL die in het veld <span class="uicontrol">Tableau-weergave</span> is gebruikt. Als er een hosttoewijzing bestaat voor de Tableau-site, wordt de inhoud van dit veld genegeerd.</td></tr><tr><td>Tabbladen tonen</td><td>Vink het vakje aan als u tabbladen wilt weergeven.</td></tr><tr><td>Werkbalk tonen</td><td>Vink het vakje aan als u de werkbalk wilt weergeven.</td></tr><tr><td>Hoogte</td><td>Hoogte in pixels.</td></tr><tr><td>Aangepaste parameters query</td><td>Wordt gebruikt om aangepaste parameters toe te voegen en voor statische filtering van de weergave. Voer in als FieldName=FieldValue (bijvoorbeeld Fabrikant=3M of Regio=Noord).</td></tr><tr><td>Namen UAF-definities</td><td><strong>App-, start- en recordpagina's</strong><p>Maak een keuze uit de UAF-claimdefinities die zijn geconfigureerd in de Tableau UAF-instellingen voor claimdefinities.</p><p>Een definitie toevoegen</p><ol><li value="1"><p>Selecteer <span class="uicontrol">Selecteer…</span>.</p></li><li value="2"><p>Gebruik de pijlen om beschikbare definities naar het veld <span class="uicontrol">Geselecteerd </span>te verplaatsen.</p></li><li value="3"><p>Selecteer <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Experience Cloud-pagina's</strong></p><p>Voer een door komma's gescheiden lijst met namen van UAF-claimdefinities in. Als u definitienamen wilt kopiëren, navigeert u vanuit de Salesforce-app naar de instellingenpagina <span class="uicontrol">Tableau UAF-claimdefinitie</span> en selecteert u <span class="uicontrol">Kopiëren</span>.</p></td></tr><tr><td>Foutopsporingsmodus</td><td>Vink het vakje aan om de foutopsporingsmodus in te schakelen.</td></tr><tr><td>Vernieuwingsschakelaar forceren</td><td>Bij het oplossen van problemen kunt u dit selectievakje aanvinken om alleen dit component te vernieuwen in plaats van de hele pagina van de Lightning-appsamensteller of alle componenten op de Lightning-pagina.</td></tr><tr><td>Componentzichtbaarheid instellen: filters</td><td><p>Maak filters voor wanneer het component moet worden weergegeven. U kunt bijvoorbeeld filteren op een specifieke gebruiker, machtigingen of apparaatvormfactor.</p><p>Een filter toevoegen:</p><ol><li value="1">Selecteer <span class="uicontrol">Filter toevoegen</span>.</li><li value="2">Kies <span class="uicontrol">Selecteren</span> om een veld te selecteren waarop u wilt filteren.</li><li value="3">Maak uw selectie compleet en selecteer vervolgens <span class="uicontrol">Gereed</span>.</li><li value="4">Selecteer <span class="uicontrol">Gereed</span> om uw filter op te slaan.</li></ol><p><strong>Belangrijk</strong>: U moet veldnamen invoeren zoals ze zijn gedefinieerd in de databron. Als de databron bijvoorbeeld in het Engels is, maar de velden van de databron voor een gebruiker naar het Japans zijn vertaald, moet de gebruiker de oorspronkelijke Engelse veldnaam invoeren.</p></td></tr></tbody></table>

### Velden die alleen beschikbaar zijn op recordpagina's

Met de volgende velden kunt u dynamisch filteren op maximaal twee velden. U kunt bijvoorbeeld filteren op Account-ID met behulp van het selectievakje en op Staat/provincie met behulp van de geavanceerde filters.

ComponentveldBeschrijving

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Componentveld</strong></td><td><strong>Beschrijving</strong></td></tr><tr><td>Filteren op record- ID</td><td>Wordt gebruikt voor dynamische filtering van de weergave met behulp van de record-ID. De naam van het veld in de databron voor de weergave moet overeenkomen met de opmaak van 'Recordtype-ID' en is hoofdlettergevoelig. Als de Lightning-pagina bijvoorbeeld bedoeld is voor accountrecords, moet het veld in de weergave de naam 'Account-ID' krijgen.</td></tr><tr><td>Dynamische Tableau-filternaam</td><td>Wordt gebruikt voor dynamische filtering met behulp van een specifiek veld uit de huidige record. Voer de naam van het veld in de databron voor de weergave in.</td></tr><tr><td>Dynamische Salesforce-filterwaarde</td><td>Wordt gebruikt voor dynamische filtering met behulp van een specifiek veld uit de huidige record. Selecteer het overeenkomstige veld in de Salesforce-record.</td></tr></tbody></table>

## Problemen met Tableau View-componenten oplossen

Selecteer op de pagina met het Tableau View Lightning-webcomponent het tandwielpictogram en vervolgens Pagina bewerken.

1. Klik op het Tableau View Lightning-webcomponent om de eigenschappeneditor te openen.
2. Bevestig dat het veld **URL voor de Tableau-weergave** een geldige URL bevat voor een Tableau-weergave (geen werkmap). Open het dialoogvenster Delen voor een Tableau-weergave en kies vervolgens Link kopiëren.
3. Het selectievakje voor Eenmalige aanmelding inschakelen moet worden geselecteerd.
4. Verifieer het veld Site-ID als er geen hosttoewijzing voor deze site is opgeslagen. **Opmerking**: het veld Site-ID wordt genegeerd als er een hosttoewijzing voor de site is gedefinieerd.

- Voor Tableau Cloud moet het veld worden ingevuld met de Site-ID die is gekopieerd uit het ingesloten dialoogvenster Delen van de Tableau-weergave.
- Voor Tableau Server moet het veld leeg zijn.

Zie [Tableau Lightning-webcomponenten configureren](https://help.tableau.com/current/online/nl-nl/lwc_seamless_auth.htm) voor andere informatie over en probleemoplossing voor Tableau LWC en naadloze verificatie.