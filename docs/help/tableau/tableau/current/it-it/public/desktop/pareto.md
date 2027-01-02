---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f45d2c2b4446f29564caca1d83f643b89be58b9ccf2ea072a380d3ea72289be5
title: Creare un grafico di Pareto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/pareto.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/pareto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecd26ea9bbabae0c558c91f6a4460aae1799c2c5ed7f6a91ae1c8e5ef95c7da0
description: Create a Pareto chart combining bars and a cumulative line using a table calculation.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Creare un grafico di Pareto

Un grafico di Pareto è un tipo di grafico contenente sia barre che un grafico a linee, dove i singoli valori sono rappresentati in ordine decrescente da barre e il totale complessivo crescente è rappresentato da una linea.Prende il nome da Vilfredo Pareto, ingegnere, sociologo, economista, scienziato politico e filosofo italiano, che ha formulato quello che è diventato il principio di Pareto.Pareto ha osservato che l’80% dei terreni è tipicamente di proprietà del 20% della popolazione.Pareto ha esteso il suo principio osservando che il 20% dei baccelli del suo orto conteneva l’80% dei piselli.In seguito, il principio è stato ulteriormente applicato da altri per dimostrare che, per molti eventi, circa l’80% degli effetti deriva dal 20% delle cause.In ambito aziendale, ad esempio, l’80% dei profitti non di rado deriva dal 20% dei prodotti disponibili.

In Tableau, puoi applicare un calcolo tabellare ai dati di vendita per creare un grafico che mostra la percentuale delle vendite totali che provengono dai prodotti principali e quindi identificare i segmenti chiave della base clienti che sono più importanti per il successo dell’azienda.

La procedura utilizza l’origine dati Esempio - Supermercato fornita con Tableau Desktop.

## Prepararsi all’analisi

Prima di iniziare l’analisi, decidi a quali domande desideri una risposta.Queste domande determinano la categoria (dimensione) e il numero (misura) su cui basare l’analisi.Nell’esempio che segue, la domanda è relativa a quali prodotti (catturati dalla dimensione Sottocategoria) rappresentano il maggior numero di vendite totali.

A un livello generale, il processo richiede di eseguire quanto segue:

1. Crea un grafico a barre che mostra le vendite per sottocategoria, in ordine decrescente.
2. Aggiungi un grafico a linee che mostra anche le vendite per sottocategoria.
3. Aggiungi un calcolo tabella al grafico a linee per mostrare le vendite per sottocategoria come Totale parziale e come Percentuale del totale.

Lo scenario utilizza l’origine dati Esempio - Supermercato fornita con Tableau Desktop.

## Creare un grafico a barre che mostra le vendite per sottocategoria, in ordine decrescente

1. Connettiti all’origine dati Esempio - Supermercato.
2. Dal riquadro Dati trascina Sottocategoria in Colonne e Vendite in Righe.
3. Fai clic su Sottocategoria su Colonne e scegli Ordina.
    
    Nella finestra di dialogo Ordinamento, procedi come segue:
    
    1. In Ordinamento, seleziona In ordine decrescente.
    2. In Ordina per, scegli Campo.
    3. Lasciare invariati tutti gli altri valori, comprese le vendite come campo selezionato e la somma come aggregazione selezionata.
    4. Fai clic su OK per uscire dalla finestra di dialogo Ordinamento.

I prodotti sono ora ordinati dalle vendite più elevate a quelle più limitate.

## Aggiungere un grafico a linee che mostra anche le vendite per sottocategoria

1. Dal riquadro Dati, trascina Vendite all’estrema destra della vista, finché non appare una linea punteggiata.
    
    ![Trascinamento di un campo di misura su un grafico a barre per creare un grafico di Pareto.](/tableau/current/it-it/public/desktop/it-it/Img/pareto3.png)
    
    Nota: in Tableau 2020.2 e versioni successive, il riquadro Dati non mostra più le dimensioni e le misure come etichette.I campi sono elencati in base alla tabella o alla cartella.
2. Trascina Vendite per creare una vista a doppio asse.È difficile capire che sono presenti due istanze delle barre Vendita a questo punto, perché sono configurate allo stesso modo.
3. Seleziona SUM(Sales) (2) sulla scheda Indicatori e modifica il tipo di indicatore su Riga.
    
    Questo è l’aspetto della vista a questo punto:
    
    ![Grafico di Pareto.](/tableau/current/it-it/public/desktop/it-it/Img/pareto4.png)

## Aggiungere un calcolo tabella al grafico a linee per mostrare le vendite per sottocategoria come totale parziale e come percentuale del totale

1. Fai clic sulla seconda copia di SUM(Sales) su Righe e seleziona Aggiungi calcolo tabella.
2. Aggiungi un calcolo tabella primario a SUM(Sales) per presentare le vendite come totale parziale.
    
    Seleziona Totale parziale come tipo di calcolo.
    
    Non chiudere la finestra di dialogo Calcolo tabella.
3. Aggiungi un calcolo tabella secondario per presentare i dati come percentuale del totale.
    
    Fai clic su Aggiungi calcolo secondario e scegli Percentuale del totale come Tipo di calcolo secondario.
    
    Questa è l’aspetto della finestra di dialogo Calcolo tabella a questo punto:
    
    ![Modulo per calcolare i valori della tabella, con opzioni per calcoli primari e secondari, tra cui tipo di calcolo, metodo e dimensioni specifiche.](/tableau/current/it-it/public/desktop/it-it/Img/pareto1.png)
4. Fai clic sulla X nell’angolo superiore destro della finestra di dialogo Calcoli tabella per chiuderla.
5. Fai clic su Colore nella scheda Indicatori per modificare il colore della riga.
    
    ![Grafico di Pareto.](/tableau/current/it-it/public/desktop/it-it/Img/pareto5.png)

Il risultato è ora un diagramma Pareto:

![Grafico di Pareto.](/tableau/current/it-it/public/desktop/it-it/Img/pareto6.png)