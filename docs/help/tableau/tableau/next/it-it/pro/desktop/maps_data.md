---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3dca4b42dfa219ecf4187f6cffe5899d73a51784f98848941fb17f2797b3f445
title: Dati relativi alle posizione supportati da Tableau per la creazione di viste mappa
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 133d3ce994834dde1f4c4d90213dae7aaed38ea6738a6f156bf83102359b9d80
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Dati relativi alle posizione supportati da Tableau per la creazione di viste mappa

Tableau supporta codici aeroporto, città, paesi, regioni, territori, stati, province e alcuni codici postali e distretti amministrativi di secondo livello (equivalenti di regione). Anche i prefissi telefonici degli Stati Uniti, le aree statistiche combinate (CBSA), le aree metropolitane (MSA), i distretti congressuali e i codici postali sono supportati da Tableau. Inoltre, tutte le coordinate di latitudine e longitudine sono supportate, purché siano in gradi decimali.

**Nota:** per un elenco completo dei dati di posizione per nazione supportati da Tableau, consulta [Informazioni sulle mappe Tableau](https://www.tableau.com/it-it/mapdata#data) sul sito Web Tableau.

  

## Cosa fare se Tableau non riconosce i tuoi dati di posizione

- **Se i tuoi dati di posizione vengono riconosciuti e i ruoli geografici vengono assegnati automaticamente ai tuoi campi** (te ne accorgerai dall’icona del mappamondo ![Icona del globo che indica l’applicazione del ruolo geografico al campo.](/tableau/next/it-it/pro/desktop/it-it/Img/geoicon.png) accanto al riquadro **Dati** ), è possibile creare una vista mappa. Fai doppio clic su uno di questi campi geografici e otterrai una mappa.
- **Se Tableau non riconosce immediatamente i tuoi dati di posizione** e non è possibile creare una vista mappa, sarà necessario assegnare ruoli geografici ai campi. Per maggiori informazioni, consulta la sezione [Assegnare un ruolo geografico a un campo](https://help.tableau.com/v0.0/pro/desktop/it-it/maps_geographicroles.htm#AssignRole).
    
    **Nota**: questa procedura funziona solo se i tuoi dati di posizione sono supportati da Tableau. Se i tuoi dati non sono supportati da Tableau, è possibile provare a eseguire il mapping dei dati in Tableau in questi due modi:
    
    - [Modificare i nomi delle posizioni nell’origine dati per far corrispondere i nomi delle posizioni di Tableau](https://help.tableau.com/v0.0/pro/desktop/it-it/maps_editlocation.htm)
    - [Geocodifica personalizzata dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/custom_geocoding.htm)
    - [Combinare i dati geografici](https://help.tableau.com/v0.0/pro/desktop/it-it/maps_customgeocode_ex_datablend.htm)
    - [Utilizzare dati spaziali per creare una vista mappa](https://help.tableau.com/v0.0/pro/desktop/it-it/maps_shapefiles.htm)
    
    **Nota**: la connessione ai dati spaziali è supportata nella versione 10.2 di Tableau Desktop e nelle versioni successive.

## Vedi anche

[Informazioni sui dati delle mappe Tableau](https://www.tableau.com/it-it/mapdata#data)

[Informazioni sui partner delle mappe Tableau](https://www.tableau.com/it-it/mapdata#vendors)

## Altri articoli in questa sezione