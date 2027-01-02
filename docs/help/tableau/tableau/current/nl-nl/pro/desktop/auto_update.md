---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f7c7b80d6bd8c0762a270331dc923c78a4b08ee80c5d60a4ecc3acb958131cd
title: Productupdates uit- of inschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 268b95b69baf3d1607d92be08651f2147003df1b3970e4812556c2368b328101
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Productupdates uit- of inschakelen

Om ervoor te zorgen dat u altijd over de meest up-to-date functies, beveiligingsoplossingen en gecorrigeerde problemen beschikt, bevat Tableau Desktop een productupdatefunctie.Wanneer u Tableau Desktop start, wordt u door productupdates gevraagd een bijgewerkte onderhoudsversie van Tableau Desktop te downloaden, als die bestaat.De update wordt meteen gedownload en vervolgens geïnstalleerd wanneer u Tableau afsluit.

U kunt er ook voor kiezen om de update uit te stellen of over te slaan.Als u dit doet, kunt u op elk gewenst moment controleren op productupdates door Help > Controleren op productupdates te selecteren.

Voor meer informatie over hoe u productupdates in- of uitschakelt, raadpleegt u het artikel [Productupdates beheren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm) in de Implementatiegids voor Tableau Desktop en Tableau Prep.

Let op het volgende:

- De installatieprogramma's voor productupdates worden gedownload naar de map Downloads/TableauAutoUpdate.Als de map Downloads niet bestaat, worden de installatieprogramma's gedownload naar de map TEMP/TableauAutoUpdate.
- Updates worden niet gedownload en op uw computer geïnstalleerd als uw Productonderhoud is verlopen.Zie [Uw licenties verlengen met Tableau](https://www.tableau.com/nl-nl/support/product-renewal-faqs) (in het Engels) voor meer informatie.
- Mogelijk krijgt u geen prompts voor productupdates.Er zijn een aantal redenen waarom dit zo kan zijn.Zie het onderdeel **Problemen met onderhoudsupdates oplossen** in het artikel [Problemen met de Tableau Desktop\-installatie oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm) in de implementatiegids voor Tableau Desktop en Tableau Prep voor meer informatie.

## Productupdates uitschakelen

Productupdates zijn standaard ingeschakeld.U kunt productupdates uitschakelen via het Help-menu of in Windows door het installatieprogramma uit te voeren.

### Het Help-menu gebruiken

Selecteer Help \> Instellingen en prestaties > Automatische productupdates inschakelen en schakel het selectievakje uit.

### Het installatieprogramma uitvoeren (alleen Windows)

Om productupdates op Windows uit te schakelen, voert u het Tableau Desktop\-installatieprogramma uit en klikt u vervolgens op Aanpassen.In het dialoogvenster Aangepaste configuratie,

1. schakelt u het selectievakje Controleren op Tableau-productupdates uit.
2. Klik Installeren.

Om productupdates weer in te schakelen, voert u het installatieprogramma uit en klikt u op Aanpassen en schakelt het selectievakje in.

## Beheerders beheren productupdates

Als beheerder kunt u productupdates in- of uitschakelen voor uw gebruikers.U kunt ook bepalen naar welke versie van Tableau Desktop uw gebruikers zullen updaten.In plaats van gebruikers te laten updaten naar de versie van hun keuze (of ervoor kiezen om niet te updaten), kunt u ervoor zorgen dat uw gebruikers updaten naar de versie die u kiest.Zie het artikel [Productupdates beheren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm) in de Implementatiegids voor Tableau Desktop en Tableau Prep voor meer informatie.