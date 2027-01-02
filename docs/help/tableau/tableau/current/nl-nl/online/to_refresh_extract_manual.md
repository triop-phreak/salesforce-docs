---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b6b479af6d7e5150006599b2a4abf0ba8fb30252b9808da3c0caba5241736e8
title: Een vernieuwingstaak handmatig starten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20099e03b88131e2b918324d4c7e65a6de7d023e996fb0f8f1b7389502dec113
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een vernieuwingstaak handmatig starten

U kunt data-extracten die bij de meeste clouddataproviders worden gehost, rechtstreeks vernieuwen in Tableau Cloud. U kunt een vernieuwing uitvoeren vanuit Tableau Bridge voor de databronnen die u daar hebt ingesteld.

Als een databron geplande vernieuwingen heeft, is het uitvoeren van een handmatige vernieuwing niet van invloed op de planning.

## Een vernieuwingsbewerking uitvoeren in Tableau Cloud

1. Meld u aan bij de Tableau Cloud\-site waarop de databron is gepubliceerd.
2. Selecteer op de pagina Databronnen het pictogram Meer acties (…) naast de databron die u wilt vernieuwen en selecteer vervolgens Extracten nu vernieuwen in het menu.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/data_source_refresh_manual_221x707.png)
3. Klik onder Extracten nu vernieuwen op Incrementeel vernieuwen of Volledig vernieuwen.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/data_source_refresh_now_617x132.png)

Incrementeel vernieuwen

Met deze optie worden alleen de nieuwe data opgehaald en aan het extract toegevoegd, waardoor het downloaden minder tijd in beslag neemt.

Volledig vernieuwen

Met deze optie wordt het volledige data-extract helemaal opnieuw opgebouwd. Dit kan langer duren en kostbaar zijn voor de database.

**Opmerking:** Voor databronnen met geplande vernieuwingen kunnen sitebeheerders ook een vernieuwing starten vanuit het menu Acties op de pagina Taken > Extractvernieuwingen.

## Een vernieuwingsbewerking uitvoeren in de Tableau Bridge-client

Open Tableau Bridge vanuit het Windows-systeemvak en selecteer het pictogram Nu uitvoeren (![](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_runnow_icon.png)) voor de databron.