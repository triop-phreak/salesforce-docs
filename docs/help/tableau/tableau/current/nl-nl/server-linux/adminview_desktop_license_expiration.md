---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b260ce348c7f012ca939c13e8e8752e17265d9b13f3bd4cc9797a12b2e0f0a75
title: Het vervallen van Tableau Desktop-licenties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 809e2d8451d35c97258181e27b9bbf718c4151a2e9176c053156a38ccc571031
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het vervallen van Tableau Desktop-licenties

**Opmerking:** deze weergave is alleen beschikbaar voor serverbeheerders.Om toegang te krijgen tot serverweergaven bij implementatie op meerdere sites, klikt u op het sitemenu en selecteert u **Alle sites beheren**.Zie [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

De weergave Vervallen Tableau Desktop\-licentie geeft serverbeheerders informatie over welke Tableau Desktop\-licenties in uw organisatie zijn verlopen of moeten worden verlengd.Dit kan u helpen licenties efficiënt te beheren.Deze weergave kan u helpen de volgende vragen te beantwoorden:

- Welke termijnlicenties zijn verlopen?
- Van welke oneindige licenties is het onderhoud verlopen?
- Voor welke oneindige licenties staan onderhoudsverlengingen op de planning?

Om een licentie te verlengen of aanvullende informatie over verlenging te krijgen, raadpleegt u [Uw Tableau-licenties verlengen](https://www.tableau.com/nl-nl/support/renew).

**Opmerking:** om data over licenties te verkrijgen, moet elk exemplaar van Tableau Desktop worden geconfigureerd om data te verzenden naar Tableau Server.Deze configuratie kan worden uitgevoerd tijdens de installatie met behulp van scripts of software van derden om Tableau te installeren en configureren.Zie [Tableau Desktop\-licentierapportage configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) voor meer informatie.  
  
Als u licentiedata wilt bekijken, moet Tableau Desktop\-licentierapportage zijn ingeschakeld in Tableau Server.Zie [Tableau Desktop\-licentierapportage inschakelen en configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm#enable).

Filters:

- **Productcodes** - Typ een tekenreeks om het dashboard te filteren op alleen de licenties die de tekenreeks bevatten.Als u bijvoorbeeld alleen licenties wilt zien die beginnen met TDTD, typt u TDTD en drukt u op Return om de weergave te filteren.Klik op de 'x' na de tekenreeks om het filter opnieuw in te stellen.
- **Afdeling** - Gebruik dit filter om te bepalen voor welke afdeling(en) het dashboard licenties weergeeft.Het filter wordt gevuld op basis van de waarden voor Afdeling die worden gebruikt bij het registreren van exemplaren van Tableau Desktop.
- **Tijdsduur** - Gebruik dit filter om te bepalen hoe lang het dashboard informatie weergeeft.

De weergave bevat de volgende tabellen, die worden beïnvloed door de filters die u bovenaan de weergave instelt:

- Voor welke codes is het onderhoud verlopen? - Deze tabel toont de productcodes waarvoor het onderhoud is verlopen, waarbij een verticale lijn het punt aangeeft waarop de periode van zes maanden voor het vernieuwen van het onderhoud sluit.Als het onderhoud voor een code langer dan zes maanden is verlopen, moet u een nieuwe code aanschaffen om in aanmerking te komen voor ondersteuning of upgrades.
- **Welke termijnlicenties zijn verlopen** - Hier ziet u de tijdelijke productcodes die zijn verlopen.
- Wat is de onderhoudsplanning voor mijn codes - Dit toont de codes en hun onderhoudsstatus.