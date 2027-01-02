---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 893d71e62f7eea1065c44d98ce0fbcf5fd0e60e372105f6140e0978b426571ea
title: Verificare le autorizzazioni delle cartelle
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/it-it/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cfd0544b6f8e043320b9f4016805ad7f52e13ef5ccf06c5c7d0a40d35a153a5
description: Understand folder permissions required by the Run As service account.
---
[Passa al contenuto principale](#main-content)

# Verificare le autorizzazioni delle cartelle

L’account sotto cui viene eseguito il servizio Tableau Server è chiamato account servizio Esegui come. L’account servizio Esegui come deve disporre dell’autorizzazione a risorse specifiche della cartella nel computer Windows.

In questo argomento vengono fornite le informazioni seguenti:

- Un resoconto delle autorizzazioni necessarie all’account servizio Esegui come.
- Informazioni sull’installazione di Tableau Server in percorsi non predefiniti.
- Il modo in cui riapplicare le autorizzazioni a un account di servizio Esegui come tramite TSM.

Questo argomento fa riferimento al drive in cui è installato Windows come _drive di sistema_. Il drive di sistema è equivalente alla variabile di ambiente di Windows `%WINDIR%`. L’unità in cui è installato Tableau Server viene definita _unità di installazione_.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Risorsa</th><th>Sistema o unità di installazione</th><th>Percorso file</th><th>Autorizzazioni richieste</th></tr><tr><td>cartella</td><td>sistema</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Leggi, elenca il contenuto della cartella</td></tr><tr><td>eseguibile</td><td>sistema</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Lettura ed esecuzione</td></tr><tr><td>Root dell’unità</td><td>unità di installazione</td><td>root, ad esempio <code>Local Disk (C:)</code></td><td>Leggi, elenca il contenuto della cartella</td></tr><tr><td>cartella</td><td>unità di installazione</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Modifica</td></tr><tr><td>cartella</td><td>installa (sul drive di sistema)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Modifica</td></tr><tr><td>cartella</td><td>installa (su drive non di sistema)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Modifica</td></tr></tbody></table>

Quando aggiorni l’account servizio Esegui come in TSM, un processo in background configurerà le autorizzazioni delle cartelle sul computer Tableau per l’account servizio Esegui come specificato.

In questo caso, se esegui l’installazione nel drive di sistema nella cartella predefinita (C:\\Program Files\\Tableau), la configurazione delle autorizzazioni di cartella verrà gestita da TSM. Non devi verificare o modificare le autorizzazioni delle cartelle in questo caso. Se installi Tableau Server in un drive diverso, dovrai configurare manualmente alcune autorizzazioni.

## Installazione in una posizione non predefinita

Se stai installando Tableau Server in una posizione non predefinita su un’altra unità, dovrai configurare le autorizzazioni nella cartella di installazione per l’account di servizio Esegui come e gli account locali predefiniti: Servizio di rete, Servizio locale e Sistema.

Nella tabella seguente vengono descritte le autorizzazioni applicate se installi Tableau Server in una posizione non predefinita. Tutte queste autorizzazioni sono impostate nella cartella di installazione e vengono ereditate dalle sottocartelle e dai file della cartella di installazione. Queste autorizzazioni sono configurate dal programma di installazione di Tableau e vengono anche riconfigurate ogni volta che esegui l’upgrade di Tableau Server a una nuova versione. La modifica delle autorizzazioni per queste cartelle potrebbe compromettere la funzionalità.

Per maggiori informazioni sui diversi account utilizzati da Tableau Server, consulta [Account e autorizzazioni di Windows](https://help.tableau.com/current/server/it-it/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Imposta autorizzazioni per questo account:</th><th>Autorizzazioni richieste</th></tr><tr><td>Account utente utilizzato per installare ed eseguire l’upgrade di Tableau Server</td><td>Controllo completo</td></tr><tr><td>Account utente utilizzato per eseguire i comandi TSM</td><td>Controllo completo</td></tr><tr><td>Account di sistema</td><td>Controllo completo</td></tr><tr><td>Account di servizio Esegui come, Servizio di rete e Servizio locale</td><td>Lettura ed esecuzione</td></tr></tbody></table>

## Riapplicare le autorizzazioni delle cartelle

In alcune organizzazioni vengono utilizzati Criteri di gruppo o altre soluzioni di gestione del sistema per standardizzare le autorizzazioni e gli account sui server applicazioni. Se nella tua organizzazione viene eseguita una soluzione di questo tipo, configura il sistema per adattarlo alle autorizzazioni delle cartelle necessarie all’account di servizio Esegui come. Se le autorizzazioni per l’account di servizio Esegui come sono state modificate, puoi utilizzare TSM per riapplicare le autorizzazioni. Vedi [Modifica di un account servizio Esegui come di dominio esistente in un account diverso](https://help.tableau.com/current/server/it-it/runas_acct.htm#Reapplyi).