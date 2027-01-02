---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 040b3cf91a8e182663ec0f3890e9d49e7d62f2b657ff00c4024f69c66eb37fcd
title: Werkmappen compatibel maken met oudere versies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f92f7ed82dbf80ec28f73ea9d7dcb5c2c366e7fbc8f821683b8da58bb6c42cf
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werkmappen compatibel maken met oudere versies

U kunt werkmappen downgraden om ze te delen met mensen die oudere versies van Tableau-producten gebruiken.

**Belangrijk:** Als u downgrade naar een oudere versie, worden alle functies en functionaliteit die niet beschikbaar zijn in die versie verwijderd vanwege compatibiliteit.Bovendien moeten alle berekende velden die in de nieuwere versie zijn gemaakt en die gebruikmaken van functies die niet beschikbaar waren in de oudere versie, bij een downgrade handmatig worden gecorrigeerd of verwijderd.

## Naar een eerdere versie van Tableau Desktop exporteren

1. Selecteer in Tableau DesktopBestand > Exporteren als versie en selecteer de versie waarnaar u wilt downgraden.(De oudste versie die u kunt exporteren is Tableau Desktop 10.5.)

![Vervolgkeuzemenu Exporteren als versie dat de beschikbare exportversies weergeeft](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/export_as.png)

3. Sla de werkmap op in Mijn Tableau-opslagplaats of in een geselecteerde map.

## Een werkmap downgraden bij het publiceren naar Tableau Server

Als u een nieuwere versie van Tableau Desktop gebruikt met een oudere versie van Tableau Server, kunt u tijdens het publiceren naar de oudere versie van Tableau Server downgraden. Kies hiervoor Server > Werkmap publiceren.Er verschijnt een waarschuwingsbericht dat aangeeft dat de werkmap wordt gedowngraded wanneer deze wordt gepubliceerd:

![Dialoogvenster Werkmap naar Tableau Server publiceren met de waarschuwing: De server voert een oudere versie uit dan uw exemplaar van Tableau Desktop.De werkmap wordt gedowngrade en verliest mogelijk wat functionaliteit.Alle databronnen moeten in de werkmap worden ingesloten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/downgrade_workbook.png)

Als u de gedowngradede werkmap later in de nieuwere versie van Tableau Desktop opent, zult u het onderstaande bericht zien.Mogelijk moet u dan de functies die zijn verwijderd toen de werkmap werd gedowngraded opnieuw toevoegen.

![Waarschuwingsbericht: De werkmap wordt geüpgraded van versie 10.3 naar versie 10.4 wanneer deze wordt opgeslagen.Het geüpgrade bestand kan niet worden gelezen door eerdere versies van de toepassing.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/downgrade_workbook_upgrade.png)

**Opmerking:** Databronnen worden niet gedowngraded tijdens publicatie.

## Een oudere versie van Tableau Cloud of Tableau Server downloaden

Als u Tableau Cloud of Tableau Server gebruikt, kunt u een werkmap downloaden en deze openen in een oudere versie van Tableau Desktop.

1. Om te bepalen welke versie van Tableau Desktop u gebruikt, selecteert u Help > Info over Tableau uit het bovenste menu.
    
    ![Help voor Tableau Desktop waarbij Info over Tableau is geselecteerd](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Desktop_AboutTableau.png)
2. Open in Tableau Server of Tableau Cloud de weergave die u wilt downloaden.
3. Klik op de knop **Download**, en klik vervolgens op **Tableau-werkmap**.
4. Selecteer de versie waarnaar u wilt exporteren.(De oudste versie die u kunt downloaden is Tableau Desktop 10.5.)

Zie [Weergaven en werkmappen downloaden](https://help.tableau.com/current/pro/desktop/nl-nl/export.htm) voor meer informatie.

## Aanvullende hulpmiddelen voor compatibiliteit

Bekijk in de Tableau-implementatiegids [Werkmappen compatibel maken tussen versies](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_compatibility.htm) voor meer informatie over hoe verschillende versies van Tableau-producten met elkaar samenwerken.