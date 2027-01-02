---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df665c1348e8e54bd42361518648332ca01b5472ae910ecb588446461b428576
title: Utilizzo di valori di campo e filtro in nomi azione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43f48f62bfe1476a5fa7b436a611578f06750fd5759db853d8c7f5491c7b8c1b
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
    
    ![Un menu mostra varie opzioni per un’azione URL, con “Modalità spedizione” evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/parameter4.png)
    
    Ecco un esempio completo per un’azione eseguita da un menu delle informazioni:
    
    ![Un suggerimento con un collegamento ipertestuale evidenziato](/tableau/current/it-it/public/desktop/it-it/Img/action_name.png)