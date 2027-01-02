---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aca4f8a0d0c94875be0885bf924a19524a6d4c7afa679de539853ebddcdedb75
title: Overzicht migratieplan
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41d59ffee7547f7a214373c0e9c36b1e092a3a8983418843696d52dc91ee4fe4
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Overzicht migratieplan

Content Migration Tool van Tableau creëert een gestroomlijnd proces voor het migreren van Tableau-inhoud tussen sites en projecten. Het eenvoudig te volgen plan kan worden gecontroleerd, is herhaalbaar en werkt via een batchproces, zodat een willekeurig aantal werkmappen en databronnen in een eenvoudig en efficiënt proces kan worden gemigreerd.

Content Migration Tool geeft contextuele tips weer om u te begeleiden bij het maken of bewerken van een migratieplan. Nadat u de bron- en bestemmingssites hebt geselecteerd, wordt bovenaan het scherm als volgt een samenvatting van uw migratie weergegeven:

![Migreren van één website naar een andere website.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-summary.png)

## Beperkingen bij het migreren van inhoud

Zorg ervoor dat u, voordat u begint, de beperkingen begrijpt bij het migreren van inhoud met behulp van Content Migration Tool. Zie [Migratiebeperkingen](https://help.tableau.com/current/server-linux/nl-nl/cmt-migration_limitations.htm) voor meer informatie.

## Versleutelingssleutels

Elk migratieplanbestand wordt gegenereerd met een versleutelingssleutel die uniek is voor de toepassing waarmee het plan is gemaakt. Versleutelingssleutels kunnen worden gedeeld als het migratieplan moet worden uitgevoerd via een toepassing die het bestand oorspronkelijk niet heeft gegenereerd. Wanneer u versleutelingssleutels deelt, moet u de bestaande sleutel in de toepassing overschrijven om het migratieplan uit te voeren. Selecteer Help > Settings om uw versleutelingssleutel te bekijken.

![Menu Instellingen met opties voor verouderde licentiesleutels, diagnostiek en sleutels voor beveiligingsencryptie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-encryption.png)

Als u de Content Migration Tool-consolerunner gaat gebruiken voor migratieplannen, moet u de versleutelingssleutel opgeven met behulp van de opdracht `tabcmt-runner encryption` voordat u het plan uitvoert. Zie [De Content Migration Tool van Tableau-consolerunner gebruiken](https://help.tableau.com/current/server-linux/nl-nl/cmt-deployment_console_runner.htm) voor meer informatie.

## Migratieproces

### Stap 1: Begin

De kern van het migratieproces is het maken van een plan dat u kunt opslaan en hergebruiken voor toekomstige migraties, of indien nodig kunt wijzigen en bijwerken. De eerste stap is kiezen of u een nieuw plan wilt maken of een eerder opgeslagen plan wilt selecteren.

Om een nieuw plan te maken, klikt u op Create New Plan. Als u al een migratieplan hebt gemaakt en dit wilt gebruiken, klikt u op Browse for a Plan.

![Knoppen met de labels 'Nieuw plan maken' of 'Bladeren naar een plan'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-start.jpg)

Standaard worden al uw opgeslagen migratieplannen bewaard in de map `Tableau Content Migration Tool Plans` in uw map Mijn documenten. Alle migratieplannen worden opgeslagen met de extensie `.tcmx`, met recent geopende plannen afzonderlijk vermeld, zodat u ze gemakkelijk kunt selecteren:

![Pad om een nieuw plan te maken, naar een plan te bladeren en recente plannen te bekijken.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-recent.png)

U kunt een recent geopend plan selecteren en dupliceren om het plan te wijzigen en op te slaan als een nieuw plan. Selecteer het plan dat u wilt kopiëren en klik op Duplicate.

![Een Duplicaat-pictogram.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-icon-duplicate.png)

### Stap 2: Planning

Content Migration Tool begeleidt u in zes stappen door het opstellen of bewerken van uw migratieplan.

Klik op elke stap voor gedetailleerde instructies:

- [Migratieplannen: Sites](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_servers.htm)
- [Migratieplannen: Bronprojecten](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_source_projects.htm)
- [Migratieplannen: Werkmappen](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_workbooks.htm)
- [Migratieplannen: Gepubliceerde databronnen](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_datasources.htm)
- [Migratieplannen: Machtigingen en eigendom](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_users.htm)
- [Migratieplannen: Migratiescripts](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_scripts.htm)
- [Migratieplannen: Planopties](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_options.htm)

### Stap 3: Migratie

Zodra u uw plan hebt voltooid, bent u klaar om het batchproces voor de migratie uit te voeren. Wanneer u de laatste stap van de migratie bereikt, wordt er een samenvatting van het plan weergegeven ter verificatie:

![Samenvatting van het beoordelingsplan met een lijst van databronnen waarin de bron, bestemming, projecten, werkmappen, gepubliceerde databronnen en automatische archivering van de beoordeling worden beschreven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-summary-verification.png)

Als u bepaalde aspecten van uw plan wilt wijzigen, kunt u op een sectie in de linkerzijbalk klikken om direct naar die fase te gaan. Als u klaar bent, klikt u op Run om uw migratie te starten.

Wanneer u klikt op Run, vraagt de migratietool u naar eventuele niet-opgeslagen elementen van uw plan. Standaard worden alle niet-opgeslagen elementen opgeslagen wanneer u klikt op Yes. Onthoud dat u uw vorige plan altijd kunt behouden zonder wijzigingen aan te brengen door het te dupliceren tijdens de Beginfase van het migratieproces.

![Optie om het opslaan van het plan te bevestigen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-save-confirm.png)

Uw migratieplan wordt uitgevoerd en er wordt een statusbalk weergegeven met de algehele voortgang van het plan en elke werkmap die naar de bestemmingsserver wordt verzonden.

![Een voortgangsbalk die de download van bronwerkmappen en testdata voor 2019 aangeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-status.png)

Wanneer het plan is uitgevoerd, kunt u op de tabbladen onderaan het scherm klikken voor meer informatie over de migratie.

#### Gepubliceerde werkmappen

Published Workbooks beschrijft de nieuw gepubliceerde werkmappen en de projecten waarnaar ze zijn gemigreerd.

![Een tabel met gepubliceerde werkmappen, projecten en een koppeling om de data op Tableau Server te bekijken.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-pub-workbooks.png)

#### Gepubliceerde databronnen

Published Data Sources beschrijft de nieuw gepubliceerde databronnen en de projecten waarnaar ze zijn gemigreerd.

#### Uitvoer

Het tabblad Output geeft details over het migratielogboek van uw plan.

![Informatie over de uitvoering van een Content Migration Tool van Tableau.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-output.png)

U kunt dit logboek opslaan door te klikken op Save Log.

![Pictogram van logboek met opslaggegevens.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-icon-save-log.png)

#### Fouten en waarschuwingen

Op het tabblad Errors and Warnings worden eventuele problemen gemarkeerd die tijdens de migratie zijn opgetreden.

![Een tabel met fouten en waarschuwingen, compleet met berichten, werkmappen of databronnen en projecten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ptd-plan-errors.png)

U kunt deze corrigeren en uw plan opnieuw uitvoeren. Wanneer u uw migratie hebt voltooid en uw plan hebt opgeslagen, klikt u op Done om af te ronden.

![Pictogram Gereed.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-icon-done.png)

## Wie kan dit doen?

Tableau-sitegebruiker met een Explorer-rol of hoger. Als u inhoud wilt migreren, moeten de opties **Weergave** en **Een kopie downloaden/opslaan** beschikbaar zijn voor werkmappen op de bronsite en **Weergave** en **Publiceren** voor doelprojecten op de bestemmingssite. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.

## Andere artikelen in deze sectie