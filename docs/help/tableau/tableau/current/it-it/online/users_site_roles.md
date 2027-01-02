---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f474fa95da6f416cb1e6e62ecd2e551e93298d77b27466f31465461f09b978e
title: Impostare i ruoli sul sito degli utenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/it-it/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aebe13a1bd81799dc7215edf17ab76e2b662f843cf0366cc15f588d48ae70e00
description: Set users' site roles to determine their level of access on a site.
---
[Passa al contenuto principale](#main-content)

# Impostare i ruoli sul sito degli utenti

Quando aggiungi utenti a un sito in Tableau Cloud, indipendentemente dal tipo di licenza, devi assegnare loro un _ruolo del sito_. Il ruolo sul sito indica il massimo livello di accesso che l’utente può avere sul sito. Oltre alle autorizzazioni per i contenuti, il ruolo del sito determina chi può pubblicare, interagire con o solo visualizzare i contenuti pubblicati e chi può gestire il sito stesso e gli utenti del sito.

## Funzionamento combinato di licenze, ruoli del sito e autorizzazioni per il contenuto

L’interazione tra tipo di licenza di un utente, ruolo del sito e autorizzazioni per il contenuto determina il livello di accesso di un utente sul sito Tableau.

1. Il tipo di licenza è associato all’utente. Il ruolo del sito che desideri assegnare all’utente determina il tipo di licenza necessario.
    
    Se un utente è membro di più siti Tableau Cloud, deve avere una licenza per ogni sito a cui appartiene.
2. Anche il ruolo del sito viene impostato a livello di utente. Se un utente è membro di più siti Tableau Cloud, avrà ruoli del sito indipendenti. Lo stesso utente può ad esempio avere il ruolo Creator amministratore sito in un sito e il ruolo Viewer in un altro sito.
    
    Il ruolo del sito definisce le funzionalità massime che l’utente può usare.
3. Ciò che l’utente può fare in base al ruolo del sito varia in base alle autorizzazioni configurate nelle risorse del contenuto (progetti, origini dati, cartelle di lavoro).

Supponiamo ad esempio che un utente disponga dell’accesso seguente in un sito:

- Licenza Creator
- Ruolo del sito Explorer
- Accesso alla funzionalità di salvataggio in un progetto

In questo scenario, la licenza consente la connessione e la creazione di nuove origini dati nell’ambiente di modifica Web o in Tableau Desktop e una regola di autorizzazione consente di salvare in un progetto. Tuttavia, il loro ruolo nel sito impedisce loro il salvataggio, quindi le loro autorizzazioni effettive non includono la funzionalità di salvataggio. Perciò, l’utente non può pubblicare contenuti nel sito.

Anche se un utente ha una licenza Creator e un ruolo del sito Creator, se non dispone della funzionalità di salvataggio in almeno un progetto non può pubblicare contenuti nel sito.

Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).

## Modificare il ruolo del sito di un utente

1. Accedi al sito come amministratore del sito e passa all’area Utenti.
2. Seleziona gli utenti, quindi Azioni > Ruolo del sito.
    
    ![Tabella di utenti del sito con un menu a discesa aperto che mostra l’opzione per rimuovere gli utenti.](/tableau/current/it-it/online/it-it/Img/users_siterole_change.png)
