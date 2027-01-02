---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cd75e36a992c39a36b661201cfc40c83c73158a6a3b6f12534462a817883f88
title: Relatieve-datumfilters maken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e285b36a3d44abe0591aef33765048125e0a77390b79fb27535e60fb4063a8af
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Relatieve-datumfilters maken

Relatieve-datumfilters worden dynamisch bijgewerkt om een tijdsperiode weer te geven die relatief is aan het moment waarop u de weergave opent, zoals de huidige week, het jaar tot nu toe of de afgelopen 10 dagen. Met relatieve-datumfilters kunt u eenvoudig weergaven maken die altijd de meest recente data weergeven.

### Stap 1: Een datumveld toevoegen aan de filtercontainer

Sleep een datumveld van het deelvenster Data naar de container Filters. Ga naar het dialoogvenster Veld filteren en selecteer achtereenvolgens Relatieve datum en Volgende.

![Dialoogvenster Veld filteren met opties om te filteren op relatieve datum of datumbereik.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/qs_relative_dates1.png)

### Stap 2: Een tijdseenheid selecteren

Ga naar het dialoogvenster Filter, selecteer Relatieve data en kies de tijdseenheid voor het filter. Om bijvoorbeeld alleen de laatste drie weken weer te geven, selecteert u Weken.

![Een dialoogvenster met opties om datums te filteren. U kunt filteren op specifieke datums of op relatieve datums, zoals deze week, vorige week of volgende week.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/qs_relative_dates2.png)

### Stap 3: De datumperiode definiëren

Gebruik de opties in het onderste gedeelte van het dialoogvenster Filter om op te geven welke datumperiode u in de weergave wilt opnemen. Als u bijvoorbeeld de laatste drie weken wilt tonen, selecteert u Laatste en voert u vervolgens het nummer 3 in.

![Een vervolgkeuzemenu met opties om te filteren op relatieve datums, waaronder de vorige week of de komende week.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/qs_relative_dates3.png)

Het specifieke tijdsbereik dat u hebt geselecteerd, wordt rechtsboven in het dialoogvenster Filter weergegeven.

![Een visualisatie gefilterd op relatieve datums van 26 april 2015 tot en met 2 mei 2015.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/qs_relative_dates4.png)

**Opmerking**: de 'laatste’ datumperioden omvatten de volledige huidige tijdseenheid, zelfs als sommige datums nog niet hebben plaatsgevonden. Als u bijvoorbeeld de laatste maand selecteert en de huidige datum 7 januari is, geeft Tableau datums van 1 tot en met 31 januari weer.

### Stap 4: De bijgewerkte weergave bekijken

De weergave wordt nu bijgewerkt, zodat altijd het door u gekozen relatieve datumbereik wordt weergegeven.

![Een lijndiagram waarin de winsttrends voor de besteldatum worden weergegeven.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/qs_relative_dates5.png)

Nadat u relatieve-datumfilters hebt gemaakt, kunt u deze in de weergave weergeven als kaarten. Zie [Interactieve filters weergeven in de weergave](https://help.tableau.com/v0.0/public/desktop/nl-nl/filtering.htm#ShowFilter). Om het specifieke datumbereik te bevestigen, kunnen gebruikers het menu op de filterkaart selecteren:

![Een visualisatie gefilterd op relatieve datums van 1 januari 2018 tot en met 31 december 2020.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/qs_relative_dates6.png)