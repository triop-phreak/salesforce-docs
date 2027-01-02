---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d8122254b2e79116b742d8a7340179af027584743cf462a6799217e26d96079
title: Lista och dela utgående privata anslutningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4d9835a660348a516eeb4993bfccc52d3912ddd42bd48a27e0c4e442fa19eac
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Lista och dela utgående privata anslutningar

## Molnadministratör

Som molnadministratör kan du visa alla privata anslutningar på fliken Privat anslutning i Inställningar i Tableau Cloud Manager (TCM):

- Logga in på Tableau Cloud Manager (TCM).
- Gå till Inställningar.
- Välj fliken Privat anslutning.

![En molnadministratörstabell över privata anslutningar](/tableau/next/sv-se/online/sv-se/Img/private_connect_cloud_admin_private_connection_table.png)

Listan över privata anslutningar i TCM-inställningarna inkluderar alla privata anslutningar, oavsett status eller platstilldelning.

Om du inte ser fliken Privat anslutning kan du kontakta din Tableau-kontohanterare och bekräfta att du använder Tableau Cloud med en Enterprise- eller Tableau+-licens och att du har minst en tilläggslicens för Privat anslutning-slutpunkter.

## Platsadministratör

Som platsadministratör hittar du användbara privata anslutningar på fliken Privat anslutning i platsens Inställningar:

1. Logga in på Tableau Cloud-platsen.
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.

![En platsadministratörstabell över privata anslutningar](/tableau/next/sv-se/online/sv-se/Img/private_connect_site_admin_private_connection_table.png)

Kontakta din Cloud-administratör om du inte ser fliken Privat anslutning eller om listan över privata anslutningar ser felaktig eller ofullständig ut.

## Dela en privat anslutning med Creator-användare

Creator-användare behöver den privata anslutningens Anslutningsadress för att ansluta till AWS-värdbaserade data. Molnadministratörer och platsadministratörer får värdet för Anslutningsadress från tabellen med privata anslutningar och tillhandahåller det till Creator-användare eller gruppen som stöder dem. Den fullständiga adressen trunkeras ofta på grund av dess längd och det enklaste sättet att kopiera värdet för Anslutningsadress är att använda menyn Åtgärder (...):

1. Lokalisera den privata anslutningen i listan över privata anslutningar.
2. Välj Kopiera anslutningsadress i menyn Åtgärder (...) för att kopiera det fullständiga värdet för Anslutningsadress till Urklipp.
3. Dela anslutningsadressen med Creator-användarna.
    
    **Obs!** Dela anslutningsadressen som den är. Lägg inte till `https://` eller några andra element i adressen.

I dialogrutor för arbetsboks- och datakällsanslutning anger Creator-användare Anslutningsadress för den privata anslutningen precis som vilket annat servernamn som helst. Creator-användare fyller i de andra dialogrutsfälten för anslutning (till exempel port, databasnamn eller autentisering) på samma sätt som för den vanliga, icke-privata versionen av anslutningen.