3. Seleziona il nuovo ruolo del sito, quindi fai clic su Cambia ruolo del sito.
    
    ![Seleziona il nuovo ruolo del sito.](/tableau/current/it-it/online/it-it/Img/users_siterole_change_select_new.png)
    
    Puoi passare il puntatore sull’icona delle informazioni per visualizzare una matrice che mostra il livello massimo di funzionalità generali consentite per ogni ruolo del sito. Per maggiori informazioni, continua a leggere [Funzionalità generali consentite per tutti i ruoli del sito](#site-role-capabilities-summary).

## Funzionalità generali consentite per tutti i ruoli del sito

**Nota:** queste informazioni si concentrano sui ruoli del _sito_ e sono più generali. Per un elenco dei compiti specifici comuni disponibili per ruolo di _licenza_, vedi la matrice nella scheda [Per team e organizzazioni](https://www.tableau.com/it-it/pricing/teams-orgs "Apri la pagina dei prezzi di Tableau per le licenze in abbonamento in una nuova finestra del browser.") nella pagina dei prezzi di Tableau.

### Ruoli del sito Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Nome del ruolo del sito</th><th style="background-color:#ccc;">Funzionalità massime consentite dal ruolo del sito</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Ruoli tenant che non utilizzano una licenza</strong></p></td></tr><tr><td colspan="2">—Gli utenti con questo ruolo hanno accesso a Tableau Cloud Manager.</td></tr><tr><td>Amministratore cloud</td><td><p>Disponibile solo su Tableau Cloud Manager; non assegnabile sui siti Tableau Cloud.</p><p>Questo ruolo rappresenta il livello amministrativo più elevato all'interno di Tableau Cloud e consente la creazione di siti, la gestione degli utenti e l'assegnazione delle licenze all'interno dell'organizzazione a livello di tenant.</p><p>Gli amministratori cloud non utilizzano licenze e hanno accesso solo a Tableau Cloud Manager. Per ottenere l'accesso al sito, gli amministratori cloud possono assegnarsi un ruolo sul sito tramite Tableau Cloud Manager, ottenendo così l'accesso a qualsiasi sito all'interno del tenant. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/cloud_manager_intro.htm" class="xref">Utilizzare Tableau Cloud Manager</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Ruoli del sito che utilizzano una licenza <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>—Gli utenti che dispongono di questi ruoli del sito possono accedere a client Tableau come Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge e Tableau Mobile.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Creator amministratore sito</span></p></td><td><p>Questo è il livello di accesso più alto per un sito Tableau Cloud.</p><p>Accesso illimitato al contenuto come descritto in precedenza, ma a livello di sito. Connettiti ai dati di Tableau o ai dati esterni dal browser, da <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o da Tableau Prep; crea nuove origini dati; crea e pubblica contenuti.</p><p>In Tableau Server, gli amministratori del server possono stabilire se consentire o meno agli amministratori dei siti di gestire gli utenti e assegnare ruoli e appartenenza al sito. Per impostazione predefinita in Tableau Server, e sempre in Tableau Cloud, gli amministratori del sito possono utilizzare queste funzionalità.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>È simile al precedente ruolo del sito Publisher, ma con nuove funzioni. Questo ruolo del sito fornisce agli utenti non amministratori il livello massimo di accesso al <em>contenuto</em>.</p><p>Puoi connetterti a Tableau o a dati esterni nel browser, creare e pubblicare flussi, origini dati e cartelle di lavoro, accedere ai Dashboard Starter e utilizzare le funzioni di interazione per le viste pubblicate. Puoi inoltre connetterti a dati di Tableau Prep o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, pubblicare (caricare/salvare) e scaricare flussi, cartelle di lavoro e origini dati.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Ruoli del sito che utilizzano una licenza di <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>—Gli utenti che dispongono di questi ruoli del sito possono accedere al server dal browser o da Tableau Mobile.</p></td></tr><tr><td><p>Explorer amministratore sito</p></td><td><p>L’accesso alla configurazione di siti e utenti è identico a quello di Creator amministratore sito, ma l’utente non può connettersi a dati esterni o connessioni virtuali dall’ambiente di modifica Web.</p><p>Può connettersi alle origini dati pubblicate di Tableau per creare nuove cartelle di lavoro e modificare e salvare quelle esistenti. Non può modificare e salvare i flussi esistenti. Non può pubblicare i flussi di Tableau Prep.</p></td></tr><tr><td><p>Explorer (autorizzato a pubblicare)</p></td><td><p>Può pubblicare cartelle di lavoro dal Web utilizzando origini dati esistenti, navigare e interagire con le viste pubblicate, nonché usare tutte funzionalità di interazione.</p><p>Nell’ambiente di modifica Web, può modificare e salvare le cartelle di lavoro esistenti. Può eseguire i flussi di Tableau Prep se dispone delle autorizzazioni <span class="uicontrol">Esegui flussi</span>. Non può salvare nuove origini dati indipendenti dalle connessioni dati incorporate nelle cartelle di lavoro e non può connettersi a dati esterni o connessioni virtuali o creare nuove origini dati. Non può modificare e salvare i flussi esistenti. Non può pubblicare i flussi di Tableau Prep.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Può esplorare e interagire con le viste pubblicate. Può sottoscriversi a contenuti, creare avvisi basati sui dati, collegarsi alle origini dati pubblicate di Tableau e aprire cartelle di lavoro nell’ambiente di creazione Web per query ad hoc, ma non può salvare il proprio lavoro. Non può connettersi a una connessione virtuale. Non può modificare e salvare i flussi esistenti. Non può pubblicare né eseguire flussi di Tableau Prep.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Ruoli del sito che utilizzano una licenza Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>Può visualizzare le viste pubblicate create da altri e utilizzare la maggior parte delle funzionalità di interazione. Può sottoscrivere viste e scaricarle come immagini o dati di riepilogo. Non può connettersi a dati, creare, modificare o pubblicare contenuti oppure impostare avvisi relativi ai dati.</p><p>Per un elenco di funzionalità specifiche, consulta la colonna <strong>Viewer</strong> nella matrice della <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/it-it/pricing/teams-orgs" target="_blank" title="Il collegamento apre la pagina con i prezzi delle licenze di Tableau in un’altra scheda del browser">pagina dei prezzi di Tableau</a>.</p><p><strong>Nota:</strong>&nbsp;anche se il ruolo del sito Viewer era già presente nelle versioni precedenti, il nuovo ruolo Viewer presenta funzionalità aggiuntive.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Altri ruoli del sito</p></th></tr><tr><td><p>Senza licenza</p></td><td><p>Gli utenti senza licenza non possono accedere a Tableau Server o Tableau Cloud. Agli utenti viene assegnato il ruolo Unlicensed nelle seguenti circostanze:</p><ul><li><p>Importi gli utenti da un file CSV e il loro livello di licenza è impostato su Unlicensed.</p></li><li><p>Il numero di licenze disponibili viene raggiunto quando aggiungi o importi utenti.</p></li><li><p>Rimuovi un utente proprietario di contenuti nel sito. L’utente rimane comunque proprietario dei contenuti, ma non potrà eseguire operazioni su di essi.</p></li></ul><p></p></td></tr></tbody></table>

## Chi può pubblicare contenuti

I seguenti ruoli del sito corrispondono al livello indicato di accesso per la pubblicazione.

- Creator amministratore sito e Creator consentono l’accesso completo per la connessione e la pubblicazione.
    
    È inclusa la connessione ai dati e la pubblicazione di nuovi flussi, nuove cartelle di lavoro e nuove origini dati da Tableau Desktop e dall’ambiente di modifica Web. I ruoli del sito consentono inoltre di modificare e salvare cartelle di lavoro pubblicate esistenti o di pubblicare aggiornamenti delle origini dati esistenti.
- I ruoli Explorer (autorizzato a pubblicare) ed Explorer amministratore sito presentano funzionalità di pubblicazione limitate, come descritto in [Funzionalità generali consentite per tutti i ruoli del sito](#site-role-capabilities-summary).
- Explorer, Viewer, Read Only e Unlicensed non consentono la pubblicazione.