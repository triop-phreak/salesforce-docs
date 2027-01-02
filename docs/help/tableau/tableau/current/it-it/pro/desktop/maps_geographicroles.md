---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64146e8b8195dbecf39d6b01039634bc45c1ebf9b0386dd669a503678fbc2862
title: Formattare i campi geografici in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95d151c21873b89eed90f44de976d673dcac416d5c2635f7eccc6708cfcb3eb1
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Assegnare ruoli geografici

In questo articolo viene descritto come assegnare un ruolo geografico a un campo in Tableau per poterlo utilizzare al fine di creare una vista mappa.

Un _ruolo geografico_ associa ogni valore in un campo con valore di latitudine e longitudine. Quando si assegna un ruolo geografico a un campo, vengono assegnati i valori di latitudine e longitudine a ogni località dei dati in base a quelli già integrati nel server delle mappe di Tableau.

## Assegnare un ruolo geografico a un campo

L’assegnazione di un ruolo geografico in base al tipo di località (ad esempio, Stato o CAP) consente di tracciare i dati in modo corretto nella vista mappa. Ad esempio, è possibile assegnare il ruolo geografico Città a un campo contenente un elenco di nomi di città.

Quando un campo viene assegnato a un ruolo geografico, viene creata una vista mappa quando si aggiunge il campo a **Dettagli** nella scheda **Indicatori**. In altre parole, le informazioni vengono _geocodificate_ in quel campo.

**Per assegnare un ruolo geografico a un campo:**

- Nel riquadro Dati, fai clic sull’icona del tipo di dati accanto al campo, seleziona Ruolo geografico, quindi seleziona quello che desideri assegnare al campo.

![Menu Ruoli geografici per selezionare il tipo di ruolo geografico.](/tableau/current/it-it/pro/desktop/it-it/Img/georoles1.png)

Quando assegni un ruolo geografico a un campo, vengono aggiunti due campi all’area delle misure del riquadro Dati: Latitudine (generata) e Longitudine (generata).

Questi campi contengono i valori di latitudine e longitudine che vengono assegnati ai ruoli geografici Latitudine e Longitudine. Facendo doppio clic su ognuno di questi campi, vengono aggiunti agli spazi Righe e Colonne e viene creata una vista mappa che utilizza la mappa di sfondo di Tableau.  
![Misure di latitudine e longitudine generate da Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/georoles2.png)

## Tipi di ruoli geografici in Tableau

Nella seguente tabella vengono descritti i ruoli geografici disponibili in Tableau. Molti ruoli sono internazionali, ma alcuni sono limitati ai soli Stati Uniti.

Puoi assegnare ruoli geografici ai campi in base al tipo di dati geografici che contengono. Ad esempio, è possibile assegnare il ruolo geografico Aeroporto a un campo contenente i codici aeroportuali IATA (International Air Transport Association, Associazione Internazionale del Trasporto Aereo).

