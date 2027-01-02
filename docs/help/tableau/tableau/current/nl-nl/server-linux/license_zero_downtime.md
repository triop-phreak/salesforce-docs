---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28bae4d0e2c09978697b9f87dc50c3215f7d5be5ef6c651a26f221971acf2bcc
title: Zero Downtime-licentieverlening
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e9ee9bb69e748ae7631d3b8a0a6f931fcfe65b28f60487f858413dcbe9917ef
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zero Downtime-licentieverlening

Met Zero Downtime-licentieverlening, wat in versie 2021.1 van Tableau Server werd geïntroduceerd, kunt u de meeste licentiewijzigingen toepassen op Tableau Server zonder dat u opnieuw hoeft op te starten wanneer de einddatum van de licentie, de capaciteit of de geïnstalleerde functies worden gewijzigd.

## Wanneer moet u Tableau Server opnieuw opstarten?

Wanneer u een licentie-update toepast waarvoor geen herstart nodig is, geeft Tableau Server het volgende bericht weer: Bijgewerkte details voor licentieverlening worden op de hele server toegepast. Er zijn echter enkele situaties waarbij u bij het toepassen van een licentie-update Tableau Server opnieuw moet opstarten. Als u bijvoorbeeld een productcode activeert of deactiveert die functies beperkt of de toegestane databronverbindingen wijzigt, moet u Tableau Server opnieuw opstarten nadat u uw wijzigingen hebt aangebracht. Wanneer opnieuw starten vereist is, zal Tableau Server het volgende bericht weergeven: Start de server opnieuw op om de bijgewerkte licentiedata toe te passen. In de volgende tabel staan de tijden waarop u Tableau Server opnieuw moet starten nadat u uw licentie hebt gewijzigd.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Licentiewijziging</th><th>Opnieuw starten vereist?</th></tr><tr><td>Verlengen van een licentietermijn</td><td>Nee</td></tr><tr><td>Gebruikerslicentiecapaciteit toevoegen of verminderen</td><td>Nee</td></tr><tr><td>Kernlicentiecapaciteit toevoegen</td><td>Nee</td></tr><tr><td>Kernlicentiecapaciteit verminderen</td><td>ja</td></tr><tr><td>Een <span class="mc-variable Variables.DM_sku variable">Databeheer</span>- of <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie toevoegen</td><td>Nee</td></tr><tr><td>Een <span class="mc-variable Variables.DM_sku variable">Databeheer</span>- of <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie verwijderen</td><td>ja</td></tr><tr><td>Toegestane databronnen wijzigen</td><td>ja</td></tr><tr><td>Verlopen productcode</td><td>ja</td></tr></tbody></table>