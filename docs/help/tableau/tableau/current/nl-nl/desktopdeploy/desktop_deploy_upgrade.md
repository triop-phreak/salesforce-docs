---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1779d92cfcda2f66afc98bff23b87322d8743b8c481d3e51e20f1d9ea05c89bf
title: Tableau Desktop en Tableau Prep Builder upgraden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: beaf17a47c5ba3e1f33bfa2bfeed19649abb319335a6361763bd14383abbe9ab
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Desktop en Tableau Prep Builder upgraden

Tableau brengt regelmatig nieuwe versies uit van Tableau Desktop, Tableau Prep Builder en Tableau Desktop Public Edition. Upgrade naar de nieuwste versie om te profiteren van nieuwe functies en andere verbeteringen en uitbreidingen.

**Opmerking:** gebruik [Tableau-releasenavigator](https://public.tableau.com/shared/HRCQC4GDK?:display_count=n&:origin=viz_share_link) om te zoeken naar functies in Tableau Desktop, Server en Prep, of om een volledige lijst met functies te bekijken wanneer u uw huidige versie van Tableau vergelijkt met een hogere versie.

## Voordat u een upgrade uitvoert

- **Heeft uw organisatie hoofdgebruikers?** Zo ja, moeten deze gebruikers de nieuwe versie installeren en testen voordat de rest van de gebruikers dat doet. Tableau test elke nieuwe versie grondig, maar elke omgeving is uniek en iedere test is welkom.
- **Maakt uw organisatie ook gebruik van Tableau Server?** U kunt op compatibiliteitsproblemen stuiten wanneer u bestanden probeert te delen tussen verschillende versies van Tableau Desktop en tussen Tableau Desktop en Tableau Server en Tableau Cloud. Zorg ervoor dat de versie van Tableau Desktop die u installeert en de daaropvolgende updates compatibel zijn met de versie van Tableau Server die u gebruikt. U kunt bijvoorbeeld niet vanaf Tableau Desktop publiceren naar Tableau Server als u een Tableau Desktop\-versie gebruikt die nieuwer is dan uw Tableau Server\-versie. Zie [Tableau-versiecompatibiliteit](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_version_compat_top.htm) voor meer informatie.
- **Is uw organisatie klaar om alle werkmappen te upgraden?** Nadat u een release-upgrade hebt geïnstalleerd, worden alle bestaande geopende werkmappen geüpgraded die u in de nieuwere versie opslaat. Daarna kunnen deze werkmappen (evenals eventuele nieuwe werkmappen die u met de nieuwe versie maakt) niet worden geopend met een oudere versie van Tableau Desktop, tenzij u de werkmap downgradet. Zie [Compatibiliteitsproblemen vinden en oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_compatibility.htm) voor meer informatie over versiecompatibiliteit en het downgraden van werkmappen.
- **Is Tableau Desktop geconfigureerd om de nieuwste onderhoudsrelease te installeren?** Standaard is Tableau Desktop geconfigureerd om automatisch de nieuwste onderhoudsupgrade (bijvoorbeeld 2025.3.3) voor u te installeren, tenzij deze functie door de beheerder is uitgeschakeld.
- **Wilt u de oudere versies behouden?** Er kunnen meerdere versies van Tableau Desktop en Tableau Prep Builder naast elkaar worden geïnstalleerd. De geïnstalleerde items die door elke versie worden gedeeld, zoals acties voor bestandstypen, registervermeldingen, enzovoort, hebben geen revisiegeschiedenis en worden dus toegewezen aan de laatste versie van het product dat is geïnstalleerd. U kunt slechts één versie van Tableau Desktop Public Edition tegelijk installeren.
- **Wilt u de nieuwste onderhoudsrelease of een release-upgrade installeren?** Tableau-producten worden niet altijd tegelijkertijd uitgebracht. Controleer vóór het installeren van een nieuwe versie van Tableau Desktop of deze compatibel is met Tableau Server. Zie [Tableau-versiecompatibiliteit](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_version_compat_top.htm#versionDiff) voor meer informatie.

Zo voert u een upgrade uit:

- Voor Tableau Desktop en Tableau Prep Builder downloadt u de onderhouds- of upgraderelease. Ga naar de pagina [Downloads](http://www.tableau.com/nl-nl/support/esdalt) om de nieuwste releases te zien.
- Voor Tableau Desktop Public Edition gaat u naar [Tableau Public](https://www.tableau.com/nl-nl/products/public/download) om het nieuwste installatieprogramma te zoeken.
- Volg de installatie-instructies in [Installeren via de gebruikersinterface](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm) en [Installeren via de opdrachtregel](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm).
- Voor automatische productupgrades worden installatieprogramma's gedownload naar de map `Downloads/TableauAutoUpdate`. Als de map `Downloads` niet bestaat, worden de installatieprogramma's gedownload naar de map `TEMP/TableauAutoUpdate`.

## Essentiële info over release-upgrades

Ze de [Release Navigator](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z) voor informatie over nieuwe functies die in recente release-upgrades zijn toegevoegd. Zie de pagina [Bekende problemen](https://issues.salesforce.com/) voor informatie over oplossingen voor beveiligingsproblemen, bugfixes en andere details in een release voor alle Tableau-producten.

### Wijzigingen in bestaande werkmappen en databronnen (alleen Tableau Desktop)

Wanneer u naar een nieuwe releaseversie van Tableau Desktop upgradet, zijn de bladwijzers, werkmappen en databronnen die u gebruikte (dat wil zeggen, die in de lokale Tableau-opslagplaats op uw computer staan) nog steeds beschikbaar in de nieuwe versie. Zie [Bestanden en mappen](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#environ_filesandfolders.htm) in de helpsectie van Tableau voor informatie over de Tableau-opslagplaats. Alle recente werkmappen, uw lijst met recente verbindingen en eventuele aanpassingen die uw organisatie heeft aangebracht in het venster Verkennen, worden automatisch geïmporteerd wanneer u de nieuwe versie van Tableau Desktop opstart.

Nadat u een werkmap of databron met de geüpgradede versie van Tableau Desktop geopend en opgeslagen hebt, kunt u deze niet langer openen met oudere versies. U moet de werkmap downgraden om deze weer te openen.

**Opmerking:** als u aan het bètaprogramma voor Tableau-software hebt deelgenomen, hebt u wellicht ook een bètaversie van de Tableau-opslagplaats. De bètaversie van de opslagplaats blijft bestaan nadat u de nieuwe hoofdversie hebt geïnstalleerd, maar Tableau Desktop zal deze niet langer gebruiken. Om werkmappen uit de bètaversie toegankelijk te maken in de nieuwe releaseversie, kopieert u de werkmappen van de bètaversie van de opslagplaats naar de nieuwe opslagplaats.

### Wijzigingen in voorbeelddatabronnen en werkmappen van versnellers

Bij een release-upgrade worden de oude voorbeelddatabronnen en werkmappen van versnellers vervangen door nieuwe, tenzij u een van de voorbeelddatabronnen of versnellers hebt gewijzigd en op een andere locatie hebt opgeslagen. (Vóór versie 2022.2 werden deze versnellers voorbeeldwerkmappen genoemd.) De gewijzigde databronnen en werkmappen blijven behouden en de equivalente nieuwe voorbeelddatabronnen of versnellers worden niet geïnstalleerd. Dit wordt per geval bekeken. Als u bijvoorbeeld de databron Voorbeeld - Superstore maar niet een van de andere voorbeelddatabronnen of versnellers wijzigt, zal het installatieprogramma alle andere voorbeelddatabronnen en versnellers vervangen met uitzondering van de databron Voorbeeld - Superstore.

### Een upgrade van de releaseversie op dezelfde computer installeren

Normaal gesproken voert u een upgrade naar een nieuwe releaseversie uit op dezelfde computer waarop de vorige releaseversie draaide. U hoeft de oudere versie niet te verwijderen voordat u de nieuwe versie installeert.

U kunt meerdere release-upgradeversies van Tableau Desktop en Tableau Prep Builder op dezelfde computer installeren. Als u een onderhoudsrelease naar een nieuwere versie upgradet, wordt de oudere versie overschreven.

Om te bepalen of de upgradeversie de huidige versie zal overschrijven, kunt u de versienummering van het product bekijken. In de volgende voorbeelden wordt geïllustreerd in welke gevallen een upgrade de momenteel geïnstalleerde productversie overschrijft.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>Huidige versie</td><td>Upgradeversie</td><td>Overschrijven?</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>Nee</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>ja</td></tr></tbody></table>

Nadat u de nieuwere versie een tijdje hebt gebruikt en al uw werkmappen of flows hebt geüpgraded, is het een goed idee om de oudere versie te verwijderen om verwarring en onnodige bestanden te voorkomen.

### Een upgrade van de releaseversie-upgrade op een andere computer installeren

Als u de releaseversie van Tableau Desktop of Tableau Prep Builder op een andere computer upgradet dan de computer waarop u een oudere versie hebt geïnstalleerd, moet u eerst de productcode voor Tableau Desktop of Tableau Prep Builder op de oorspronkelijke computer deactiveren. Vervolgens kunt u die productcode gebruiken om Tableau Desktop op de nieuwe computer te activeren. U kunt de nieuwe versie pas gebruiken nadat u de licentie hebt overgedragen. Zie [Productcodes verplaatsen of deactiveren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_move_or_deactivate.htm) als u dit moet doen.

Als u een upgrade van de releaseversie van Tableau Desktop of Tableau Prep Builder installeert in een omgeving met Tableau Cloud of Tableau Server waar licentiebeheer op basis van inloggen wordt gebruikt, hoeft u zich alleen maar aan te melden om de nieuwe versie van Tableau Desktop of Tableau Prep Builder te installeren. U hoeft de oudere versie niet te deactiveren. De oudere versie wordt, indien ongebruikt, automatisch teruggevorderd door licentiebeheer op basis van inloggen. Zie [Licentiebeheer op basis van inloggen](https://help.tableau.com/current/server/nl-nl/license_lblm.htm) voor meer informatie.

> [!IMPORTANT]
> 
> **Belangrijk**: Tableau Prep Builder is ontworpen voor gebruik met Tableau Desktop. Het wordt aanbevolen dat u Tableau Prep Builder op dezelfde computer installeert als Tableau Desktop.

### Updates voor thema's van werkmap (alleen Tableau Desktop)

Als u een upgrade van een eerdere versie van Tableau uitvoert en een werkmap opent die het standaardthema gebruikt, haalt de werkmap automatisch alle updates van het thema op. Als de werkmap is ingesteld op een ander thema dan Standaard, blijft deze instelling behouden. Omgekeerd kunt u het thema van uw werkmap wijzigen van Standaard naar een ander, eerder thema. Zie [Opmaken op werkboekniveau](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#formatting_workbook.htm) in de helpsectie van Tableau voor meer informatie.

### Updates voor aangepaste geocodering (alleen Tableau Desktop)

Nadat u de upgrade hebt uitgevoerd, is het een goed idee om uw aangepaste geocodering te vernieuwen. Op die manier kunt u profiteren van eventuele verbeteringen die aan de geocoderingsdata in Tableau zijn aangepast. Zie [Het verschil tussen datacombinatie en aangepaste geocodering](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#maps_customgeocode_datablend.htm) in de helpsectie van Tableau.

## Wat u moet weten over onderhoudsupgrades (alleen Tableau Desktop)

Uw exemplaar van Tableau Desktop kan up-to-date blijven met de nieuwste functies, beveiligingsresoluties en oplossingen via patchreleases (onderhoudsreleases). Standaard is Tableau Desktop zo geconfigureerd dat patchreleases automatisch voor u worden geïnstalleerd met de functie Automatische productupdates. Wanneer u Tableau Desktop voor de eerste keer start nadat een patchrelease beschikbaar is, ziet u, op het moment dat u Tableau Desktop afsluit, een prompt met de vraag of u deze wilt downloaden. U kunt ervoor kiezen om de update uit te stellen of over te slaan. De functie Productupdate installeert grotere upgrades niet automatisch.

U kunt ook op elk gewenst moment controleren op productupdates door Controleren op productupdates in het menu Help te selecteren. Als er een nieuwe onderhoudsversie beschikbaar is, biedt Tableau u de mogelijkheid om de nieuwste versie te downloaden en te installeren.

**Opmerking:** Automatische productupdates en Controleren op productupdates zijn niet beschikbaar als uw beheerder deze functie heeft uitgeschakeld.

### Wijzigingen in bestaande werkmappen en databronnen (alleen Tableau Desktop)

Met een patchrelease verandert er niets aan de werkmappen, databronnen en andere bestanden in uw Tableau-opslagplaats. In Tableau Desktop zou alles er hetzelfde uit moeten zien als voorheen. Een uitzondering hierop is dat Tableau soms nieuwe databronconnectors beschikbaar stelt met een onderhoudsrelease.

Zie de pagina met [releaseopmerkingen](http://www.tableau.com/nl-nl/support/releases) voor informatie over de afzonderlijke beveiligingsresoluties, bugfixes en andere wijzigingen in elke patchrelease. Een andere bron is het [Abonnement- en onderhoudsbeleid](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf) dat basisinformatie over productonderhoud biedt.

### Als onderhoudsreleases niet automatisch worden geïnstalleerd (alleen Tableau Desktop)

Als er geen onderhoudsupdates op uw computer worden geïnstalleerd, is uw exemplaar van Tableau mogelijk niet geconfigureerd voor automatische updates of is er mogelijk een probleem met het updaten. Zie de sectie [Problemen met onderhoudsupdates oplossen (alleen Tableau Desktop)](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm#Maintenance_updates) in het artikel over het oplossen van problemen in deze gids voor meer informatie.

U kunt Productupdates in- of uitschakelen in Tableau Desktop:

- Kies Help > Instellingen en prestaties > Automatische productupdates inschakelen.

Deze optie is alleen beschikbaar als Productupdates tijdens de productinstallatie zijn ingeschakeld. Als de functie tijdens de installatie is uitgeschakeld, is dit menu-item ook uitgeschakeld.