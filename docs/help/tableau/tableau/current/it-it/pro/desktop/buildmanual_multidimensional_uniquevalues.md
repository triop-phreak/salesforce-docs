---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 150a726e203103230210f3dba8eff381b410d6faf26600587729045c9af5588d
title: Definire i valori univoci
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 801eab055167d2906a4b4ae6383efa5a8c8537d15fd49afd48d64e002d8bc3fe
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Definire i valori univoci

**Nota:** le seguenti informazioni si applicano solo a determinate origini dati multidimensionali (cubo).

A volte, quando si creano viste in Tableau, un campo avrà più membri con lo stesso nome. Ad esempio, potresti avere una vista che mostra il profitto medio mensile su diversi anni. Il mese di febbraio appare più volte (una volta per ogni anno).

![Il mese di febbraio appare due volte su un grafico a linee, una volta per ogni anno.](/tableau/current/it-it/pro/desktop/it-it/Img/wwd_uniquevalues1.png)

Mentre il nome, febbraio, è ripetuto, ogni istanza di febbraio può essere considerata simile o univoca. Se li consideri simili, verranno visualizzate nella stessa colonna se si decide di spostare il campo Anno su Colore. Tuttavia, se li consideri univoci, verranno trattati come due valori diversi.

![Due grafici a linee, uno con linee sovrapposte e valori mensili non univoci, l'altro con linee separate e valori mensili univoci.](/tableau/current/it-it/pro/desktop/it-it/Img/unique_values3.png)

In genere è corretto considerare simili i nomi ripetuti all’interno dei campi data e ora (come nell’esempio precedente), ma se vi sono nomi ripetuti nel campo Nome cliente, non vorrai considerare i due clienti come la stessa persona.

Per definire come desideri che Tableau determini se i valori ripetuti sono unici, fai clic con il tasto destro del mouse (Ctrl+clic su Mac) sulla dimensione nel riquadro Dati e seleziona una delle seguenti opzioni nel menu contestuale Valori univoci:

- Per codice: ogni membro è considerato univoco in base al codice assegnatogli dall’amministratore di sistema al momento della creazione del database. I membri con lo stesso nome ma con codici diversi vengono trattati come valori univoci.
- Per nome: ogni membro è considerato univoco in base al nome del membro. I membri con lo stesso nome (indipendentemente dai rispettivi codici) vengono trattati come se fossero identici.

Per impostazione predefinita, i valori di data e ora univoci sono determinati in base al nome e tutti gli altri valori sono determinati dal codice.