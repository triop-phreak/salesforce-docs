---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6b50b9fedca60b153eb5f59349eab51f211839da59acde5a9a3fccac99a334d
title: Machtigingen voor Uitvoeren als service-account intrekken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/runas_change.md
canonical_url: https://help.tableau.com/current/server/nl-nl/runas_change.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee11d8be355439da99951bd5970c1cd532b838d9caf6cd42e66ec021343b19e8
description: Revoke permissions from a previous Run As service account.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Machtigingen voor Uitvoeren als service-account intrekken

Wanneer u het ‘Uitvoeren als service’-account in Tableau Server Configuration Utility wijzigt, worden de machtigingen van het vorige account niet verwijderd. Nadat u het ‘Uitvoeren als service’-account hebt gewijzigd, raden we aan om de machtigingen van het vorige account handmatig in te trekken. Dit is een veilige, beste werkwijze. Volg de onderstaande procedure om de machtigingen van het vorige ‘Uitvoeren als service’-account in te trekken.

Als u uw ‘Uitvoeren als service’-account hebt gewijzigd en uw organisatie een forward proxy-oplossing gebruikt, moet u mogelijk de lokale LAN-instellingen opnieuw configureren met het nieuwe ‘Uitvoeren als service’-account. Zie [Een forward-proxyserver configureren](https://help.tableau.com/current/server/nl-nl/proxy.htm#Configur2) voor meer informatie.

U moet met een beheerdersaccount zijn aangemeld bij de Tableau Server-computer om de volgende procedures uit te voeren.

## Mapmachtigingen verwijderen

Tableau Server configureert machtigingen voor Windows-mappen op basis van de locatie waar u Tableau Server installeert. Voordat u mapmachtigingen verwijdert, kunt u [Mapmachtigingen verifiëren](https://help.tableau.com/current/server/nl-nl/runas_confirm_read_ex.htm) raadplegen om de bronnen te identificeren waarvoor u machtigingen moet verwijderen. Voer de volgende procedure uit voor elk van de bronnen die u hebt geïdentificeerd:

1. Klik voor elke bron (station, map, uitvoerbaar bestand) met de rechtermuisknop op de bron en klik vervolgens op **Eigenschappen**.
2. Klik op de pagina met de broneigenschappen op **Beveiliging** tabblad en klik vervolgens op **Bewerken** om machtigingen te wijzigen.
3. Selecteer op de pagina Machtigingen het vorige ‘Uitvoeren als service’-account en klik vervolgens op **Verwijderen**.
4. Klik op **OK**.

## Registermachtigingen verwijderen

Verwijder het vorige ‘Uitvoeren als service’-account uit de volgende registerlocaties:

- HKEY\_CURRENT\_USER\\Software\\Tableau
- HKEY\_LOCAL\_MACHINE\\Software\\Tableau

**Waarschuwing**: onjuist bewerken van het Windows-register kan schadelijke gevolgen hebben voor uw computer.

1. Open de Register-editor door `regedit` in te voeren in Windows Uitvoeren en klik vervolgens op **OK**.
2. Klik voor elke registermap met de rechtermuisknop op de **Tableau**\-map en vervolgens op **Machtigingen**.
3. Selecteer op de pagina **Machtigingen voor Tableau** het vorige ‘Uitvoeren als service’-account en klik vervolgens op **Verwijderen**.
4. Klik op **OK**.

## Veiligheidsbeleid verwijderen

Verwijder het vorige ‘Uitvoeren als service’-account uit het volgende beveiligingsbeleid:

- Beleid ‘Aanmelden als service’
- Beleid ‘Lokaal aanmelden toestaan’

1. Selecteer **Start** > **Configuratiescherm** > **Systeembeheer** > **Lokaal beveiligingsbeleid**.
2. Open in **Lokaal beveiligingsbeleid** **Lokaal beleid** en selecteer **Toewijzingen van gebruikersrechten**.
3. Voor elk beleid:
    1. Klik met de rechtermuisknop op het beleid en selecteer vervolgens **Eigenschappen**.
    2. Selecteer op de pagina met beleidseigenschappen het vorige ‘Uitvoeren als service’-account en klik vervolgens op **Verwijderen**.
    3. Klik op **OK**.