---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22bb92165d9cc5857f55aa9a9912ae905525951c6a7796b0566f9405857016b2
title: Bestandstypen en mappen in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2abf8ddb7d43ac21d03ac9a1a63429d6940ca4156069fc9deffd55a69c1b9af9
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bestandstypen en mappen in Tableau

U kunt uw werk opslaan in verschillende Tableau-specifieke bestandstypen: werkmappen, bladwijzers, verpakte databestanden, data-extracten en dataverbindingsbestanden.Elk van deze bestandstypen wordt hieronder beschreven.Zie [Uw werk opslaan](https://help.tableau.com/current/pro/desktop/nl-nl/save_savework.htm) voor gerelateerde details.

- Werkmappen (.twb) – Tableau-werkmapbestanden hebben de bestandsextensie .twb.Werkmappen bevatten één of meer werkbladen, plus nul of meer dashboards en verhalen.
- Bladwijzers (.tbm) – Tableau-bladwijzerbestanden hebben de bestandsextensie .tbm.Bladwijzers bevatten één werkblad en vormen een eenvoudige manier om uw werk snel te delen.Zie [Een bladwijzer opslaan](https://help.tableau.com/current/pro/desktop/nl-nl/save_savework.htm#Bookmark) voor meer informatie.
- Werkmappakketten (.twbx) – Tableau-werkmappakketten hebben de bestandsextensie .twbx.Een werkmappakket is een enkel zipbestand dat een werkmap bevat, samen met eventuele ondersteunende lokale bestandsdata en achtergrondafbeeldingen.Deze opmaak is de beste manier om uw werk te verpakken en te delen met anderen die geen toegang hebben tot de originele data.Zie [Werkmappakketten](https://help.tableau.com/current/pro/desktop/nl-nl/save_savework_packagedworkbooks.htm) voor meer informatie.
- Extract (.hyper) – Tableau-extractbestanden hebben de extensie .hyper.Extractbestanden zijn een lokale kopie van een subset of volledige dataset. U kunt deze gebruiken om data met anderen te delen wanneer u offline moet werken en om de prestaties te verbeteren.Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.
- Databron (.tds) – Tableau-databronbestanden hebben de bestandsextensie .tds.Databronbronbestanden zijn snelkoppelingen waarmee u snel verbinding kunt maken met de oorspronkelijke data die u vaak gebruikt.Databronbestanden bevatten niet de daadwerkelijke data, maar alleen de informatie die nodig is om verbinding te maken met de daadwerkelijke data en eventuele wijzigingen die u in de daadwerkelijke data hebt aangebracht, zoals het wijzigen van standaardeigenschappen, het maken van berekende velden, het toevoegen van groepen, enzovoort.Zie [Databronnen opslaan](https://help.tableau.com/current/pro/desktop/nl-nl/export_connection.htm) voor meer informatie.
- Databronpakket (.tdsx) – Tableau-databronpakketbestanden hebben de bestandsextensie .tdsx.Een databronpakket is een zipbestand dat het hierboven beschreven databronbestand (.tds) bevat, evenals alle lokale bestandsdata, zoals extractbestanden (.hyper), tekstbestanden, Excel-bestanden, Access-bestanden en lokale kubusbestanden.Met deze opmaak kunt u één bestand maken dat u vervolgens kunt delen met anderen die mogelijk geen toegang hebben tot de oorspronkelijke data die lokaal op uw computer zijn opgeslagen.Zie [Databronnen opslaan](https://help.tableau.com/current/pro/desktop/nl-nl/export_connection.htm) voor meer informatie.

Deze bestanden kunnen worden opgeslagen in de bijbehorende mappen in de directory Mijn Tableau-opslagplaats. Deze directory wordt automatisch aangemaakt in de map Mijn documenten wanneer u Tableau installeert.U kunt uw werkbestanden ook op andere locaties opslaan, bijvoorbeeld op uw bureaublad of in een netwerkdirectory.

## De opslagplaatslocatie wijzigen

U kunt een nieuwe locatie voor de Tableau-opslagplaats opgeven als u niet de standaardlocatie in uw map Documenten gebruikt.Als u bijvoorbeeld uw data op een netwerkserver moet opslaan in plaats van op uw lokale computer, kunt u Tableau naar de externe opslagplaats laten verwijzen.

1. Selecteer Bestand > Opslagplaatslocatie.
2. Selecteer in het dialoogvenster Een opslagplaats selecteren een nieuwe map die als nieuwe opslagplaatslocatie zal fungeren.
3. Start Tableau opnieuw op, zodat de nieuwe opslagplaats wordt gebruikt.

Als u de opslagplaatslocatie wijzigt, worden de bestanden in de oorspronkelijke opslagplaats niet verplaatst.In plaats daarvan maakt Tableau een nieuwe opslagplaats waarin u uw bestanden kunt opslaan.