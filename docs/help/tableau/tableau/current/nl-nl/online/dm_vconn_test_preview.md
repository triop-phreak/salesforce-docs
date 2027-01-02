---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 513b291b4138e045a0237aada55834653cab52ce5ebd488ff150a36c548ba9c0
title: Beveiliging op rijniveau testen met Voorbeeld weergeven als gebruiker
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/online/nl-nl/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b4df52381179c94567f55691f22b121eaef8d8ffba607935698dc9c8daacfb3
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Beveiliging op rijniveau testen met Voorbeeld weergeven als gebruiker

Gebruik Voorbeeld weergeven als gebruiker om uw databeleid te testen. U kunt de data zien zoals de gebruiker ze ziet en ervoor zorgen dat de beveiliging op rijniveau werkt zoals verwacht. Dit is handig als het databeleid verhindert dat u de rijen in de tabel kunt zien (bijvoorbeeld als alleen verkopers rijen kunnen zien en u geen verkoper bent).

Een voorbeeld van de data bekijken wanneer het databeleid is toegepast:

1. Selecteer een tabel.
2. Schakel in de sectie Details van tabel het selectievakje Met databeleid toegepast.
3. Klik op Voorbeeld weergeven als gebruiker, selecteer een Groep (optioneel) en een Gebruiker.
4. Controleer of het beleid de juiste data weergeeft voor deze gebruiker in de tabeldetails.
5. Herhaal dit zo nodig voor andere gebruikers.

> [!TIP]
> 
> klik in Details van tabel op ![Het deelvensterpictogram dat het bereik van waarden in een kolom voor een databeleid weergeeft.](/tableau/current/nl-nl/online/nl-nl/Img/ipa_Panes_show_16px_medium.png) om het waardenbereik voor een kolom weer te geven, inclusief welke waarden worden weergegeven en welke door het databeleid worden uitgefilterd. Selecteer een of twee kolommen die een goede indicatie geven of het beleid de data correct filtert.

## Wie kan dit doen?

Voor het testen van een virtuele verbinding

- hebt u referenties nodig voor de database waarmee de virtuele verbinding verbinding maakt, en
- moet u een server- of sitebeheerder bent, of een Creator.

## Volgende stap

Nadat u uw databeleid hebt getest en klaar bent om de virtuele verbinding met anderen te delen, raadpleegt u [Een virtuele verbinding publiceren en machtigingen instellen](https://help.tableau.com/current/online/nl-nl/dm_vconn_publish_save.htm).