---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d248ff3347c4cde5d1736d8be43ee549a284595f9caaf52388f2871a94bf2f6
title: Achtergrondtaken voor extracten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efafac6898305773c545b6f3ca799cbce1fd68d59eec7556127aa75555fac22e
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Achtergrondtaken voor extracten

In de weergave Achtergrondtaken voor extracten worden extractspecifieke taken weergegeven die op de server worden uitgevoerd. Deze weergave geeft u een momentopname van de Tableau Cloud\-activiteit van de afgelopen 30 dagen.

![In de tijdreeksgrafiek wordt het aantal extracten weergegeven dat de afgelopen zeven dagen op de server is uitgevoerd, terwijl het staafdiagram het dagelijkse aantal geslaagde en mislukte extracten weergeeft.](/tableau/current/nl-nl/online/nl-nl/Img/adminview_extract.png)

## Deze weergave begrijpen

Om deze vooraf gebouwde beheerweergave beter te begrijpen, moet u rekening houden met het volgende:

- De tabel Welke extracten zijn op deze server uitgevoerd? geeft een overzicht van de extracten die zijn uitgevoerd in de in Tijdlijn opgegeven tijdsperiode.
- U kunt op Gelukt of Fout klikken om de tabel te filteren op basis van status.
- U kunt ook op een specifieke taak klikken om de grafiek Hoeveel tijd namen extracten in beslag? voor de geselecteerde taak bij te werken.
- De tabel Hoeveel extracten zijn gelukt of mislukt? wordt bijgewerkt voor de status (geslaagd of mislukt) van de taak, maar het aantal geslaagde of mislukte extracten verandert niet.

### Status

Taken kunnen de status Gelukt of Fout hebben.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Pictogram</th><th>Beschrijving</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/nl-nl/Img/icon_adminview_error.png" alt="Foutpictogram in de beheerdersweergave."></td><td><b>Fout</b> - De server kon de taak niet voltooien.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/nl-nl/Img/icon_adminview_success.png" alt="Succespictogram in de beheerdersweergave."></td><td><b>Gelukt</b> - De server heeft de taak voltooid.</td></tr></tbody></table>

### Details bekijken over een taak

Gebruik de muis om over het pictogram Gelukt of Fout te bewegen voor meer informatie over de taak.

![Informatie over de status van het data-extract.](/tableau/current/nl-nl/online/nl-nl/Img/adminview_extract_details.png)

#### Fouten in taakdetails

Als een vernieuwingstaak de time-outlimiet bereikt, ziet u mogelijk een van de volgende fouten in de taakdetails:

- _De resourcelimiet voor de querytijd (7200 seconden) is overschreden._
- _com.tableau.nativeapi.dll.TableauCancelException: Bewerking geannuleerd._
- _De resourcelimiet voor de querytijd (8100 seconden) is overschreden._

Zie [Tijdlimiet voor extractvernieuwingen](https://help.tableau.com/current/online/nl-nl/schedule_add.htm#timeout) voor meer informatie over de time-outlimiet voor vernieuwingstaken en suggesties voor het oplossen van deze fouten.