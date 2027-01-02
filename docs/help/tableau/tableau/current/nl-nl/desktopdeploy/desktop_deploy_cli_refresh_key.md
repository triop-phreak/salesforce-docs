---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6435e94ded4bb47acc1ede869d53180bdac26d1a0e72d360d2067dc1492d3ae7
title: De productcode vernieuwen of deactiveren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_cli_refresh_key.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_refresh_key.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3088339b4536f4dca837b0c5dbb6b80374acd207b393f6f2bfc8f9bd9a44333f
description: Refresh or deactivate Tableau Desktop and Prep Builder product keys from the command line.
products:
  - Tableau Prep
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# De productcode vernieuwen of deactiveren

Wanneer u een nieuw abonnement aanschaft, moet u uw productcodes vernieuwen. Als u uw Tableau-product naar een andere computer wilt verplaatsen of van een computer wilt verwijderen, moet u de productcode deactiveren.

Zie [Tableau Prep-opdrachtregelreferentie](https://help.tableau.com/current/prep/nl-nl/prep_command_line_reference.htm) voor een lijst met alle opdrachtregelopties die in Tableau Prep worden ondersteund.

**Opmerking:** als u gebruikmaakt van licentiebeheer op basis van inloggen of de ATR-service (Authorization to Run) voor het beheren van Tableau Desktop\-licenties, hoeft u deze opdrachten niet te gebruiken om Tableau te vernieuwen of te deactiveren. Zie [license\_lblm.htm](https://help.tableau.com/current/server/nl-nl/license_lblm.htm "Licentiebeheer op basis van inloggen") voor meer informatie over licentiebeheer op basis van inloggen. Zie [Ondersteuning voor virtuele desktops ondersteunen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_license_deactivate.htm) voor meer informatie over de ATR-service.

## De productcode vernieuwen

Als u een verouderde productcode hebt, moet u uw productcodes vernieuwen wanneer u een nieuw abonnement aanschaft. Als u de productcodes vernieuwt, worden de productcodes bijgewerkt met de nieuwe datum en worden de nieuwe vervaldatums weergegeven.

Als u de (tijdelijke) productcode van een abonnement vernieuwt voordat de vervaldatum is bereikt, verandert de productcode niet, maar de vervaldatum wel. De productcode verandert wanneer de vervaldatum bereikt is of kort daarna. Als een (tijdelijke) productcode van een abonnement niet wordt vernieuwd en is verlopen, werkt Tableau niet meer en moet u een nieuwe productcode activeren in het Tableau-klantenportaal.

Aan de andere kant, als de productcode permanent (verouderd) is en het onderhoud ervan is verlopen, blijft Tableau werken, maar hebt u geen toegang tot upgrades totdat het onderhoud is vernieuwd. Nadat u het onderhoud hebt vernieuwd, vernieuwt u de bestaande productcode om de vervaldatum van het onderhoud bij te werken. De productcode zal nooit veranderen.

**Opmerking:** U kunt de productcode niet vernieuwen als Tableau Desktop offline is. Als u Tableau Desktop activeert in de offlinemodus moet u een nieuwe code verkrijgen en activeren via het Tableau-klantenportaal.

Om uw Tableau-productcode te vernieuwen via de opdrachtregel, gebruikt u de optie `-refresh`.

Zie [Licentieverleningstaken automatiseren](https://help.tableau.com/current/server/nl-nl/license_automating.htm) in de helpsectie van Tableau Server als u een productcode van Tableau Server wilt vernieuwen met behulp van geautomatiseerde scripts.

### Windows

Voer `tableau.exe` uit met de optie `-refresh` en een productcode. Bijvoorbeeld:

`start/wait " "C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -refresh`

### Mac

Voer de optie `-refresh` uit op het Tableau-object op het pad `/Applications`:

`./Applications/Tableau.app/Contents/MacOS/Tableau -refresh`

## Productcodes automatisch vernieuwen met Zero Downtime-licentieverlening

Vanaf Tableau versie 2021.1 hoeven met het internet verbonden Tableau Desktop\- en Tableau Prep Builder\-gebruikers hun productcodes mogelijk niet handmatig te vernieuwen. Termijnlicenties worden automatisch vernieuwd zonder dat er actie hoeft te worden ondernomen, vanaf 14 dagen voor het verstrijken van het abonnement, als de gebruiker is aangemeld bij Tableau Desktop of Tableau Prep Builder. Permanente productcodes worden niet automatisch vernieuwd en moeten handmatig worden vernieuwd met behulp van de menuoptie Productcodes beheren.

Tableau Desktop en Tableau Prep Builder zullen proberen om een actieve productcode stilzwijgend te vernieuwen en zullen gebruikers 14 dagen voordat hun licentie verloopt waarschuwen als het stilzwijgend vernieuwen niet is gelukt. Tableau probeert een productcode drie keer te vernieuwen (14 dagen, 2 dagen en 1 dag vóór het verlopen van de licentie) om rekening te houden met verlengingen van de einddatum van de licentie als gevolg van de verlenging van uw abonnement. De productcode wordt niet vernieuwd tenzij een Tableau Desktop\-gebruiker zich gedurende die perioden aanmeldt op Tableau Desktop. Voor gebruikers die zich niet elke dag aanmelden op Tableau Desktop, moet u de productcodes vernieuwen met behulp van de menuoptie Productcodes beheren.

## De productcode deactiveren

> [!TIP]
> 
> **Opmerking**: Zie [Licentieverleningstaken automatiseren](https://help.tableau.com/current/server/nl-nl/license_automating.htm) in de helpsectie van Tableau Server als u een productcode van Tableau Server wilt deactiveren met behulp van geautomatiseerde scripts.

Als u Tableau Desktop of Tableau Prep Builder naar een andere computer wilt verplaatsen of van een computer wilt verwijderen, moet u de productcode deactiveren.

Start Tableau vanaf de opdrachtregel en gebruik de optie `-return` om een productcode van Tableau Desktop of Tableau Prep Builder op te halen en te deactiveren zonder deze handmatig van een individuele computer te moeten verwijderen. Voor deze optie is één parameter nodig: de productcode.

Als u gebruikmaakt van de ATR-service (Authorization to Run) voor het beheren van Tableau Desktop\-licenties, hoeft u deze opdrachten niet te gebruiken om Tableau te vernieuwen of te deactiveren. Zie [Ondersteuning voor virtuele desktops ondersteunen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_license_deactivate.htm) voor meer informatie over de ATR-service.

U kunt de productcode ook deactiveren tijdens het verwijderen (alleen Windows Desktop). Zie [Productcodes deactiveren tijdens het verwijderen (alleen Windows Desktop)](#deactivate_uninstall) voor meer informatie.

### Windows

Voer tableau.exe uit met de optie `-return` en een productcode, zoals in het volgende voorbeeld:

`start/wait " "C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -return <product_key>`

of

`start/wait " "C:\Program Files\Tableau\Tableau Prep Builder <version>\Tableau Prep Builder.exe" -return <product_key>`

### Mac

Voer de optie `-return` uit op het Tableau-object op het pad `/Applications`:

`./Applications/Tableau.app/Contents/MacOS/Tableau -return <product_key>`

of

`"./Applications/Tableau Prep Builder <version>.app/Contents/MacOS/Tableau Prep Builder" -return <product_key>`

### Productcodes deactiveren tijdens het verwijderen (alleen Windows Desktop)

U kunt alle permanente productcodes (of abonnementen in versie 2018.3 en hoger) deactiveren vanaf de opdrachtregel wanneer u Tableau Desktop op Windows verwijdert met behulp van de installatieprogrammaopties `RECLAIMLICENSE=1`.

Bijvoorbeeld:

`tableauDesktop-64bit-2025-3-1.exe /uninstall /quiet /norestart ACCEPTEULA=1 RECLAIMLICENSE=1`

Wanneer u een licentie opnieuw claimt, heeft Tableau Desktop geen licentie meer, waardoor de activering wordt teruggezet naar de bijbehorende productcode voor toekomstig gebruik. Tableau.exe voert een opdracht `-return` uit aan het begin van het verwijderen om eventuele actieve permanente of tijdelijke productcodes te deactiveren.