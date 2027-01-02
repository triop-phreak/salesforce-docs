---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b57dfb7d7ce5e12ad44f4940d827474d262d084afbe024055483da613e8b1d5
title: Rserve-verbindingen van TCP migreren naar HTTP
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/nl-nl/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcdc9a149b306bc1fa0616f1aabd575650bc1643f3e5e9a76ca2ed56c4d3c70d
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Rserve-verbindingen van TCP migreren naar HTTP

Vanaf oktober 2026 kunt u via HTTP verbinding maken met Rserve.Vóór oktober 2026 communiceerde Tableau alleen op de transportlaag (TCP) met Rserve.Een Rserve via HTTP-verbinding gebruikt de [API voor analyse-uitbreidingen](https://tableau.github.io/analytics-extensions-api/) en biedt daardoor over dezelfde voordelen als TabPy en andere analyse-uitbreidingen in Tableau:

- Toegang tot [modelberekeningen](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm#directly-query-external-analytics-models) en de [Aangepaste functieverkenner](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Eenvoudige verzoeken aan uw uitbreiding zijn tot 10 keer sneller.
- De payloadlimiet is verhoogd van 6 naar 100 MB.
- De time-out voor verzoeken is van 30 seconden verhoogd naar 60 minuten.

**Opmerking**: er is geen datum voor de buitengebruikstelling van Rserve via TCP, maar uiteindelijk zal Rserve alleen beschikbaar zijn via HTTP.Als u nu migreert, profiteert u meteen van de voordelen van Rserve via HTTP en hoeft u later geen actie te ondernemen.

De migratie is een eenmalig proces:

1. [Stap 1: een HTTP-eindpunt instellen voor Rserve](#step1RserveHTTP)
2. [Stap 2: de Rserve-verbinding vervangen of bijwerken](#step2RserveHTTP) - Ofwel:
    - **Een nieuwe Rserve HTTP-verbinding maken**.Met deze aanpak kunt u de bestaande verbinding ongemoeid laten terwijl u een nieuwe Rserve-verbinding maakt en test.U moet uw werkmappen een voor een bewerken om de migratie te voltooien.
    - **Uw bestaande Rserve-verbinding bewerken zodat deze HTTP gebruikt**.Deze aanpak is sneller, maar werkt de verbinding automatisch bij voor alle werkmappen die er gebruik van maken.
3. (Optioneel) [Stap 3: werkmapverbindingen bijwerken](#step3RserveHTTP) - Als u ervoor kiest om een nieuwe Rserve HTTP-verbinding te maken, moet u alle werkmappen die de oude verbinding gebruiken bijwerken, zodat deze de nieuwe verbinding gebruiken.

Zie voor algemene informatie over het configureren van analyse-uitbreidingen.[Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/online/nl-nl/config_r_tabpy.htm)..Zie [Expressies met analyse-uitbreidingen doorgeven](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm) in de _Help voor Tableau Desktop en webauthoring_ voor informatie over het gebruik van analyse-uitbreidingen in werkmappen.

## Impact op gebruikers

Auteurs en zakelijke gebruikers zouden er nauwelijks of niets van moeten merken als Rserve-verbindingen eenmaal naar HTTP zijn gemigreerd.De analyse-ervaring verandert niet, afgezien van mogelijk snellere prestaties en toegang tot de Aangepaste functieverkenner.Bestaande inhoud blijft werken nadat de verbinding is bijgewerkt.

## Stap 1: een HTTP-eindpunt instellen voor Rserve

Als u Rserve van TCP naar HTTP wilt migreren, vervangt u uw bestaande Rserve-verbinding door een verbinding die werkt via de API voor analyse-uitbreidingen.U kunt elke methode gebruiken, zolang deze de API voor analyse-uitbreidingen implementeert, met name de eindpunten `/info` en `/evaluate`.

Wij raden [RestRserve](https://restrserve.org/) aan, de methode die in deze sectie wordt beschreven.U kunt ook [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (voorheen RStudio Connect) gebruiken als uw R-integratie, maar voor die methode zijn wijzigingen in bestaande werkmappen vereist.

Op [Voorbeeld - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "RestRserve-voorbeeld op GitHub") op de GitHub-site van de Tableau API voor analyse-uitbreidingen vindt u een voorbeeld van het gebruik van RestRserve.

## Stap 2: de Rserve-verbinding vervangen of bijwerken

Nieuwe Rserve-verbindingen gebruiken standaard HTTP.Klik in de rechterbovenhoek van het dialoogvenster voor Rserve-verbindingen op TCP gebruiken of HTTP gebruiken om voor een verbinding te schakelen tussen HTTP en TCP.De optie verandert afhankelijk van het type verbinding dat is geconfigureerd.Voor standaard HTTP-verbindingen ziet het dialoogvenster er als volgt uit:

![Het dialoogvenster Nieuwe Rserve HTTP-verbinding met de link TCP gebruiken in de rechterbovenhoek, en velden voor verbindingsnaam, hostnaam, poort, gebruikersnaam en wachtwoord.](/tableau/current/nl-nl/online/nl-nl/Img/rserve-http-connection-dialog.png)

U kunt op een van twee manieren overschakelen naar een HTTP Rserve-verbinding:

- **Een nieuwe verbinding maken**: maak een nieuwe verbinding met Rserve als verbindingstype (standaard wordt dan HTTP gebruikt) terwijl u uw bestaande TCP-verbinding ongemoeid laat.
    
    Met deze aanpak kunt u de nieuwe verbinding maken en testen met een of meer werkmappen om te controleren of deze naar behoren werkt.Vervolgens moet u elke werkmap overschakelen van de oude naar de nieuwe verbinding.Als alle werkmappen zijn bijgewerkt en gebruikmaken van de nieuwe verbinding, kunt u de oude verbinding verwijderen.
    
    Zie [Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/online/nl-nl/config_r_tabpy.htm#configure-analytics-extensions-settings) voor meer informatie.
    
    of
- **De verbinding rechtstreeks bewerken**: bewerk de bestaande Rserve-verbinding en wijzig deze van TCP in HTTP door op HTTP gebruiken te klikken.
    
    Met deze aanpak kunt u snel alle werkmappen bijwerken door de bestaande Rserve-verbinding te bewerken.Elke werkmap die de bestaande verbinding gebruikt, gebruikt na bewerking automatisch de bijgewerkte verbinding met HTTP.
    
    **Belangrijk**: als u de verbinding rechtstreeks bewerkt, schakelt elke werkmap die de verbinding gebruikt onmiddellijk over naar HTTP.Daarom is het verstandig uw nieuwe HTTP-eindpunt te testen met één werkmap voordat u de bestaande verbinding bewerkt.

## Stap 3: werkmapverbindingen bijwerken

Als u een nieuwe verbinding hebt gemaakt in plaats van de bestaande verbinding te bewerken, test u eerst of de nieuwe HTTP-verbinding werkt. Daarna werkt u de verbinding bij in elke werkmap die gebruikmaakt van de Rserve-analyse-uitbreiding.U kunt dit handmatig doen door de stappen te volgen in in de Help bij Desktop en webauthoring of u kunt het proces automatiseren met behulp van de API-methode [Analyse-uitbreiding voor werkmap bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection).