---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 516e35af7276838277f6b6f6fb97a2782fd777e32ad1ad63e9ff54a209dd9c24
title: Utilizzo di valori di campo e filtro in nomi azione
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b0345601894a87ffe6fb8e7160ba988788b6721d69a120aed5d554fa8c7324c
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Utilizzo di valori di campo e filtro in nomi azione

Oltre a utilizzare i valori di campo, parametro e filtro negli URL, puoi utilizzare queste informazioni come variabili nei nomi delle azioni. Il nome dell’azione viene visualizzato nel menu contestuale quando si apre un’azione utilizzando il menu. L’utilizzo di variabili di campo e filtro nel nome è utile per rendere l’azione specifica per l’indicatore selezionato. In una vista che mostra le informazioni del settore immobiliare, puoi assegnare a un’azione URL il nome “Mostra immagine satellitare di <Indirizzo>”. Quando fai clic con il pulsante destro del mouse (Ctrl-clic su Mac) su un indicatore specifico, il tag <Indirizzo> viene sostituito dal valore di posizione associato all’indicatore.

1. Nella finestra di dialogo Aggiungi azione, inizia a digitare il nome dell’azione.
2. Posiziona il cursore nel punto in cui desideri inserire il valore di campo o filtro.
3. Fai clic sulla freccia a destra della casella di testo e seleziona il campo o filtro che vuoi aggiungere come variabile. Il nome del campo o filtro viene aggiunto tra parentesi angolari.
    
    ![Un menu mostra varie opzioni per un’azione URL, con “Modalità spedizione” evidenziata.](/tableau/next/it-it/public/desktop/it-it/Img/parameter4.png)
    
    Ecco un esempio completo per un’azione eseguita da un menu delle informazioni:
    
    ![Un suggerimento con un collegamento ipertestuale evidenziato](/tableau/next/it-it/public/desktop/it-it/Img/action_name.png)