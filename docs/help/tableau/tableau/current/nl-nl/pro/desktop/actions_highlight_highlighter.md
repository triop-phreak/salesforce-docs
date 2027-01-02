---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31486e445b6d74f00b9fde71b57685b91aad2fae74dbbdeacc85b10aeb5a650e
title: Datapunten in context highlighten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/actions_highlight_highlighter.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight_highlighter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28d240167aac01be09ffb84d69fbbb0bd36de3e7f805022f49f0bcebc6d8e101
description: Use the highlighter to interactively search and emphasize specific marks while keeping view context.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datapunten in context highlighten

Wanneer u een weergave met veel data hebt, wilt u uw data mogelijk interactief verkennen en een specifieke markering of een groep markeringen highlighten en tegelijkertijd de context behouden van de positie van die markeringen in uw weergave.

Dit kunt u doen door de Highlighter in te schakelen voor een of meer discrete velden die in uw weergave zijn opgenomen en die het detailniveau beïnvloeden (zie [Hoe dimensies het detailniveau beïnvloeden in de weergave](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm#DimLOD) voor meer informatie).

U kunt trefwoorden gebruiken om naar overeenkomende datapunten te zoeken. De Highlighter markeert onmiddellijk de markeringen die (gedeeltelijk) overeenkomen met uw zoekopdracht naar trefwoorden. Als u de onderliggende databron voor de weergave bijwerkt, worden de data die in de Highlighter worden weergegeven automatisch ook bijgewerkt.

In het onderstaande voorbeeld is de Highlighter ingeschakeld voor het veld College. Een gedeeltelijke zoekactie naar het trefwoord Openbaar retourneert twee mogelijke overeenkomsten. In de weergave benadrukt Tableau de groep markeringen die overeenkomen met de gedeeltelijke zoekopdracht: Openbare zaken en Openbare gezondheid.

![Data-highlighter op een Tableau-werkblad.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/highlight_datahighlighter.png)

U kunt Highlighters inschakelen voor zoveel discrete velden in de weergave als u nodig hebt. U kunt echter slechts één waardenset tegelijk highlighten. Als u de highlightoptie wilt opnemen op dashboards en in story's, schakelt u deze in het werkblad in voordat u ze aan het dashboard toevoegt. U kunt ook eerst het werkblad selecteren op het dashboard, vervolgens Analyse > Highlighters in het bovenste menu en ten slotte velden in de lijst.

**Alleen Tableau Desktop**: als u de notatie van de Highlighter-kaart wilt wijzigen nadat u deze hebt ingeschakeld, selecteert u Notatie > Highlighter.

Highlighters werken op meerdere werkbladen in een dashboard als hetzelfde veld in al die werkbladen staat. Als hetzelfde veld niet wordt gevonden, wordt er geen overeenkomst gevonden voor de gehighlighte waarde en worden de waarden in die werkbladen grijs weergegeven. Als er meerdere Highlighters op een dashboard worden weergegeven, kan er slechts één Highlighter tegelijk actief zijn. In dat geval wordt de highlight weergegeven voor de Highlighter die het laatst is gebruikt.

## Highlights inschakelen

1. Klik met de rechtermuisknop op een discreet veld dat in de weergave is opgenomen en dat het detailniveau in de weergave beïnvloedt. Selecteer vervolgens Highlighter tonen in het contextmenu.
    
    ![Het contextmenu voor een veld met de optie om highlighter weer te geven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/show_highlighter1.png)
2. Klik in het dialoogvenster Highlighter en voer een van de volgende handelingen uit:

- Voer een trefwoord in om te zoeken naar overeenkomende markeringen om te highlighten.
- Voer een gedeeltelijk trefwoord in om te zoeken naar alle relevante overeenkomsten die uw zoektekst bevatten.
- Selecteer een item in de vervolgkeuzelijst. U kunt één item tegelijk selecteren.
- Wijs met de muis items in de vervolgkeuzelijst aan om markeringen in de weergave te highlighten voor een ad-hocanalyse.
    
    ![Demo van data-highlighter.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/data_highlighter_demo.gif)  
    Klik op de afbeelding hierboven om de animatie opnieuw af te spelen.

4. Herhaal stap 1 en 2 om meer Highlighters toe te voegen.
    
    U kunt ook markeringslabels weergeven op gehighlighte markeringen. Als u markeringslabels wilt inschakelen, klikt u op de kaart Markeringen op Label en selecteert u achtereenvolgens het selectievakje Markeringslabels tonen en Gehighlight in de sectie Te labelen markeringen.