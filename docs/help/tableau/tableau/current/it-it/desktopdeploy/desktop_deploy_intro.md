---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4693bb28921b181595bb488ef4ace5bdd61a0c6bf61e3957f12bdcd1b61ccae6
title: Prima dell’installazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40fb2815426f19493a188daab9562b712b360b230b5e612ef710ea27e8ce8e05
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Prima dell’installazione

Questo articolo fornisce una panoramica delle informazioni di cui devi essere a conoscenza prima di installare Tableau Desktop, Tableau Prep Builder, Tableau Reader o Tableau Public per te stesso o per gli altri membri della tua organizzazione.

> [!IMPORTANT]
> 
> **Importante:** non installare Tableau Prep Builder e Tableau Server sullo stesso computer.Consigliamo tuttavia di installare Tableau Prep Builder sullo stesso computer di Tableau Desktop.

## Requisiti di sistema

Puoi installare Tableau Desktop, Tableau Prep Builder, Tableau Reader o Tableau Public su un computer Windows o un computer Mac.Tutti i computer su cui stai distribuendo i prodotti Tableau devono soddisfare i requisiti minimi di sistema, come i sistemi operativi supportati, i requisiti di memoria e gli ambienti virtuali supportati.

Consulta le specifiche tecniche per:

- [Tableau Desktop](https://www.tableau.com/it-it/products/techspecs#desktop)
- [Tableau Prep](https://www.tableau.com/it-it/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/it-it/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/it-it/products/techspecs#reader)

### Supporto per Apple Silicon

A partire dalla versione 2024.2, Tableau Desktop e Tableau Prep Builder includono il supporto nativo per Apple Silicon.Prima di distribuire i pacchetti di installazione per Tableau Desktop o Tableau Prep Builder per Apple Silicon, consulta i seguenti articoli della Knowledge Base:

- [Supporto nativo di Apple Silicon per Tableau Desktop, Prep, Reader e Public](https://help.salesforce.com/s/articleView?id=002234045&type=1)
- [Alcuni connettori di database mancanti nella versione di Tableau Desktop e Prep Builder per Apple Silicon](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [Impossibile eseguire contemporaneamente le versioni di Tableau Prep Builder per Apple Silicon (ARM) e Intel Mac](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**Nota:** i programmi di installazione di Apple Silicon per Tableau Desktop e Tableau Prep Builder attualmente non supportano l’attivazione offline. Questa funzionalità è prevista per una versione futura. Se è necessario eseguire l'attivazione offline, utilizza i programmi di installazione basati su Intel.

## Codici prodotto e gestione delle licenze

Per distribuire Tableau Desktop o Tableau Prep Builder, è necessario acquistare una licenza Creator o disporre di un ruolo Creator esistente in Tableau Server e di Tableau Cloud.Per acquistare una licenza Creator, consulta [Acquista Tableau](https://buy.tableau.com/it-it/).

Quando acquisti una licenza Creator, questa attiva sia Tableau Desktop che Tableau Prep Builder e include una licenza Creator per Tableau Server o Tableau Cloud.Dopo l’acquisto, riceverai un’e-mail di benvenuto contenente le informazioni necessarie per scaricare e installare il software.

Se sei in un ambiente con Tableau Cloud o Tableau Server dove viene utilizzata la gestione delle licenze basata sull’accesso, consulta [Dov’è il codice prodotto?](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_key.htm).[](https://help.tableau.com/current/server/it-it/license_lblm.htm)

Tableau offre vari strumenti che consentono di monitorare e gestire le licenze e l’utilizzo nell’organizzazioneA seconda che si utilizzino i codici prodotto o la gestione delle licenze basata sull’accesso, è consigliabile scegliere lo strumento appropriato fornito da Tableau per tenere traccia delle licenze e gestirle.Per ulteriori informazioni sulla gestione delle licenze, vedi [Gestire l’utilizzo delle licenze di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_reporting_admin.htm)

Se sei uno studente o un insegnante, puoi richiedere una licenza gratuita di un anno.Per maggiori informazioni, visita la pagina [Programmi accademici](https://www.tableau.com/it-it/academic).

Tableau Reader, Tableau Desktop Free Edition e Tableau Desktop Public Edition sono gratuiti e non richiedono una licenza.

## Porte e accesso a Internet

Tableau Desktop, Tableau Reader, Tableau Desktop Public Edition e Tableau Prep Builder sono progettati per funzionare con l’accesso a Internet e utilizzano porte comuni (80 e 443).Ad esempio, Tableau Desktop richiede l’accesso a Internet per caricare le viste mappa, caricare le pagine Web nelle dashboard ed elaborare le richieste di licenza.

Se Tableau non dispone di accesso diretto a Internet, assicurati che i domini richiesti siano accessibili e che le impostazioni del firewall per il computer e nella rete dell’organizzazione siano configurate per consentire questo accesso a Internet.L’amministratore di rete potrebbe dover configurare le impostazioni del firewall e del proxy.

Se il dominio di gestione licenze è bloccato, il processo di attivazione della licenza richiede l’attivazione offline, per la quale è necessario l’accesso a Internet utilizzando un altro computer.Se Tableau Desktop è stato attivato offline, il processo di upgrade richiede un codice prodotto aggiornato.Per maggiori informazioni, consulta la sezione “Attivare Tableau Desktop offline (se necessario)” in [Eseguire l’installazione dall’interfaccia utente](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm).

Per i dettagli, consulta [Indirizzi, proxy e porte richiesti](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_proxy.htm).

## Ambienti proxy

Tableau Prep Builder non supporta i proxy con autenticazione proxy pass-through o manuale.Vedi [Supporto per l’ambiente proxy](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_proxy.htm#proxy).

## Numero di versioni installate

È possibile installare più versioni di Tableau Desktop e Tableau Prep Builder in modalità affiancata.

Gli elementi installati condivisi dalle varie versioni, ad esempio le azioni sui tipi di file, le voci di registro e così via, non sono sottoposti a controllo della versione, quindi vengono assegnati all’ultima versione del prodotto che è stata installata.

È possibile installare una sola versione di Tableau Public alla volta.

### Risoluzione dei problemi relativi all’installazione di Tableau Desktop Free Edition

Se tenti di installare Tableau Desktop Free Edition su un computer su cui in precedenza era installata una versione concessa in licenza e che utilizzava la gestione delle licenze basata sull’accesso (LBLM), potrebbe non essere visualizzata l’opzione per installare Free Edition.In questo caso, devi disabilitare LBLM sul tuo computer prima di installare Tableau Desktop Free Edition.

## Configurazione SSL

Tableau Desktop e Prep Builder richiedono un file di catena per la connessione a un sistema Tableau Server abilitato per SSL.Per connetterti a un server che utilizza SSL, è necessario verificare che il certificato di origine necessario sia installato sul computer in cui sono installati Tableau Desktop e Prep Builder.

Per maggiori informazioni, consulta [Configurare SSL](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_ssl.htm).

## Driver del database

> [!IMPORTANT]
> 
> **Importante:**Tableau Prep Builder è disponibile solo a 64 bit.Se hai già installato driver a 32 bit, dovrai installare la versione a 64 bit di tali driver per connetterti ai dati con Tableau Prep Builder.

Tableau utilizza connettori per collegarsi a diversi database e alcuni connettori richiedono i driver per parlare con questi database.Quando si tratta di driver, l’approccio più semplice è installare Tableau e provare a connettersi ai dati.

Tableau ti informa la prima volta che tenti di connetterti visualizzando una finestra di dialogo come la seguente:

![Avviso che informa che l’utente deve scaricare un driver per utilizzare il connettore.](/tableau/current/it-it/desktopdeploy/it-it/Img/NeedDriver.PNG)

Se viene visualizzato questo errore, fai clic sul pulsante Scarica il driver per passare alla pagina di [download dei driver](http://www.tableau.com/it-it/support/drivers) sul sito Web di Tableau.Segui le istruzioni per il connettore per ottenere il driver necessario.

Tableau Prep Builder richiede un driver specifico per la connessione a un database Oracle.Per scaricare il driver corretto, nella pagina [Download dei driver](https://www.tableau.com/it-it/support/drivers#oracle) scorri fino alla fine della pagina e individua il driver per **Tableau Prep Builder: <_versione_\>** per installarlo.

Per maggiori informazioni sui diversi connettori supportati da Tableau Desktop, consulta [Esempi di connettori](https://help.tableau.com/current/pro/desktop/it-it/help.htm#exampleconnections_overview.htm) nella Guida.

## Compatibilità

Possono verificarsi problemi di compatibilità dei file tentando di condividere file tra versioni diverse di Tableau Desktop, nonché tra Tableau Desktop, Tableau Server e Tableau Cloud.Assicurati che la versione di Tableau Desktop che stai installando e i successivi aggiornamenti siano compatibili con la versione di Tableau Server in uso.Ad esempio, non puoi pubblicare su Tableau Server da Tableau Desktop se stai utilizzando una versione di Tableau Desktop più recente della versione di Tableau Server.

Per maggiori informazioni, consulta [Compatibilità della versione di Tableau](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_version_compat_top.htm).

## Gestione degli aggiornamenti (solo Tableau Desktop)

Per impostazione predefinita, Tableau Desktop installa le versioni dot (di manutenzione) quando diventano disponibili.

Puoi disattivare la funzionalità di aggiornamento del prodotto per gli utenti se desideri avere un maggiore controllo sulla versione di Tableau Desktop installata per gli utenti.Puoi anche controllare a quale versione di Tableau Desktop si possono aggiornare gli utenti.

Puoi disattivare gli aggiornamenti dei prodotti per ogni Tableau Desktop durante il processo di installazione dalla pagina di personalizzazione del programma di installazione (Windows) o mediante un’opzione della riga di comando.Ciò disattiva anche la funzionalità di controllo degli aggiornamenti del prodotto, che consente agli utenti di verificare e di installare in qualsiasi momento gli aggiornamenti di manutenzione di Tableau Desktop sul computer.Se Tableau Desktop è già installato, è possibile distribuire un aggiornamento del registro di sistema (o .plist per Mac) per i client esistenti di Tableau Desktop per gestire gli aggiornamenti.

Per ulteriori informazioni su come controllare gli aggiornamenti dei prodotti per gli utenti, vedi [Controllare gli aggiornamenti del prodotto per Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_updates_admin.htm).

## Gestione del ripristino dei file

In caso di arresto anomalo, Tableau Desktop e Tableau Prep Builder creano e salvano automaticamente una versione recuperata del lavoro in corso.

Tableau Desktop salva automaticamente le cartelle di lavoro dell’utente a intervalli di pochi minuti. La versione recuperata della cartella di lavoro viene salvata nello stesso percorso del file originale o nella cartella Repository personale di Tableau/Workbooks dell’utente come file Tableau Workbook Recovery (.twbr).Le nuove cartelle di lavoro vengono salvate con il nome "Book1" più un ID numerico.

Tableau Prep Builder (versione 2020.3.3 e successive) salva automaticamente il file di flusso ogni volta che viene modificato.In caso di arresto anomalo o imprevisto, la versione recuperata del file viene memorizzata nella cartella Repository personale di Tableau Prep/Recovered Flows dell’utente con lo stesso nome, come file Tableau Flow Recovery (.tflr).I nuovi flussi vengono salvati con il nome "Flow1".

La funzionalità per il ripristino dei file è abilitata per impostazione predefinita.Gli utenti di Tableau Desktop possono attivare e disattivare questa opzione dal menu Guida in Impostazioni e prestazioni > Abilita salvataggio automatico.Se si desidera disabilitare questa funzionalità durante l’installazione, è possibile modificare le impostazioni per la proprietà `AUTOSAVE`.In tal caso, l’opzione menu Abilita salvataggio automatico non sarà disponibile per l’utente.

Gli utenti di Tableau Prep Builder non possono disattivare e attivare questa funzionalità.Al contrario, gli amministratori possono disabilitare la funzionalità durante l’installazione modificando l’impostazione per la proprietà `AUTOSAVE`.

Questa funzionalità può anche essere disattivata per Tableau Desktop e Tableau Prep Builder da un amministratore dopo l’installazione.Per ulteriori informazioni, vedi [Disattivare il ripristino dei file](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#autosave_off).

## Altri articoli in questa sezione