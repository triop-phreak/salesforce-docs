---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a20d356d9016d334dfdae26f58505df5b779b85a0e5858ee8ff3b15ea2329d6
title: Creare una piramide della popolazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/population_pyramid.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/population_pyramid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9a99ea2d386ac1baa50eb0b969079efd1e317ce416d4b6771fdb1263ef86e57
description: Create a population pyramid to show distribution of age groups in a population.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Creare una piramide della popolazione

Una piramide di popolazione, nota anche come diagramma di struttura di età, mostra la distribuzione dei vari gruppi di età in una popolazione.

Una distribuzione comune spesso utilizzata con questo tipo di visualizzazione è la popolazione femminile e maschile suddivisa per età. Per creare una piramide di popolazione utilizzando Tableau, separa innanzitutto la popolazione (misurazione) in due gruppi, femmine e maschi, quindi crea "contenitori" per le coorti di età che desideri rappresentare nella piramide di popolazione.

Supponiamo, ad esempio, di lavorare con una tabella di United States Census Bureau che contiene dati relativi a popolazione, sesso ed età.

Per creare un contenitore e dividere una misurazione in due gruppi.

1. Scarica e apri la seguente cartella di lavoro da Tableau Public.
    1. Passa a [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1).
    2. Fai clic su Scarica cartella di lavoro nell’angolo in alto a destra e quindi apri la cartella di lavoro.
2. Seleziona Foglio di lavoro > Cancella > Foglio.
3. Nel riquadro Dati, fai clic con il pulsante destro del mouse sul campo **Età** e seleziona Crea > Contenitori.
4. Nella finestra di dialogo Crea contenitori, inserisci una dimensione del contenitore basata sui gruppi di età a cui sei interessato, quindi fai clic su OK.
    
    In questo esempio, la dimensione del contenitore è 10. Ciò significa che le coorti di età sono definite da incrementi di 10 anni.
    
    ![Finestra di dialogo Modifica contenitori per aggiungere un nuovo nome al campo e specificare la dimensione dei contenitori.](/tableau/current/it-it/public/desktop/it-it/Img/pop_pyra_bin.png)
5. Trascina il contenitore appena creato sullo spazio Righe.
    
    ![Tabella con fasce d'età da 0 a 80.](/tableau/current/it-it/public/desktop/it-it/Img/pop_pyra_initial.png)
6. Seleziona Analisi > Crea un campo calcolato, quindi esegui le operazioni seguenti:
    
    - Inserire un nome per il calcolo. Per questo esempio, immetti il valore **Popolazione maschile**.
    - Immetti una formula simile alla seguente per isolare il componente maschile dalla popolazione:
        
        `IF [Gender] = 1 THEN [ESTBASE2010] END`
        
        In questo caso, i dati del Census hanno definito il valore del Genere per i maschi come "1". Il campo "ESTBASE2010" contiene valori di popolazione stimati.
7. Analogamente al passaggio 5, seleziona Analisi > Crea un campo calcolato, quindi esegui le operazioni seguenti:
    
    - Inserire un nome per il calcolo. Per questo esempio, immetti il valore **Popolazione femminile**.
    - Immetti una formula simile alla seguente per isolare il componente femminile dalla popolazione:
        
        `IF [Gender] = 2 THEN [ESTBASE2010] END`
        
        In questo caso, i dati del Census hanno definito il valore del Genere per le femmine come "2". Il campo "ESTBASE2010" contiene valori di popolazione stimati.
8. Trascina i campi calcolati creati nello spazio Colonne e il campo **Genere** nello Spazio colori.
    
    **Nota:** per modificare le assegnazioni colore, fai clic sullo Spazio colori e quindi su Modifica colori.
9. Fai clic con il pulsante destro del mouse sull’asse per Popolazione maschile, seleziona Modifica asse e quindi fai clic sulla casella di controllo Invertito per invertire l’ordine, quindi seleziona OK.
    
    ![Una finestra di dialogo per la modifica di un asse, completa di opzioni per intervallo, scala e titoli.](/tableau/current/it-it/public/desktop/it-it/Img/pop_pyra_axis.png)

Dopo aver modificato l’ordinamento del contenitore, la piramide di popolazione appare come segue:

![Grafico a barre che illustra il confronto tra la popolazione maschile e quella femminile per fascia d'età.](/tableau/current/it-it/public/desktop/it-it/Img/pop_pyra_final.png)