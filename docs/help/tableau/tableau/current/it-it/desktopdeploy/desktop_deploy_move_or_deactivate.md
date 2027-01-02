---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48dbfb05fb3d3698afd2a06c38257d1f754910e76f1fc4427d8cc5cb4845c500
title: Spostare o disattivare i codici prodotto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_move_or_deactivate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_move_or_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c09d66af905a1f936b690919e71cdb1724d9b1bec0bacd947402f051eb7d78f3
description: Deactivate or move Tableau Desktop and Prep Builder product keys between computers.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Spostare o disattivare i codici prodotto

Se non hai più bisogno di Tableau Desktop o Tableau Prep Builder su un computer o se desideri spostarli in un altro computer, disattiva il codice prodotto prima di disinstallare Tableau, in caso contrario potresti non avere più la licenza disponibile per l’attivazione su un altro computer. Se utilizzi Tableau Desktop o Tableau Prep Builder in un ambiente con gestione delle licenze basata sull’accesso, non è necessario disattivare alcun codice prodotto se desideri spostare l’installazione su un altro computer.

Puoi attivare Tableau Desktop su un massimo di due computer diversi, se utilizzati dalla stessa persona, mentre Tableau Prep Builder può essere attivato su un computer per utente.

**Nota**: se il computer o l’ambiente virtuale non è più disponibile per la disattivazione di Tableau Desktop o Tableau Prep Builder (ad esempio, se il computer è stato smarrito o rubato), puoi eseguire l’attivazione accedendo a Tableau Cloud o Tableau Server tramite la gestione delle licenze basata sull’accesso o utilizzare il codice prodotto in un nuovo computer. Se ricevi un errore e non riesci ad attivare Tableau Desktop o Tableau Prep Builder tramite il codice prodotto, contatta l’[Assistenza Tableau](https://www.tableau.com/it-it/support/case#create_case). Se la gestione delle licenze basata sull’accesso non viene utilizzata nel tuo ambiente, potresti avere uno o più codici prodotto distinti che puoi utilizzare per attivare Tableau Desktop e Tableau Prep Builder.

A seconda del tipo di codice prodotto disponibile, potresti disporre di un codice distinto per Tableau Desktop e Tableau Prep Builder oppure utilizzare un solo codice per attivare o disattivare entrambi i prodotti.

Ad esempio, un codice prodotto che inizia con **TD** può essere utilizzato solo per attivare o disattivare Tableau Desktop. Un codice prodotto che inizia con **TC** può essere utilizzato per attivare o disattivare sia Tableau Desktop che Tableau Prep Builder.

Se utilizzi codici distinti per Tableau Desktop e Tableau Prep Builder, dovrai disattivare entrambi i codici prodotto. Se utilizzi una sola chiave **TC** dovrai disattivare solo una chiave per entrambi i prodotti Tableau Desktop e Tableau Prep Builder.

Per ulteriori informazioni sui diversi tipi di licenza, consulta [Licenze basate sugli utenti](https://help.tableau.com/current/server/it-it/license_server_overview.htm#user-based) nella guida online di Tableau Server.

**Nota**: per informazioni su come disattivare un codice prodotto per Tableau Desktop o Tableau Prep Builder dalla riga di comando, consulta “Disattivare il codice prodotto” in [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm).

Ci sono due modi per disattivare una licenza a seconda che il computer disponga o meno di un accesso a Internet. Segui la procedura in base al tuo scenario.

## Disattivare un codice prodotto su un computer con accesso a Internet

1. Avvia l’applicazione sul computer in cui è stata originariamente installata.
2. Seleziona Guida > Gestisci codici prodotto.
3. Nella finestra di dialogo Gestisci codici prodotto seleziona il codice prodotto, quindi fai clic su Disattiva.
4. Chiudi e disinstalla l’applicazione.
    
    Se vuoi solo disinstallare l’applicazione, il gioco è fatto. Se stati spostando l’applicazione su un altro computer, prosegui.
5. Nel nuovo computer, accedi alla pagina di [download dei prodotti e note sulla versione](http://www.tableau.com/it-it/support/esdalt) e scarica la versione pertinente di Tableau Desktop o Tableau Prep Builder per il computer in uso (Windows a 64 bit o Mac).
6. Installa l’applicazione e attivala utilizzando il codice prodotto precedentemente disattivato.

## Disattivare un codice prodotto offline (solo per Tableau Desktop)

Prima di seguire questa procedura, verifica che il computer non sia collegato a Internet. La procedura non funzionerà come descritto se il computer è connesso.

1. Avvia Tableau Desktop.
2. Seleziona Guida > Gestisci codici prodotto.
3. Nella finestra di dialogo Gestisci codici prodotto seleziona il codice prodotto da disattivare, quindi fai clic su Disattiva.
    
    Viene visualizzato un messaggio di errore che richiede di salvare il file `return.tlq` per l’elaborazione.
4. Fai clic su Salva.
5. Da un computer con accesso a Internet, vai alla pagina di [Attivazione](http://www.tableau.com/it-it/support/activation) sul sito web di Tableau, fai clic su **Scegli file**, seleziona `return.tlq`, e quindi fai clic su **Carica file di attivazione**.
    
    Tableau ti invia un file `return.tlr`.
6. Copia il file `return.tlr` sul computer dove stai disinstallando Tableau Desktop.
7. Fai doppio clic sul file `return.tlr` .
    
    Non verrà visualizzato nulla, ma il codice prodotto sarà disattivato.
8. Per verificare che il codice prodotto sia disattivato, avvia Tableau Desktop. Se viene richiesto un codice prodotto, il codice prodotto è stato disattivato correttamente.

## Trasferire un codice prodotto a un altro utente

Prima di poter assegnare il codice prodotto a un altro utente, devi disattivare il codice prodotto e rimuovere Tableau Desktop dal computer.

1. Avvia Tableau Desktop.
2. Seleziona Guida > Gestisci codici prodotto.
3. Nella finestra di dialogo **Gestisci codici prodotto**, seleziona il codice prodotto da trasferire e quindi fai clic su **Disattiva**.
4. Chiudi e disinstalla Tableau Desktop.
5. Dopo aver disattivato il codice prodotto, vai al sito Web di Tableau (https://www.tableau.com), quindi scegli **Portale clienti** dal menu **Supporto** ed effettua l’accesso utilizzando le tue credenziali.
6. Nel **Portale clienti di Tableau** fai clic su **I miei codici**, quindi fai clic sul codice prodotto che desideri riassegnare.
7. Nella parte superiore della schermata Dettagli licenza fai clic su **Annulla assegnazione codice**.
8. Fai clic su **Assegna chiave**. Nella finestra di dialogo **Assegna licenza** inserisci il nome, il cognome e l’indirizzo e-mail del nuovo utente, quindi fai clic su **Assegna chiave**.
    
    Tableau invia un’e-mail al nuovo utente con le istruzioni per l’accesso.