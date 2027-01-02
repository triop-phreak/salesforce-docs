---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e61f17cc2eabee984921c0923c80b8361412e668380c455c4df3ce0fb46fdc9e
title: tsm customize
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7286e4bc976f95e7462ba26d5cf897a5ffae1301afe2adef4bf6cc86d5b564c
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[Passa al contenuto principale](#main-content)

# tsm customize

Puoi utilizzare il comando `tsm customize` per personalizzare l’aspetto e l’esperienza del client del browser di Tableau Server.

![Pagina Esplora di Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/custom_namelogo.png)

| Logo | Flag delle opzioni | Dimensione minima/massima in pixel | Dimensione consigliata in pixel |
| --- | --- | --- | --- |
| **A**: logo della scheda Windows | non può essere modificato | non può essere modificato | non può essere modificato |
| **B**: nome del server | `--server-name` | non applicabile | non applicabile |
| **C**: logo dell’intestazione | `--header-logo` | 32 x 32 min, 160 x 160 max | 48 x 48 |
| **Non visualizzato**: logo di accesso | `--signin-logo` | 3000 x 3000 max |   |
| Logo dell’intestazione/logo di accesso | `--logo` | 32 x 32 min, 160 x 160 max | 48 x 48 |
| **Non visualizzato**: logo visualizzato quando il riquadro navigazione è ridotto a icona | `--compact-logo` | 32 x 32 max | 32 x 32 |

I file immagine da utilizzare devono essere in formato GIF, JPEG o PNG.

I colori di sfondo dell’intestazione e la pagina di accesso non sono uguali. Se utilizzi la stessa immagine per entrambe le posizioni (ad esempio se utilizzi l’opzione `--logo`), il logo potrebbe apparire diverso a seconda della posizione in cui viene visualizzato nell’interfaccia del server.

Come parte del piano di ripristino di emergenza, è consigliabile conservare un backup dei file di immagine di personalizzazione in una posizione sicura all’esterno di Tableau Server. I file di immagine aggiunti a Tableau Server verranno archiviati e distribuiti ad altri nodi dal Servizio file client. Tuttavia, i file non vengono memorizzati in un formato recuperabile. Vedi [Servizio file client di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_process_cfs.htm).

### Riepilogo

`tsm customize [options] [global options]`

Dopo aver eseguito il comando `customize`, devi eseguire il comando seguente per applicare le modifiche:

`tsm pending-changes apply`

### Opzioni

**Nota:** il nome del percorso e del file dell’immagine non può includere spazi.

\--compact-logo "<path-to-logo>"

Facoltativo.

Specifica un percorso per il file di immagine che verrà visualizzato quando l’area di navigazione viene ridotta a icona. La dimensione massima (e ottimale) è 32 x 32 pixel.

\--header-logo "<path-to-logo>"

Facoltativo.

Specificare un percorso per il file di immagine che verrà visualizzato solo nell’intestazione.

\--logo "<path-to-logo>"

Facoltativo.

Percorso di un singolo file di immagine che verrà visualizzato sia per l’intestazione che per la finestra di accesso.

\--restore-defaults

Facoltativo.

Ripristina tutte le opzioni di personalizzazione allo stato di installazione predefinito.

\--server-name <server\_name>

Facoltativo.

Il nome del server viene visualizzato nella scheda del browser, nelle informazioni e nei messaggi.

\--signin-logo "<path-to-logo>"

Facoltativo.

Specifica il percorso del file immagine che verrà visualizzato solo per la finestra di accesso.

## Opzioni globali

\-h, --help

Facoltativo.

Mostra il comando guida.

\-p, --password <password>

Obbligatorio, insieme a `-u` o `--username` se non è attiva nessuna sessione.

Specifica la password per l’utente specificato in `-u` o `--username`.

Se la password include spazi o caratteri speciali, inseriscila tra virgolette:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Facoltativo.

Utilizza l’indirizzo specificato per Tableau Services Manager. L’URL deve iniziare con `https`, includere la porta 8850 e usare il nome del server, non l’indirizzo IP. Ad esempio, `https://<tsm_hostname>:8850`. Se non viene specificato nessun server, si presume `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Facoltativo.

Utilizza questo flag per considerare attendibile il certificato autofirmato nel controller TSM. Per ulteriori informazioni sull’attendibilità del certificato e le connessioni dell’interfaccia della riga di comando, consulta [Connettere i client TSM](https://help.tableau.com/current/server-linux/it-it/tsm_overview.htm#Connecti).

\-u, --username <utente>

Obbligatorio se non è attiva nessuna sessione, insieme a `-p` o `--password`.

Specifica un account utente. Se non includi questa opzione, il comando viene eseguito utilizzando le credenziali con cui hai effettuato l’accesso.