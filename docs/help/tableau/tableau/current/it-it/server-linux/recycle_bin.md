---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4881ca40da8b7320bd864444283ac3711256c7f45bc2140c997013a7766d98c4
title: Cestino
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/recycle_bin.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/recycle_bin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93b1b7d9146b828dd256fb975f2867ca807df671855e743af24ecae0850f343b
description: Restore previously deleted content from the Recycle Bin on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Cestino

Il Cestino consente ad amministratori del siti, amministratori del server e autori con ruolo sul sito Explorer (autorizzato a pubblicare) o Creator di ripristinare progetti, cartelle di lavoro, origini dati e flussi eliminati in precedenza.

Puoi accedere al Cestino dalla home page del tuo sito Tableau. Espandi il riquadro laterale, quindi seleziona Cestino. Se il Cestino non è visibile, la funzionalità deve essere attivata dall’amministratore.

## Quali contenuti vengono archiviati nel Cestino?

Quando il Cestino è attivato, i seguenti tipi di contenuto verranno temporaneamente spostati nel Cestino dopo l’eliminazione:

- Cartelle di lavoro (inclusa cronologia delle revisioni, viste, credenziali incorporate, origini dati incorporate ed estrazioni)
- Origini dati (inclusi estrazioni e credenziali incorporate)
- Progetti (incluse cartelle di lavoro e origini dati contenute)
- Flussi di Tableau Prep (nota: le bozze dei flussi di Tableau Prep vengono comunque eliminate definitivamente e non andranno nel Cestino)

Tuttavia, quando elimini e ripristini cartelle di lavoro, origini dati e progetti, alcuni elementi del contenuto originale andranno persi, tra cui:

- Viste personalizzate
- Sottoscrizioni
- Avvisi basati sui dati
- Autorizzazioni
- Statistiche aggregate sull’elemento eliminato (contatori di utilizzo e viste)
- Tag
- Informazioni sui preferiti (se l’elemento è stato aggiunto ai preferiti)
- Commenti
- Pianificazioni dei flussi
- Pianificazioni degli aggiornamenti di estrazione

> [!TIP]
> 
> **Suggerimento**: se non vedi qualcosa che ti aspetti di trovare nel Cestino, verifica che sia selezionata l’opzione corretta per Tipo di contenuto.

### Contenuto: note e procedure consigliate

- Quando vengono eliminati, i tipi di contenuto supportati mantengono i loro nomi originali. L’azione di ripristino non riuscirà se il progetto ripristinato contiene già un elemento con lo stesso nome. Per risolvere questo problema, esegui il ripristino in un progetto diverso, rinomina il contenuto appena ripristinato, quindi spostalo nella posizione desiderata.
- Le cartelle di lavoro e le origini dati archiviate nel Cestino occupano comunque spazio su un sito. Se una cartella di lavoro o un’origine dati utilizza un’estrazione, la dimensione di tale estrazione viene comunque conteggiata ai fini della quota del sito.
- Quando vengono eliminati, i tipi di contenuto supportati non cambiano proprietario. Gli utenti a cui appartenevano originariamente i contenuti sono ancora considerati proprietari.
- In seguito al ripristino, gli elementi ripristinati assumeranno le autorizzazioni predefinite impostate per il contenitore in cui esegui il ripristino. Durante il ripristino di contenuti critici, l’utente operativo deve verificare che le autorizzazioni siano impostate come necessario. L’operazione di ripristino non implica il ripristino delle autorizzazioni originali del contenuto.
- Gli utenti possono visualizzare i contenuti che hanno eliminato nel Cestino anche se non sono amministratori o proprietari del contenuto.

### Progetti: note e procedure consigliate

I progetti possono contenere numerosi contenuti o progetti nidificati. Tieni presente quanto segue in merito ai progetti quando il Cestino è attivato.

**Nota**: il Cestino rispetta la gerarchia per i progetti nidificati durante l'azione di eliminazione originale e durante il ripristino del contenuto. Ad esempio, puoi eliminare un intero ramo di un progetto dal progetto radice per inviare il progetto radice e tutti i progetti nidificati al Cestino, e puoi ripristinare un intero ramo di un progetto dal Cestino se ripristini il progetto radice e tutti i progetti nidificati sono ancora nel Cestino. Tuttavia, la gerarchia non viene rispettata quando elimini contenuto dal Cestino. Per eliminare tutti i progetti di un ramo di progetto originale dal Cestino, dovrai eliminare ogni progetto singolarmente.

**Progetto di esempio**: il progetto A include due cartelle di lavoro (A e B), un’origine dati e un flusso.

- Quando un progetto viene inizialmente eliminato e inviato al Cestino, tutto il contenuto di tale progetto compatibile con il Cestino viene archiviato singolarmente. Per il progetto A nel Cestino verranno visualizzati un progetto, una cartella di lavoro A, una cartella di lavoro B e un’origine dati. Altri tipi di contenuto, come i flussi, vengono eliminati immediatamente e non possono essere ripristinati.
- Tutti i contenuti compatibili di un progetto possono essere ripristinati o eliminati singolarmente. Ad esempio, è possibile eliminare definitivamente la cartella di lavoro A dal progetto A, lasciando nel Cestino solo il progetto, la cartella di lavoro B e l’origine dati.
- Se ripristini un progetto, verranno ripristinati anche tutti i contenuti compatibili ancora archiviati nel Cestino in quel momento. Per il progetto A, se hai già eliminato la cartella di lavoro A e quindi ripristini il progetto A, il progetto verrà ripristinato solo con la cartella di lavoro B e un’origine dati.
- Se elimini un progetto dal Cestino, verrà eliminato solo il progetto. Ad esempio, se elimini il progetto A dal Cestino, la cartella di lavoro B e l’origine dati rimarranno nel Cestino finché non verranno eliminati singolarmente, ripristinati o finché non scadrà il periodo di archiviazione.

