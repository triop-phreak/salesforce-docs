---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1be3b1e0fb0c67e1d967cef60aaae97e0d3b0f244a122efdd1169d801620d3c7
title: Gestire un flusso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2600f5d335509febb53e1d7b448846b6c9c03bdb350dc6e7991342cc1ff5b756
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Gestire un flusso

Dopo aver pubblicato un flusso su Tableau Server o Tableau Cloud, puoi gestire i flussi e apportare le modifiche necessarie. Questo argomento descrive le varie azioni che puoi eseguire per gestire i flussi.

**Nota**: il contenuto di questo argomento si applica sia a Tableau Server sia a Tableau Cloud; le eccezioni sono indicate in modo specifico.

## Gestione dei flussi

**Di seguito è riportato un elenco delle azioni che è possibile intraprendere per gestire i flussi:**

- **Creare flussi:** a partire dalla versione 2020.4, gli utenti Creator possono creare flussi direttamente sul Web. Nella pagina Home fai clic su Crea > Flusso oppure nella pagina Esplora fai clic su Nuovo > Flusso. Per maggiori informazioni, consulta [Tableau Prep sul Web](https://help.tableau.com/current/server-linux/it-it/prep_web_auth.htm).
- **Modificare flussi:** a partire dalla versione 2020.4, gli utenti Creator possono modificare flussi direttamente sul Web. Passa all’elenco dei flussi, seleziona Azioni e fai clic su Modifica flusso oppure apri un flusso e fai clic sul pulsante Modifica.
    
    Quando modifichi un flusso, le modifiche vengono spostate in uno stato bozza. Al termine, pubblica il flusso per eseguire il commit delle modifiche e creare una nuova versione del flusso. Per maggiori informazioni, consulta [Salvataggio automatico e utilizzo delle bozze](https://help.tableau.com/current/server-linux/it-it/prep_web_auth.htm#autosave).
    
    Puoi modificare la connessione dati utilizzando l’opzione di menu Modifica connessione nella visualizzazione Connessioni, menu Azioni (…) per l’origine dati. La nuova connessione viene salvata e utilizzata nell’esecuzione successiva del flusso in Tableau Prep Conductor. Tuttavia, quando apri il flusso per visualizzarlo, la connessione originale persiste e non verrà aggiornata finché non avrai modificato il flusso, aggiornato il connettore e ripubblicato il flusso.
    
    Se apri, modifichi e ripubblichi il flusso senza modificare la connessione originale, tutte le modifiche alla connessione apportate utilizzando il menu Modifica connessione verranno ignorate e sostituite con la connessione originale.
- **Caricare flussi** (versione 2026.2.4 e successive) Se sei un utente Creator, puoi caricare un file di flusso in Tableau Cloud dalle pagine Home o Esplora, proprio come si fa con le cartelle di lavoro di Tableau. L’incorporamento di credenziali non è attualmente supportato. Dopo aver caricato il flusso, puoi modificare la connessione o modificare il flusso e ripubblicarlo con le credenziali incorporate.
    
    Se carichi un flusso che invia l’output a un server diverso, dopo averlo caricato dovrai modificare l’output in modo che punti al progetto corretto sul nuovo server prima di eseguire il flusso.
- **Eseguire i flussi:** in qualità di utente Creator puoi eseguire manualmente un flusso oltre a creare le attività di flussi pianificate eseguite in un momento specifico. Anche gli utenti Explorer (autorizzato a pubblicare) possono eseguire flussi se l’amministratore del server ha concesso questa autorizzazione.
- **Nota**: Data Management non è necessario per eseguire manualmente i flussi, ma è richiesto per pianificare l’esecuzione dei flussi.
- Passa all’elenco dei flussi, seleziona uno o più flussi da eseguire, seleziona Azioni e fai clic su Esegui ora.
- **Tag:** i tag sono parole chiave che è possibile creare per consentire di trovare, filtrare e categorizzare il contenuto. Gli autori possono aggiungere tag ai flussi quando li pubblicano. È tuttavia possibile aggiungere tag a qualsiasi cartella di lavoro, vista o origine dati a cui si ha l’autorizzazione ad accedere ed eliminare eventuali tag aggiunti. È possibile aggiungere un tag a un elenco di flussi.
    
    Passa all’elenco dei flussi, seleziona uno o più elementi da contrassegnare, seleziona Azioni e fai clic su Tag. Per aggiungere un tag a un flusso specifico, è possibile farlo dall’elenco di flussi come descritto in precedenza. Apri il flusso dalla scheda Panoramica, seleziona Azioni e fai clic su Tag.
- **Modifica proprietario:** gli amministratori e i proprietari del flusso possono modificare i proprietari impostandoli su qualsiasi utente Creator sul proprio sito. Nelle versioni 2025.1 e precedenti potevano modificare il proprietario solo impostandolo su se stessi. Per maggiori informazioni, consulta [Gestire la proprietà dei contenuti](https://help.tableau.com/current/online/it-it/owner.htm?).
- **Autorizzazioni:** puoi impostare le autorizzazioni per gli utenti e specificare se possono eseguire azioni di modifica come il salvataggio, il download, lo spostamento in un altro progetto e l’eliminazione. Inoltre, puoi specificare gli utenti autorizzati a visualizzare ed eseguire il flusso.
- **Download:** puoi scaricare un flusso per visualizzarlo o modificarlo utilizzando Tableau Prep Builder. Per scaricare un flusso, è necessario disporre delle autorizzazioni per il download. Il proprietario del flusso, per impostazione predefinita, possiede tale autorizzazione, ma potrebbe essere necessario aggiungerla per altri utenti.
- **Cronologia delle revisioni:** quando si apporta una modifica al flusso e lo si pubblica nuovamente nello stesso progetto con lo stesso nome, viene creata una nuova versione del flusso. È possibile visualizzare la cronologia delle revisioni selezionando la cronologia delle revisioni dal menu Azioni. I proprietari dei flussi dispongono delle autorizzazioni per ripristinare una versione precedente di un flusso.
- **Sposta:** è possibile spostare i flussi tra i progetti. Per spostare un flusso, gli utenti devono disporre dell’autorizzazione per lo spostamento. Il proprietario del flusso, per impostazione predefinita, possiede tale autorizzazione, ma potrebbe essere necessario aggiungerla per altri utenti.
- **Rinomina:** è possibile rinominare un flusso. Per rinominare un flusso, gli utenti necessitano dell’autorizzazione di salvataggio. Il proprietario del flusso, per impostazione predefinita, possiede tale autorizzazione, ma potrebbe essere necessario aggiungerla per altri utenti.
- **Elimina:** è possibile eliminare un flusso. Per eliminare un flusso, gli utenti necessitano dell’autorizzazione per l’eliminazione. Il proprietario del flusso, per impostazione predefinita, possiede tale autorizzazione, ma potrebbe essere necessario aggiungerla per altri utenti. A partire dalla versione 2025.3, ora puoi recuperare i flussi eliminati dal Cestino. Per maggiori informazioni, consulta [Ripristinare i flussi eliminati](https://help.tableau.com/current/prep/it-it/prep_save_share.htm#recover-deleted-flows).

### Chi può farlo

Amministratore di Tableau Server

**È possibile eseguire le seguenti attività su tutti i siti:**

- Creare flussi
- Modificare flussi pubblicati
- Caricare flussi
- Visualizzare un elenco di tutte le bozze di flussi
- Eseguire i flussi
- Eliminare i flussi
- Attivare e configurare il Cestino
- Ripristinare i flussi eliminati
- Scaricare i flussi
- Cambiare il proprietario
- Modificare le autorizzazioni
- Cambiare il progetto
- Aggiungere/Rimuovere i tag
- Modificare la descrizione
- Cambiare il nome
- Aggiornare l’attività di flusso
- Eliminare l’attività di flusso
- Creare un’attività di flusso\*
- Gestione della versione\*

\*Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Amministratore del sito Tableau

**Può eseguire le seguenti attività sui flussi pubblicati nei siti nei quali è amministratore:**

- Creare flussi
- Modificare flussi pubblicati
- Caricare flussi
- Visualizzare un elenco di tutte le bozze di flussi
- Eseguire i flussi
- Eliminare i flussi
- Attivare e configurare il Cestino
- Ripristinare i flussi eliminati
- Scaricare i flussi
- Cambiare il proprietario
- Modificare le autorizzazioni
- Cambiare il progetto
- Aggiungere/Rimuovere i tag
- Modificare la descrizione
- Cambiare il nome
- Aggiornare l’attività di flusso
- Eliminare l’attività di flusso
- Creare un’attività di flusso\*
- Gestione della versione\*

Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Responsabile progetto

**Può eseguire le seguenti attività sui flussi pubblicati nei progetti in cui dispone delle autorizzazioni di project leader:**

- Creare flussi
- Modificare flussi pubblicati
- Caricare flussi
- Eseguire i flussi
- Eliminare
- Scaricare
- Modificare le autorizzazioni
- Cambiare il progetto
- Aggiungere/Rimuovere i tag
- Modificare la descrizione
- Cambiare il nome
- Aggiornare l’attività di flusso
- Eliminare l’attività di flusso
- Creare un’attività di flusso\*
- Gestione della versione\*

\*Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Proprietario del progetto

**Può eseguire le seguenti attività sui flussi pubblicati nei progetti di sua proprietà:**

- Creare flussi
- Modificare flussi pubblicati
- Caricare flussi
- Eseguire i flussi
- Eliminare
- Scaricare
- Modificare le autorizzazioni
- Cambiare il progetto
- Aggiungere/Rimuovere i tag
- Modificare la descrizione
- Cambiare il nome
- Aggiornare l’attività di flusso
- Eliminare l’attività di flusso
- Creare un’attività di flusso\*
- Gestione della versione\*

\*Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Proprietario del flusso

**Può eseguire le seguenti attività sui flussi di lavoro di sua proprietà:**

- Creare flussi
- Modificare bozze (nei flussi di sua proprietà) e flussi pubblicati
- Caricare flussi
- Eseguire i flussi
- Eliminare i flussi
- Ripristinare i flussi eliminati (con il Cestino attivato dall’amministratore)
- Scaricare i flussi
- Cambiare il proprietario
- Modificare le autorizzazioni
- Cambiare il progetto
- Aggiungere/Rimuovere i tag
- Modificare la descrizione
- Cambiare il nome
- Aggiornare l’attività di flusso
- Eliminare l’attività di flusso
- Creare un’attività di flusso\*
- Gestione della versione\*

\*Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Utente con licenza Creator

**Può eseguire le seguenti attività:**

- Creare flussi
- Modificare bozze (nei flussi di sua proprietà) e flussi pubblicati
- Caricare flussi
- Eseguire i flussi (con autorizzazioni di esecuzione dei flussi)
- Eliminare (con autorizzazioni di eliminazione)
- Ripristinare i flussi eliminati (con il Cestino attivato dall’amministratore)
- Scaricare (con autorizzazioni di download, Salva come e lettura)
- Modificare le autorizzazioni (con autorizzazioni di Modifica)
- Modificare il progetto (con autorizzazioni di spostamento e scrittura nel progetto di destinazione)
- Aggiungere/Rimuovere i tag (con autorizzazioni di lettura)
- Modificare la descrizione (con autorizzazioni di salvataggio)
- Cambiare il nome (con autorizzazioni di salvataggio)
- Aggiornare l’attività di flusso (con autorizzazioni di esecuzione)
- Eliminare l’attività di flusso (con autorizzazioni di esecuzione)
- Creare un’attività di flusso\* (con autorizzazioni di esecuzione)
- Gestione della versione\* (con autorizzazioni di visualizzazione, lettura, salvataggio e download)

\*Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Utente con licenza Explorer

**Può eseguire le seguenti attività:**

**Nota**: a partire dalla versione 2020.4, gli utenti con licenza Explorer non possono più eseguire flussi in Tableau Server, neanche se l’amministratore del server assegna le autorizzazioni Esegui flusso: consentito.

- Gli utenti con licenza Explorer (autorizzato a pubblicare) con autorizzazioni Esegui flusso: consentito possono eseguire flussi in Tableau Server e Tableau Cloud.
- Eliminare (con autorizzazioni di eliminazione)
- Ripristinare i flussi eliminati (con le autorizzazioni Explorer (autorizzato a pubblicare) e il Cestino attivato dall’amministratore)
- Scaricare (con autorizzazioni di download, Salva come e lettura)
- Modificare le autorizzazioni (con autorizzazioni di Modifica)
- Modificare il progetto (con autorizzazioni di spostamento e scrittura nel progetto di destinazione)
- Aggiungere/Rimuovere i tag (con autorizzazioni di lettura)
- Modificare la descrizione (con autorizzazioni di salvataggio)
- Cambiare il nome (con autorizzazioni di salvataggio)
- Aggiornare l’attività di flusso (con autorizzazioni di esecuzione)
- Eliminare l’attività di flusso (con autorizzazioni di esecuzione)
- Creare un’attività di flusso\* (con autorizzazioni di esecuzione)
- Gestione della versione\* (con autorizzazioni di visualizzazione, lettura, salvataggio e download)

\*Alcune condizioni aggiuntive sono applicabili a queste azioni:

- Per creare un’attività di flusso:
    
    - Deve essere disponibile una pianificazione di flusso. In Tableau Server solo gli amministratori del server possono creare una pianificazione. In Tableau Cloud gli utenti autorizzati a pianificare le attività di flusso possono creare una pianificazione personalizzata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).
    - Il flusso deve avere almeno un passaggio di output.
    - La versione del flusso deve essere compatibile con la versione di Tableau Server.
- Gestione della versione:
    
    - La cronologia delle revisioni deve essere abilitata sul sito.
    - L’utente è autorizzato a pubblicare nel progetto.

Utente con licenza Viewer

I visualizzatori non possono gestire flussi, ma possono visualizzare il flusso e le diverse versioni del flusso.

Per maggiori informazioni sulle funzionalità complete che è possibile impostare sui flussi, consulta [Funzionalità di autorizzazione](https://help.tableau.com/current/server/it-it/permissions.htm).