---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 662333542c92e1dfc3e71aecccd3f9daae9e86a80a14440756bfaa8ea4efce88
title: Een Tableau Pulse Lightning-webcomponent configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/nl-nl/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24bd755a4c79fb4fdaf1b1c589c3e999089bfefa45f392fbc6b0c6aab5743df4
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Tableau Pulse Lightning-webcomponent configureren

Met het Tableau Pulse Lightning-webcomponent (LWC) kunnen Salesforce-klanten ingesloten Tableau Pulse-statistieken vanuit Tableau Cloud naar Salesforce Lightning-pagina's slepen. Tableau Pulse LWC ondersteunt insluiting op app-, start- en recordpagina's, evenals op Experience Cloud en de Salesforce Utility Bar.

Zie [Tableau Lightning-webcomponenten configureren](https://help.tableau.com/current/online/nl-nl/lwc_seamless_auth.htm) voor instructies om een Tableau LWC in te schakelen, een vertrouwde URL toe te voegen, naadloze verificatie en hosttoewijzing in te stellen en een component aan een Lightning-pagina toe te voegen.

Wanneer u een Tableau Pulse LWC aan uw Lightning-pagina hebt toegevoegd, configureert u de componentvelden.

ComponentveldBeschrijving<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Componentveld</strong></td><td><strong>Beschrijving</strong></td></tr><tr><td>Tableau Pulse-URL</td><td>Dit veld is vereist. Voer de URL in voor de Tableau Pulse-pagina of -statistiek die u wilt insluiten.</td></tr><tr><td>Site-ID</td><td>Dit veld is vereist voor naadloze verificatie als er geen hosttoewijzing is opgegeven voor de URL die in het veld <strong>Tableau Pulse-URL</strong> is gebruikt. Als er een hosttoewijzing bestaat voor de Tableau-site, wordt de inhoud van dit veld genegeerd.</td></tr><tr><td>Hoogte</td><td>Hoogte in pixels. Wanneer de standaardwaarde 0 is, wordt de hoogte automatisch aangepast, zodat deze het beste bij de geselecteerde lay-out past.</td></tr><tr><td>Lay-out</td><td>Bepaalt de grootte en het detailniveau dat wordt weergegeven. Kies uit Volledig, Compact of Mini.</td></tr><tr><td>Namen UAF-definities</td><td><p><strong>App-, start- en recordpagina's</strong></p><p>Maak een keuze uit de UAF-claimdefinities die zijn geconfigureerd in de Tableau UAF-instellingen voor claimdefinities.</p><p>Een definitie toevoegen</p><ol><li value="1"><p>Selecteer <span class="uicontrol">Selecteer…</span>.</p></li><li value="2"><p>Gebruik de pijlen om beschikbare definities naar het veld <span class="uicontrol">Geselecteerd </span>te verplaatsen.</p></li><li value="3"><p>Selecteer <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Experience Cloud-pagina's en de Salesforce utility bar</strong></p><p>Voer een door komma's gescheiden lijst met namen van UAF-claimdefinities in. Als u definitienamen wilt kopiëren, navigeert u vanuit de Salesforce-app naar de instellingenpagina <span class="uicontrol">Tableau UAF-claimdefinitie</span> en selecteert u <span class="uicontrol">Kopiëren</span>.</p></td></tr><tr><td>Foutopsporingsmodus</td><td>Vink het vakje aan om de foutopsporingsmodus in te schakelen.</td></tr><tr><td>Vernieuwingsschakelaar forceren</td><td>Bij het oplossen van problemen kunt u dit selectievakje aanvinken om alleen dit component te vernieuwen in plaats van de hele pagina van de Lightning-appsamensteller of alle componenten op de Lightning-pagina.</td></tr><tr><td>Componentzichtbaarheid instellen: filters</td><td><p>Maak filters voor wanneer het component moet worden weergegeven. U kunt bijvoorbeeld filteren op een specifieke gebruiker, machtigingen of apparaatvormfactor.</p><p>Een filter toevoegen:</p><ol><li value="1">Selecteer <span class="uicontrol">Filter toevoegen</span>.</li><li value="2">Kies <span class="uicontrol">Selecteren</span> om een veld te selecteren waarop u wilt filteren.</li><li value="3">Maak uw selectie compleet en selecteer vervolgens <span class="uicontrol">Gereed</span>.</li><li value="4">Selecteer <span class="uicontrol">Gereed</span> om uw filter op te slaan.</li></ol><p><strong>Belangrijk</strong>: U moet veldnamen invoeren zoals ze zijn gedefinieerd in de databron. Als de databron bijvoorbeeld in het Engels is, maar de velden van de databron voor een gebruiker naar het Japans zijn vertaald, moet de gebruiker de oorspronkelijke Engelse veldnaam invoeren.</p></td></tr><tr><td>Statische filters</td><td>Voeg statische filters toe aan de Tableau Pulse-statistiek (bijvoorbeeld Regio=Noord).</td></tr></tbody></table>

### Velden die alleen beschikbaar zijn op recordpagina's

Met de volgende velden kunt u dynamisch filteren op maximaal twee velden. U kunt bijvoorbeeld filteren op Account-ID met behulp van het selectievakje en op Staat/provincie met behulp van de geavanceerde filters.

ComponentveldBeschrijving

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Componentveld</strong></td><td><strong>Beschrijving</strong></td></tr><tr><td>Filteren op record- ID</td><td>Wordt gebruikt voor dynamische filtering van de weergave met behulp van de record-ID. De naam van het veld in de databron voor de Pulse-statistiek moet overeenkomen met de opmaak van 'Recordtype-ID' en is hoofdlettergevoelig. Als de Lightning-pagina bijvoorbeeld bedoeld is voor accountrecords, moet het veld in de Pulse-statistiek de naam 'Account-ID' krijgen.</td></tr><tr><td>Dynamische Tableau-filternaam</td><td>Wordt gebruikt voor dynamische filtering met behulp van een specifiek veld uit de huidige record. Typ de naam van het veld in de databron voor de Pulse-statistiek.</td></tr><tr><td>Dynamische Salesforce-filterwaarde</td><td>Wordt gebruikt voor dynamische filtering met behulp van een specifiek veld uit de huidige record. Selecteer het overeenkomstige veld in de Salesforce-record.</td></tr></tbody></table>

## Problemen met Tableau Pulse-componenten oplossen

Selecteer op de pagina met het Tableau Pulse Lightning-webcomponent het tandwielpictogram en vervolgens Pagina bewerken.

1. Klik op het Tableau Pulse Lightning-webcomponent om de eigenschappeneditor te openen.
2. Bevestig dat het veld **Tableau Pulse-URL** een geldige URL voor een Tableau Pulse-pagina of -statistiek bevat.
3. Verifieer dat het veld **Site-ID** is gevuld met de Site-ID voor de Tableau-site. Om de Site-ID te vinden, opent u het dialoogvenster Delen voor de werkmap of weergave vanaf de Tableau-site.

Zie [Tableau Lightning-webcomponenten configureren](https://help.tableau.com/current/online/nl-nl/lwc_seamless_auth.htm) voor andere informatie over en probleemoplossing voor Tableau LWC en naadloze verificatie.