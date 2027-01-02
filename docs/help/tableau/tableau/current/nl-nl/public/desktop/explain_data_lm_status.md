---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c65e4b9c5a631d8be296d8ed00d808587deac0194318a0d115a1dde6246d395
title: Geanalyseerde velden in Data uitleggen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 132d2c1f4a9df53e1ddbc75f10071537a3575014a388c34b7f9768d35fa3b61e
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geanalyseerde velden in Data uitleggen

Data uitleggen voert een statistische analyse uit op een dashboard of blad om markeringen te vinden die uitschieters zijn, of specifiek op een door u geselecteerde markering. Bij de analyse wordt ook rekening gehouden met mogelijk gerelateerde datapunten uit de databron die niet in de huidige weergave worden weergegeven.

Data uitleggen omvat mogelijk niet elke kolom van de databron in de analyse. In veel gevallen worden bepaalde veldtypen automatisch uitgesloten van de analyse. Zie [Velden standaard uitgesloten](#DefaultExcFields) voor meer informatie.

![Weergave van 'Data uitleggen' met geanalyseerde velden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_viewfields.gif)

**Opmerking**: dimensies met meer dan 500 unieke waarden komen niet in aanmerking voor analyse (tenzij de auteur dit toestaat in Data-instellingen uitleggen).

Alle gebruikers kunnen informatie bekijken over welke velden zijn opgenomen of uitgesloten in de huidige analyse. Creators en Explorers met bewerkingsmachtigingen kunnen de velden bewerken die Data uitleggen gebruikt voor statistische analyse.

## Velden bekijken die zijn geanalyseerd door Data uitleggen

Wanneer u een uitleg uitvouwt voor een meetwaarde die bijdraagt aan de waarde van de markering, wordt onderaan het venster Datagids een link weergegeven met het aantal velden dat in de analyse is meegenomen.

![Details van 'Data uitleggen' met een link om de 14 van de 23 velden te bekijken die relevant zijn voor de hogere somwaarde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_fieldslink.png)

Klik op de link om de lijst te bekijken met velden die wel of niet zijn opgenomen in de huidige statistische analyse.

Wanneer een databron meer dan 1000 niet-gevisualiseerde dimensies of meetwaarden bevat, ziet u mogelijk een waarschuwing met de vraag of u wilt dat Data uitleggen meer velden meeneemt. Klik op Alles uitleggen om een langere analyse uit te voeren met meer velden. Het kan langer duren voordat de analyse is voltooid.

#### Velden bekijken die door Data uitleggen worden gebruikt voor statistische analyse

1. [Voer Data uitleggen uit op een dashboard, blad of markering](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_basics.htm#RunExD).
2. Klik in het venster Datagids onder **Bijdragend aan de waarde van** op een meetwaardenaam.  
      
    ![Details van Data uitleggen voor een geanalyseerde markering, met gehighlighte tekst die een hogere dan verwachte som voor de reisafstand beschrijft, namelijk 8800.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_viewfields1.png)
3. Klik op de link _aantal-velden_ onderaan het venster.  
      
    ![Details van Data uitleggen voor een geanalyseerde markering, met de tekst '12 van de 23 velden' gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_viewfields2.png)

## Velden wijzigen die worden gebruikt voor statistische analyse

Creators en Explorers met bewerkingsmachtigingen kunnen op het tabblad Velden van het dialoogvenster Data-instellingen uitleggen velden selecteren die moeten worden opgenomen in of uitgesloten van de statistische analyse.

![Venster met instellingen voor 'Data uitleggen' met informatie over de data-instellingen, waaronder velden en datatypen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_settings.png)

Wanneer een databron dimensies bevat met een groot aantal unieke waarden (maximaal 500), worden deze velden niet meegenomen in de analyse.

#### Velden bewerken die door Data uitleggen worden gebruikt voor statistische analyse

Instellingen voor geanalyseerde velden worden toegepast op databronniveau.

1. Voer Data uitleggen uit op een markering tijdens het bewerken van een weergave.
2. Klik in het venster Datagids op het instellingenpictogram onderaan het venster. Of klik op de knop Bewerken in de weergave Geanalyseerde velden ([geanalyseerde velden openen](#ViewAnalyzed)).  
      
    ![De knop Bewerken in het deelvenster Geanalyseerde velden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_editfields.png)
3. Klik in het dialoogvenster Data-instellingen uitleggen op het tabblad Velden.
4. Klik op een vervolgkeuzepijl naast een veldnaam en selecteer Automatisch of Nooit opnemen en klik vervolgens op OK.  
      
    Houd er rekening mee dat velden minder dan 500 unieke waarden mogen bevatten om in de analyse te worden opgenomen.  
      
    ![Het venster met instellingen van Data uitleggen met een geselecteerde meetwaarde en een uitgevouwen vervolgkeuzemenu waarin u opties ziet voor het opnemen of uitsluiten van het veld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_excludefield.png)

## Velden standaard uitgesloten

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Velden standaard uitgesloten</th><th>Redenen voor uitsluiting</th></tr></thead><tbody><tr><td><p>Alle niet-gevisualiseerde meetwaarden wanneer er meer dan 1000 meetwaarden in de databron staan.</p><p>Alle niet-gevisualiseerde dimensies wanneer er meer dan 1000 dimensies in de databron staan.</p></td><td><p>Het berekenen van uitleg voor meer dan 1000 niet-gevisualiseerde meetwaarden of dimensies kan langer duren, soms wel enkele minuten. Deze velden worden standaard uitgesloten voor de eerste analyse, maar u kunt ervoor kiezen ze op te nemen in een verdere analyse.</p><p>In deze situatie ziet u mogelijk een waarschuwing met de vraag of u wilt dat Data uitleggen meer velden meeneemt. Klik op de waarschuwingslink voor meer informatie. Klik op <span class="uicontrol">Alles uitleggen</span> om een langere analyse uit te voeren met meer velden.</p></td></tr><tr><td>Velden die gebruik maken van geometrie, breedtegraad of lengtegraad</td><td>Geometrie, breedtegraad en lengtegraad kunnen op zichzelf geen uitleg vormen. Het is zeer waarschijnlijk dat een uitleg die de breedtegraad of lengtegraad als uitleg noemt, voortkomt uit een valse correlatie en niet uit een waarschijnlijke uitleg.</td></tr><tr><td>Dimensies met hoge kardinaliteit (dimensies met &gt; 500 leden)</td><td><p>Dimensies met een hoge kardinaliteit duren langer om te berekenen. Dimensies met meer dan 500 unieke waarden komen niet in aanmerking voor analyse.</p></td></tr><tr><td>Groepen, bins of sets</td><td>Momenteel niet ondersteund.</td></tr><tr><td>Tabelberekeningen</td><td>Tabelberekeningen kunnen niet worden geanalyseerd als de tabelberekeningen zich op een ander detailniveau bevinden dan de weergave.</td></tr><tr><td>Niet-gevisualiseerde meetwaarden waarvan geen gemiddelde kan worden bepaald</td><td>Niet-gevisualiseerde meetwaarden waarvan geen gemiddelde kan worden bepaald, omvatten meetwaarden die berekende velden zijn waarbij de berekeningsexpressie aggregaties bevat (weergegeven als AGG()-velden wanneer ze aan het blad worden toegevoegd).</td></tr><tr><td>Discrete meetwaarden en continue dimensies</td><td>Momenteel niet ondersteund.</td></tr><tr><td>Verborgen velden</td><td>Niet beschikbaar.</td></tr><tr><td>Berekende velden met fouten</td><td>Er zijn geen waarden beschikbaar om te analyseren.</td></tr></tbody></table>