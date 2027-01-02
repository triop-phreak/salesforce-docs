---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0798925afcd7600dc5e05466767111efbeb5cd33f8d1b98ccb0fd10216f8f2c
title: Uitgaande privéverbindingen weergeven en delen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f29a37f989513ed7ec4d8762a00053bc82220307cfe738079d7c2923ac7c1a48
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbindingen weergeven en delen

## Cloudbeheerder

Als cloudbeheerder kunt u alle privéverbindingen bekijken via het tabblad Privéverbinding in Tableau Cloud Manager (TCM) Instellingen:

- Log in bij Tableau Cloud Manager (TCM).
- Ga naar Instellingen.
- Selecteer het tabblad Privéverbinding.

![Een tabel met privéverbindingen van een cloudbeheerder](/tableau/current/nl-nl/online/nl-nl/Img/private_connect_cloud_admin_private_connection_table.png)

De lijst met privéverbindingen in TCM-instellingen bevat alle privéverbindingen, ongeacht de status of sitetoewijzing.

Als u het tabblad Privéverbinding niet kunt zien, neem dan contact op met uw Tableau-accountmanager en bevestig dat u Tableau Cloud gebruikt met een Enterprise- of Tableau+-licentieversie en dat u ten minste één uitbreidingslicentie voor Privéverbinding-eindpunten hebt.

## Sitebeheerder

Als sitebeheerder kunt u bruikbare privéverbindingen bekijken op het tabblad Privéverbinding van de site met instellingen:

1. Log in bij uw Tableau Cloud-site.
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.

![Een tabel met privéverbindingen van een sitebeheerder](/tableau/current/nl-nl/online/nl-nl/Img/private_connect_site_admin_private_connection_table.png)

Als u het tabblad Privéverbinding niet kunt zien, of als de lijst met privéverbindingen onjuist of onvolledig lijkt, neem dan contact op met uw cloudbeheerder.

## Een privéverbinding delen met Creators

Creators hebben het Verbindingsadres van de privéverbinding nodig om verbinding te maken met de data die worden gehost door AWS. Cloudbeheerders en sitebeheerders kunnen het verbindingsadres ophalen uit de tabel met privéverbindingen en dit doorgeven aan Creators of de groep die hen ondersteunt. Het volledige adres wordt vaak afgekapt vanwege de lengte, en u kunt het Verbindingsadres daarom het beste kopiëren via het menu Acties (...):

1. Zoek de privéverbinding in de lijst met privéverbindingen.
2. Selecteer Verbindingsadres kopiëren in het menu Acties (...) om het volledige verbindingsadres naar uw klembord te kopiëren.
3. Deel het verbindingsadres met Creators.
    
    **Opmerking:** deel het verbindingsadres zoals het is. Voeg geen `https://` of andere elementen toe aan het adres.

In het verbindingsdialoogvenster voor werkmappen en databronnen kunnen Creators het verbindingsadres van de privéverbinding gewoon invoeren, net als elke andere servernaam. Creators kunnen de andere velden van het verbindingsdialoogvenster (bijvoorbeeld poort, databasenaam of authenticatie) op dezelfde manier invoeren als bij de normale, niet-privéversie van de verbinding.