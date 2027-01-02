---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5533ed3a0a695ecb9bd05edd07cf9cc39b7b5f3ab39d4f9555d295cbb3a1da46
title: Creare mappe per evidenziare i cluster di dati visuali in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73fde9f687725277c807b0cdd93a223141d332a662ada931058fd7631415e29e
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare mappe per evidenziare i cluster di dati visuali in Tableau

In Tableau Desktop puoi creare mappe che facilitano l’individuazione dei cluster visuali simili a quelle proposte nell’esempio di seguito. Le mappe di questo tipo vengono chiamate mappe di distribuzione con puntini.

Le mappe di distribuzione con puntini sono ideali per mostrare la distribuzione delle posizioni dei punti dati.

In questa sezione è presente un esempio che illustra come creare una mappa di distribuzione con puntini. Segui l’esempio indicato in basso per scoprire come configurare l’origine dati e creare la vista per una mappa di distribuzione con puntini.

![Mappa con punti dati raggruppati negli Stati Uniti orientali.](/tableau/current/it-it/public/desktop/it-it/Img/pointdistribution_maps1.png)

## La tua origine dati

Per creare una mappa di distribuzione con puntini, l’origine dati deve includere i seguenti tipi di informazioni:

- Coordinate di latitudine e longitudine per ogni località

Ad esempio, la seguente tabella è un frammento dell’origine dati Grandine, inclusa nella [Cartella di lavoro di esempio Creare mappe di distribuzione con puntini in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) su Tableau Public. Contiene colonne per le coordinate di latitudine e longitudine delle tempeste di grandine avvenute negli Stati Uniti dal 1955 al 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitudine</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitudine</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Blocchi di base della mappa

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Spazio Colonne</b>:</td><td><i>Longitudine</i> (dimensione continua, ruolo geografico di longitudine assegnato)</td></tr><tr><td><b>Spazio Righe</b>:</td><td><i>Latitudine</i> (dimensione continua, ruolo geografico di latitudine assegnato)</td></tr><tr><td><b>Tipo di indicatore</b>:</td><td><i>Automatico</i></td></tr></tbody></table>

## Creare la vista mappa

Per seguire l’esempio, scarica la [Cartella di lavoro di esempio Creare mappe di distribuzione con puntini in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) da Tableau Public e aprila in Tableau Desktop.

1. Apri un nuovo foglio di lavoro.
2. Assicurati che al campo della latitudine sia stato assegnato il ruolo geografico **Latitudine** e che al campo della longitudine sia stato assegnato il ruolo geografico **Longitudine**.
    
    Per maggiori informazioni, consulta [Assegnare un ruolo geografico a un campo](https://help.tableau.com/current/public/desktop/it-it/maps_geographicroles.htm#AssignRole).
3. Nel riquadro Dati, fai doppio clic sui campi **Latitudine** e **Longitudine** per aggiungerli alla vista.
    
    I campi Latitudine e Longitudine vengono aggiunti agli spazi Colonne e Righe e viene creata una vista mappa con un punto dati.
    
    ![Mappa degli Stati Uniti con un punto di colore blu che indica il Missouri.](/tableau/current/it-it/public/desktop/it-it/Img/pointdistribution_maps2.png)
4. Nello spazio Colonne, fai clic con il pulsante destro del mouse su **Longitudine** e seleziona Dimensione.
    
    ![Un menu a discesa con opzioni per filtrare, formattare e modificare la dimensione della longitudine media.](/tableau/current/it-it/public/desktop/it-it/Img/pointdistribution_maps3.png)
5. Nello spazio Righe, fai clic con il pulsante destro del mouse su **Latitudine** e seleziona Dimensione.
    
    La vista mappa viene aggiornata con tutte le località presenti nell’origine dati.
    
    **Nota**: potrebbe essere necessario filtrare alcuni punti dati dalla vista.
6. Nella scheda Indicatori, fai clic su Dimensioni, quindi sposta il dispositivo di scorrimento a sinistra.
    
    ![Barra di scorrimento Dimensione della scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/pointdistribution_maps4.png)

La mappa di distribuzione con puntini è ora completa. Ora sulla mappa viene tracciato un punto dati per ogni località presente nell’origine dati (fatta eccezione per eventuali filtri applicati alla vista). Ora puoi vedere che la maggior parte delle tempeste di grandine si verifica nella metà orientale degli Stati Uniti.

![Mappa degli Stati Uniti con indicatori di colore blu che indicano i punti dati.](/tableau/current/it-it/public/desktop/it-it/Img/pointdistribution_maps5.png)

## Vedi anche:

[Concetti di mapping in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_build.htm)

[Creare mappe che mostrano i valori quantitativi in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_howto_symbol.htm)