**Progetto di esempio**: il progetto A include la cartella di lavoro A, la cartella di lavoro B, un'origine dati e un progetto nidificato B che include la cartella di lavoro C.

- Se un progetto eliminato contiene progetti nidificati, tutti i progetti nidificati ancora archiviati nel Cestino in quel momento verranno ripristinati se si ripristina il progetto di primo livello. Ad esempio, se ripristini il progetto A radice, nel percorso di ripristino selezionato verranno ripristinati il progetto A di primo livello, la cartella di lavoro B, un’origine dati, il progetto B e la cartella di lavoro C.
- I progetti nidificati nel Cestino possono essere ripristinati indipendentemente dal progetto di primo livello. Se un progetto nidificato viene ripristinato in modo indipendente e in seguito viene ripristinato il progetto di primo livello, il progetto di primo livello viene ripristinato senza alcun contenuto incluso nel progetto nidificato. Ad esempio, se ripristini in modo indipendente il progetto B e in un secondo momento il progetto A, il progetto A verrà ripristinato con il progetto di primo livello, la cartella di lavoro B e l’origine dati. Il progetto B ripristinato non sarà più nidificato nel progetto A.

**Progetto di esempio**: il progetto 1 (P1) è un ramo del progetto che include 4 progetti nidificati (P2-P3-P4-P5).

**Scenario**: inizialmente elimini P1 e invii l’intero ramo (P1 radice e i rami nidificati P2-P3-P4-P5) al Cestino.

- Dal Cestino puoi eliminare qualsiasi singolo progetto dalla gerarchia originale (P1-P2-P3-P4-P5).
- L’eliminazione di progetti nidificati dal Cestino interromperà la gerarchia originale dei progetti.
    
    - Se elimini P3, i progetti P1, P2, P4 e P5 rimangono nel Cestino, ma P4 non sarà più collegato a P2. Il ramo originale del singolo progetto è ora diviso in due rami: P1-P2 e P4-P5.
    - Se ripristini P1 dopo aver eliminato P3, l’azione di ripristino ripristinerà anche P2, ma lascerà P4 e P5 nel Cestino.
    - Dopo l’eliminazione di P3, se ripristini P4, l’azione di ripristino ripristinerà anche P5, poiché P4 è ora considerato la radice di P5.
    - Puoi ripristinare singolarmente uno qualsiasi dei progetti originariamente nidificati.
- Non puoi rimuovere un'intera gerarchia di progetti dal Cestino. Devi eliminare ogni progetto singolarmente.

## Ripristinare il contenuto dal Cestino

Puoi ripristinare il contenuto del Cestino in un progetto entro il periodo di archiviazione configurato dall’amministratore.

1. Dalla home page, espandi il riquadro laterale, quindi seleziona Cestino.
2. Per Tipo di contenuto, seleziona Cartelle di lavoro, Progetti, Origini dati o Flussi.
3. Seleziona il menu Altre azioni per il contenuto che desideri ripristinare, quindi seleziona Ripristina.
4. Seleziona un progetto come percorso di ripristino.
5. Seleziona Ripristina.

## Eliminare contenuto dal Cestino

Puoi eliminare definitivamente il contenuto dal Cestino prima della fine del periodo di archiviazione configurato dall’amministratore. _Questa azione non può essere annullata._

1. Dalla home page, espandi il riquadro laterale, quindi seleziona Cestino.
2. Per Tipo di contenuto, seleziona Cartelle di lavoro, Progetti, Origini dati o Flussi.
3. Seleziona il menu Altre azioni per il contenuto che desideri eliminare definitivamente, quindi seleziona Elimina.
4. Seleziona Elimina.

## Abilitare il Cestino

Gli amministratori del sito o del server possono abilitare il Cestino per un sito Tableau in Impostazioni del sito. Per maggiori informazioni, consulta [Informazioni di riferimento su Impostazioni del sito](https://help.tableau.com/current/server-linux/it-it/sites_add.htm).

1. Negli ambienti multi-sito, seleziona il sito e passa a Impostazioni.
2. Dalla scheda Generale scorri fino alla sezione Cestino.
3. Seleziona la casella di controllo per Consenti il Cestino per questo sito.
4. Seleziona il numero di giorni in cui il contenuto rimarrà archiviato nel Cestino. Puoi scegliere 1, 7 o 30 giorni.
    
    > [!IMPORTANT]
    > 
    > **Importante**: il contenuto verrà eliminato definitivamente dopo il numero di giorni selezionato.
5. Seleziona Salva.

## Disabilitare il Cestino

> [!WARNING]
> 
> **Avviso**: se un amministratore disabilita il Cestino, tutti i contenuti in esso archiviati verranno eliminati definitivamente.

Gli amministratori del sito o del server possono disabilitare il Cestino per un sito Tableau in Impostazioni del sito. Per maggiori informazioni, consulta [Informazioni di riferimento su Impostazioni del sito](https://help.tableau.com/current/server-linux/it-it/sites_add.htm).

1. Negli ambienti multi-sito, seleziona il sito e passa a Impostazioni.
2. Dalla scheda Generale scorri fino alla sezione Cestino.
3. Deseleziona la casella di controllo per Consenti il Cestino per questo sito.
4. Seleziona Salva.

## Contattare l’amministratore

Il Cestino può essere attivato e configurato solo da un amministratore del sito o da un amministratore del server di Tableau. Per visualizzare le informazioni di contatto del tuo amministratore, dalla home page, seleziona l’icona Mostra il menu Guida, quindi seleziona Contatta l’amministratore di Tableau.