Se i dati della località non rientrano in uno di questi ruoli, potrebbe essere necessario importare la geocodifica personalizzata per tracciare i dati in una mappa. Per maggiori informazioni, consulta [Collocazione su una mappa delle posizioni Geocode non riconosciute da Tableau](https://help.tableau.com/current/pro/desktop/it-it/custom_geocoding.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Ruolo geografico</b></td><td class="BodyD-Column1-Body1"><b>Assegnare questo ruolo a un campo se contiene:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Aeroporto</td><td class="BodyD-Column1-Body2">Codici aeroportuali IATA o ICAO.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Prefisso telefonico (Stati Uniti)</td><td class="BodyD-Column1-Body1">Prefissi telefonici degli Stati Uniti; solo numeri.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (Stati Uniti)</td><td class="BodyD-Column1-Body2">Le aree statistiche basate su core degli Stati Uniti (CBSA, Core Based Statistical Areas), che includono le aree metropolitane statistiche (MSA, Metropolitan Statistical Areas), definite dall’Ufficio per la gestione e il bilancio degli Stati Uniti. Codici e nomi CBSA/MSA sono riconosciuti.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Città</td><td class="BodyD-Column1-Body1">Le città mondiali con popolazione pari o superiore a 15.000 individui. I nomi sono in inglese (UK o US), francese, tedesco, spagnolo, portoghese brasiliano, giapponese, coreano e cinese (semplificato e tradizionale).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Distretto congressuale (Stati Uniti)</td><td class="BodyD-Column1-Body2">Distretti congressuali statunitensi.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Paese/Area</td><td class="BodyD-Column1-Body1">Paesi, regioni e territori internazionali. I nomi sono in inglese (UK o US), francese (Canada e Francia), tedesco, spagnolo, portoghese , brasiliano, giapponese, coreano, cinese (semplificato e tradizionale), svedese, thailandese e olandese. Tableau inoltre riconosce i codici FIPS 10, ISO 3166-1 alpha 2 e ISO 3166-1 alpha 3. I nomi sono inclusi in varie forme, tra cui quella estesa, breve e diverse abbreviazioni.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Provincia</td><td class="BodyD-Column1-Body2">Divisioni amministrative di secondo livello per alcuni Paesi selezionati. Ad esempio, contee statunitensi, départements francesi, kriese tedeschi ecc.<br><br><b>Nota:</b> le definizioni di divisione amministrativa di secondo livello variano in base al Paese. In Tableau, tutte le divisioni amministrative di secondo livello sono geocodificate con il ruolo geografico Provincia. Per maggiori informazioni, consulta la sezione <a href="https://help.tableau.com/current/pro/desktop/it-it/maps_data.htm#Counties" class="xref">Dati relativi alle posizione supportati da Tableau per la creazione di viste mappa</a>.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europa</td><td class="BodyD-Column1-Body1">Codici di livello 1-3 della nomenclatura delle unità territoriali statistiche NUTS (Nomenclature of Territorial Units for Statistics). Sono supportati codici e nomi, inclusi sinonimi.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitudine</td><td class="BodyD-Column1-Body2">Latitudine in gradi decimali. Disponibile solo per i campi numerici.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitudine</td><td class="BodyD-Column1-Body1">Longitudine in gradi decimali. Disponibile solo per i campi numerici.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Stato/regione</td><td class="BodyD-Column1-Body2">Stato, regione e altre divisioni amministrative internazionali di primo livello. I nomi sono in inglese (UK o US), francese, tedesco, spagnolo, portoghese brasiliano, giapponese, coreano e cinese (semplificato e tradizionale). <b>Nota:</b> alcuni nomi sono disponibili solo nel formato locale.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">CAP</td><td class="BodyA-Column1-Body1">CAP e codici postali per Paesi selezionati. Ad esempio, i codici postali statunitensi a cinque cifre, i codici postali australiani a quattro cifre, i codici postali tedeschi a cinque cifre ecc. Per maggiori informazioni, consulta la sezione <a href="https://help.tableau.com/current/pro/desktop/it-it/maps_data.htm#ZIP" target="_blank" class="xref">Dati relativi alle posizione supportati da Tableau per la creazione di viste mappa</a>.</td></tr></tbody></table>

## Vedi anche:

[Dati relativi alle posizione supportati da Tableau per la creazione di viste mappa](https://help.tableau.com/current/pro/desktop/it-it/maps_data.htm)

[Collocazione su una mappa delle posizioni Geocode non riconosciute da Tableau](https://help.tableau.com/current/pro/desktop/it-it/custom_geocoding.htm)

[Combinare i dati geografici](https://help.tableau.com/current/pro/desktop/it-it/maps_customgeocode_ex_datablend.htm)

[Creare mappe Tableau da file spaziali](https://help.tableau.com/current/pro/desktop/it-it/maps_shapefiles.htm)

[Modificare le posizioni sconosciute o ambigue](https://help.tableau.com/current/pro/desktop/it-it/maps_editlocation.htm)