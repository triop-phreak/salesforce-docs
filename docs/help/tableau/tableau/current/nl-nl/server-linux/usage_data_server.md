---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee3d7cfbe88c6b5b21a8868984aa42ad903cfde67765b5401fba6ec28dfaa33e
title: Server-gebruiksdata
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3126ada4f41c64627e848a3bf790becfda77643ec3e810fa4e10414d95db6392
description: Control whether Tableau Server usage data is sent to Tableau.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-gebruiksdata

De beheerder van Tableau Server kan bepalen of gebruiksdata van Tableau Server naar Tableau worden verzonden. Deze optie is standaard ingeschakeld en kan worden uitgeschakeld bij de eerste installatie of na de installatie van Tableau Server via de TSM-webgebruikersinterface of de opdrachtregel. Zie [Tableau-productgebruiksdata](http://tableau.com/derived-data) voor informatie over deze gebruiksdata.

Naast productgebruiksdata sturen Tableau-producten ook basisproductdata naar Tableau. Deze data worden verzonden, ongeacht of u het verzenden van productgebruiksdata hebt uitgeschakeld. U kunt het verzenden van Basisproductdata afzonderlijk uitschakelen. Zie [Basisproductdata](https://help.tableau.com/current/server-linux/nl-nl/usage_data_basic_product_data.htm) voor meer informatie.

## Gebruiksdata delen uitschakelen

U kunt het delen van gebruiksdata uitschakelen wanneer u Tableau Server installeert, of op elk gewenst moment na de installatie.

### Het delen van gebruiksdata uitschakelen bij installatie

Als u het delen van gebruiksdata met Tableau wilt uitschakelen wanneer u Tableau Server installeert, schakelt u de optie uit tijdens de eerste configuratie van de server. Voor details raadpleegt u [Productgebruiksdata](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm#product_data).

### Het delen van gebruiksdata uitschakelen na installatie

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Onderhoud.
3. Onder Andere onderhoudstaken, in Server-gebruiksdata, schakelt u het selectievakje Gebruiksdata verzenden om Tableau-functies te verbeteren uit:
    
    ![Bericht over productgebruiksdata waarin toestemming wordt gevraagd om informatie te verzamelen over uw functiegebruik.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tsm-ui-server-usage.png)
4. Als u klaar bent, klikt u op Lopende wijzigingen en vervolgens op Wijzigingen toepassen en opnieuw starten.

Als u geen productgebruiksdata wilt delen, schakelt u de optie uit met behulp van deze tsm-configuratieopdracht:

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## Andere artikelen in deze sectie