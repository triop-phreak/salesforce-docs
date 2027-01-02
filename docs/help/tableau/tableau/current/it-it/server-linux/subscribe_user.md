---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c5e32bb074a36e0ee025aa0754d9d6bb278cf16f70d375da72c8dda42adee4e
title: Creare una sottoscrizione a una vista o cartella di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/subscribe_user.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de48be47acbb885889e295cc1502fb4770737255a7ad3cf8620c8ce5f331db4c
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare una sottoscrizione a una vista o cartella di lavoro

Gli abbonamenti ti inviano uno snapshot di una vista in formato immagine o PDF a intervalli regolari via e-mail, senza che tu debba accedere a Tableau Server.

**Nota**: gli amministratori decidono se attivare o meno gli abbonamenti per un sito.

Se Tableau Catalog è attivato per un sito, gli amministratori possono anche determinare se le e-mail di sottoscrizione includono avvisi sulla qualità dei dati a monte pertinenti. Tableau Catalog fa parte dell’offerta di Data Management. Per maggiori informazioni, consulta [Informazioni su Tableau Catalog](https://help.tableau.com/current/server-linux/it-it/dm_catalog_overview.htm).

## Configurare una sottoscrizione per se stessi o per altri

Quando apri una vista in Tableau Server , se visualizzi un’icona di abbonamento (![Icona di sottoscrizione.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_icon.png)) nella barra degli strumenti, puoi abbonarti a tale vista o all’intera cartella di lavoro. Se sei il proprietario di una cartella di lavoro, un responsabile progetto con ruolo del sito appropriato o un amministratore, puoi effettuare la sottoscrizione per altri utenti che dispongono dell’autorizzazione per visualizzare il contenuto.

1. Dalla sezione Esplora del tuo sito, seleziona Tutte le cartelle di lavoro o Tutte le viste oppure apri il progetto contenente la vista che desideri sottoscrivere.
    
    ![Menu del tipo di contenuto](/tableau/current/it-it/server-linux/it-it/Img/subscribe_content_1a.png)
2. Apri una vista direttamente o dopo l’apertura della cartella di lavoro che la contiene. Tutti i filtri applicati alla vista non saranno riportati nella sottoscrizione. Per sottoscrivere gli utenti a una vista filtrata, salva una vista personalizzata con tali filtri, quindi sottoscrivi gli utenti a tale vista. Per maggiori informazioni sulla creazione di viste personalizzate, consulta [Usare le viste personalizzate](https://help.tableau.com/current/server-linux/it-it/customview.htm).
3. Nella barra degli strumenti della vista seleziona Controlla > Sottoscrizioni.
    
    ![Percorso di sottoscrizione sulla barra degli strumenti di Tableau Cloud.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_toolbar.png)
4. Aggiungi gli utenti o i gruppi Tableau per i quali vuoi effettuare la sottoscrizione. Per ricevere un abbonamento, gli utenti devono disporre delle autorizzazioni Visualizza e Scarica immagine/PDF e i loro account devono disporre inoltre di indirizzi e-mail.
    
    Se possiedi la cartella di lavoro, seleziona Sottoscrivimi.
    
    Note: 
    
    - quando effettui la sottoscrizione di un gruppo, ogni utente viene aggiunto singolarmente al momento della creazione della sottoscrizione. Se in un secondo momento vengono aggiunti altri utenti al gruppo, dovrai sottoscrivere nuovamente il gruppo per attivare la sottoscrizione per i nuovi utenti. Analogamente, le sottoscrizioni per utenti rimossi dal gruppo in un secondo momento rimarranno attive fino alla rimozione delle autorizzazioni alla vista sottoscritta.
    - Non è possibile effettuare la sottoscrizione di un insieme di gruppi.
5. Scegli se includere la vista corrente o l’intera cartella di lavoro nelle e-mail di sottoscrizione. Se la vista contiene dati solo se sono presenti informazioni di priorità elevata, seleziona Non inviare se la vista è vuota.
6. Scegli il formato dello snapshot: immagine PNG, allegato PDF o entrambi. Tieni presente che le metriche di Pulse sono incluse negli snapshot PNG ma non nei PDF.
    
    - Per il formato PDF, scegli il formato della carta e l’orientamento desiderati.
        
        ![Menu in Formato - PDF con elenchi a discesa per il formato e l’orientamento della carta.](/tableau/current/it-it/server-linux/it-it/Img/subscription_paper.png)
7. Per rendere più chiare le e-mail di sottoscrizione, personalizza l’oggetto e aggiungi un messaggio.
    
    **Nota:** per aggiornare il messaggio di sottoscrizione, è necessario annullare la sottoscrizione esistente e creare una nuova sottoscrizione con un messaggio diverso. Per maggiori informazioni, consulta [Aggiornare o annullare una sottoscrizione](#Unsubscribe).
8. Quando la cartella di lavoro utilizza una sola estrazione dati in una connessione pubblicata, puoi selezionare una frequenza:
    
    - All’aggiornamento dei dati: l’invio viene effettuato solo quando i dati nella vista o nella cartella di lavoro vengono aggiornati tramite pianificazioni di aggiornamento in esecuzione.
    - In base a una pianificazione selezionata: seleziona una pianificazione per la sottoscrizione.
9. Se la frequenza non è impostata su All’aggiornamento dei dati, seleziona una pianificazione:
    
    - Scegli tra le pianificazioni dell’abbonamento definite dall’amministratore.
    - Per i siti le [pianificazioni personalizzate abilitate](https://help.tableau.com/current/server-linux/it-it/schedule_enable_custom.htm), fai clic sulla freccia dell’elenco a discesa a sinistra delle impostazioni correnti.
        
        ![La pianificazione è di cinque giorni a settimana alle 8:00.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_options_online_sched.png)
        
        Quindi, specifica una pianificazione personalizzata che invii le e-mail di sottoscrizione quando lo desideri. Il tempo di consegna esatto può variare se il carico del server è elevato.
        
        ![Una pianificazione configurata in modo che si ripeta ogni ora, dal lunedì al venerdì, dalle 9:00 alle 17:00.](/tableau/current/it-it/server-linux/it-it/Img/self_subscribe_topic.png)
        
        Per modificare il fuso orario, fai clic sul collegamento Fuso orario per passare alla pagina delle impostazioni dell’account.
10. Fai clic su Sottoscrivi.

Quando ricevi un’e-mail di abbonamento, puoi selezionare l’immagine (o il collegamento nel corpo del messaggio per gli abbonamenti in PDF) per passare alla vista o alla cartella di lavoro in Tableau Server.

## Aggiornare o annullare una sottoscrizione

Puoi annullare una sottoscrizione esistente o modificarne il formato, la pianificazione, l’oggetto o la modalità vista vuota.

1. Accedi alle impostazioni dell’account di Tableau Server eseguendo una delle operazioni seguenti:
    
    - Fai clic su Gestisci sottoscrizioni nella parte inferiore di un’e-mail di sottoscrizione.
        
        ![Link per gestire la tua sottoscrizione.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_remove.png)
    - Accedi a Tableau Server. Nella parte superiore della pagina, seleziona la tua icona utente, quindi I miei contenuti.
        
        ![Menu di sottoscrizione con opzioni per I miei contenuti.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_remove2.png)
2. Fai clic su Sottoscrizioni.
3. Seleziona la casella di controllo accanto alla vista per la quale annullare la sottoscrizione, fai clic su Azioni e poi su Annulla sottoscrizione o seleziona l’opzione di sottoscrizione da modificare.

## Riprendere o eliminare sottoscrizioni sospese

Talvolta le sottoscrizioni hanno esito negativo a causa di un problema della cartella di lavoro o durante il caricamento della vista. Se una sottoscrizione fallisce più di cinque volte, riceverai un’e-mail di notifica la quale ti avverte che la tua sottoscrizione è stata sospesa. Ci sono alcuni metodi per riprendere una sottoscrizione sospesa se sei il proprietario o l’amministratore di una sottoscrizione:

- Dall’area I miei contenuti delle pagine Web di Tableau, viene visualizzata un’icona nella colonna Ultimo aggiornamento per indicare che la sottoscrizione è sospesa. Seleziona ... > Riprendi sottoscrizione per riprenderla.
- Nella scheda Sottoscrizioni della cartella di lavoro interessata, appare un’icona nella colonna dell’ultimo aggiornamento per indicare che la sottoscrizione è sospesa. Seleziona ... > Riprendi sottoscrizione per riprenderla.

Riceverai una notifica via e-mail quando la sottoscrizione sarà di nuovo attiva.

## Vedi anche

[Modificare le impostazioni di abbonamento](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm#change-subscription-settings) nella guida di Tableau Desktop e Web authoring.

[Amministrazione a livello di progetto](https://help.tableau.com/current/online/it-it/projects.htm#project-admin "Il collegamento apre l’articolo in una nuova scheda del browser") nella Guida di Tableau Cloud per scoprire quali ruoli del sito consentono le funzionalità complete da Responsabile progetto.