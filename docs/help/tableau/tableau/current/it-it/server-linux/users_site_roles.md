---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81c5af2f2be4d2e4bf0de178facd13441ecc1d027a3ab929ddf12ab1f8ab981b
title: Impostare i ruoli sul sito degli utenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2d4a5e1d229ee01021a5d4a5989f4924a7875c8c63e360e25c572a4b8104c67
description: Set users' site roles to determine their level of access on a site.
---
[Passa al contenuto principale](#main-content)

# Impostare i ruoli sul sito degli utenti

Quando aggiungi utenti a un sito in Tableau Server, indipendentemente dal tipo di licenza, devi assegnare loro un _ruolo del sito_. Il ruolo sul sito indica il massimo livello di accesso che l’utente può avere sul sito. Oltre alle autorizzazioni per i contenuti, il ruolo del sito determina chi può pubblicare, interagire con o solo visualizzare i contenuti pubblicati e chi può gestire il sito stesso e gli utenti del sito.

Stai cercando Tableau Server su Windows? Vedi [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server/it-it/users_site_roles.htm "Apre l’argomento in una nuova scheda del browser").

## Funzionamento combinato di licenze, ruoli del sito e autorizzazioni per il contenuto

L’interazione tra tipo di licenza di un utente, ruolo del sito e autorizzazioni per il contenuto determina il livello di accesso di un utente sul sito Tableau.

**Nota:** il conteggio del livello di licenza nella parte superiore dell’intestazione nella scheda Utenti del server potrebbe essere diverso dal conteggio nel filtro Ruolo utente massimo a causa di alcuni utenti che hanno ruoli diversi nei siti.

1. Il tipo di licenza è associato all’utente. Il ruolo del sito che desideri assegnare all’utente determina il tipo di licenza necessario.
    
    In un ambiente a più siti di Tableau Server, la licenza di un utente si applica a tutti i siti di cui l’utente è membro.
2. Anche il ruolo del sito viene impostato a livello di utente. In un ambiente a più siti, devi assegnare i ruoli del sito in ogni sito. Lo stesso utente può ad esempio avere il ruolo Creator amministratore sito in un sito e il ruolo Viewer in un altro sito.
    
    Il ruolo del sito definisce le funzionalità massime che l’utente può usare.
3. Ciò che l’utente può fare in base al ruolo del sito varia in base alle autorizzazioni configurate nelle risorse del contenuto (progetti, origini dati, cartelle di lavoro).

Supponiamo ad esempio che un utente disponga dell’accesso seguente in un sito:

- Licenza Creator (a causa dell’accesso a un altro sito)
- Ruolo del sito Explorer (in questo sito)
- Accesso alla funzionalità di salvataggio in un progetto (in questo sito)

In questo scenario, la licenza consente la connessione e la creazione di nuove origini dati nell’ambiente di modifica Web o in Tableau Desktop e una regola di autorizzazione consente di salvare in un progetto. Tuttavia, il loro ruolo nel sito impedisce loro il salvataggio, quindi le loro autorizzazioni effettive non includono la funzionalità di salvataggio. Perciò, l’utente non può pubblicare contenuti nel sito.

Anche se un utente ha una licenza Creator e un ruolo del sito Creator, se non dispone della funzionalità di salvataggio in almeno un progetto non può pubblicare contenuti nel sito.

Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm).

## Modificare il ruolo del sito di un utente

1. Accedi al sito come amministratore del server o del sito o come utente con un profilo amministratore con funzionalità sufficienti e passa alla pagina Utenti.
    
    Se sei un amministratore del sito e non vedi l’area Utenti, rivolgiti all’amministratore del server per verificare se ha bloccato le funzionalità di gestione degli utenti per gli amministratori del sito.
2. Seleziona gli utenti, quindi Azioni > Ruolo del sito.
    
    ![Tabella di utenti del sito con un menu a discesa aperto che mostra l’opzione per rimuovere gli utenti.](/tableau/current/it-it/server-linux/it-it/Img/users_siterole_change.png)
3. Seleziona il nuovo ruolo del sito, quindi fai clic su Cambia ruolo del sito.
    
    ![Seleziona il nuovo ruolo del sito.](/tableau/current/it-it/server-linux/it-it/Img/users_siterole_change_select_new.png)
    
    Puoi passare il puntatore sull’icona delle informazioni per visualizzare una matrice che mostra il livello massimo di funzionalità generali consentite per ogni ruolo del sito. Per maggiori informazioni, continua a leggere [Funzionalità generali consentite per tutti i ruoli del sito](#site-role-capabilities-summary).

## Funzionalità generali consentite per tutti i ruoli del sito

Nella tabella seguente sono elencati i tipi di licenza e il livello più alto di ruolo del sito consentito per ciascun tipo. Sono inoltre riepilogate le funzionalità massime consentite per ciascun ruolo del sito.

### Informazioni sugli argomenti trattati in questo articolo e su dove trovare altre informazioni

- Queste informazioni si concentrano sui ruoli nel _sito_ e sono più generalizzate. Per un elenco dei compiti specifici comuni disponibili per ruolo di _licenza_, vedi la matrice nella scheda [Per team e organizzazioni](https://www.tableau.com/it-it/pricing/teams-orgs "Apri la pagina dei prezzi di Tableau per le licenze in abbonamento in una nuova finestra del browser.") nella pagina dei prezzi di Tableau.
- Per maggiori informazioni sul modo in cui la gestione delle licenze basata su core si relaziona con la gestione delle licenze basata sugli utenti, su come vengono trasferite le licenze o altri scenari specifici di transizione delle licenze, consulta i seguenti argomenti:
    
    [Eseguire la migrazione da licenza basata sui ruoli a licenza basata su core](https://help.tableau.com/current/server-linux/it-it/licensing_migrate_from_core.htm)
    
    [Risoluzione dei problemi di licenza](https://help.tableau.com/current/server-linux/it-it/unlicensed.htm)
    
    [Modello con licenze basate sui core](https://help.tableau.com/current/server-linux/it-it/license_product_keys.htm#Core-bas) (Informazioni sui modelli di licenza e i codici prodotto)

### Ruoli del sito Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Nome del ruolo del sito</th><th style="background-color:#ccc;">Funzionalità massime consentite dal ruolo del sito</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Ruoli del sito che utilizzano una licenza <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>—Gli utenti che dispongono di questi ruoli del sito possono accedere a client Tableau come Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge e Tableau Mobile.</p></td></tr><tr><td><p>Amministratore del server</p></td><td><p>Disponibile solo in Tableau Server; non applicabile a Tableau Cloud.</p><p>Questo ruolo del sito occupa sempre la licenza più alta attivata nel server tra Creator e Explorer. Consente l’accesso illimitato alle impostazioni di configurazione dell’ambiente del browser di Tableau Server, a tutti i siti presenti nel server, agli utenti e ai gruppi e a tutte le risorse del contenuto, ad esempio flussi, progetti, origini dati (incluse le informazioni sulla connessione) e cartelle di lavoro.</p><p>Connettiti alle origini dati pubblicate di Tableau o ai dati esterni dal browser, da <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o da Tableau Prep; crea e pubblica nuove origini dati; crea e pubblica cartelle di lavoro.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Creator amministratore sito</span></p></td><td><p>Questo è il livello di accesso più alto per Tableau Cloud.</p><p>Accesso illimitato al contenuto come descritto in precedenza, ma a livello di sito. Connettiti ai dati di Tableau o ai dati esterni dal browser, da <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o da Tableau Prep; crea nuove origini dati; crea e pubblica contenuti.</p><p>In Tableau Server, gli amministratori del server possono stabilire se consentire o meno agli amministratori dei siti di gestire gli utenti e assegnare ruoli e appartenenza al sito. Per impostazione predefinita in Tableau Server, e sempre in Tableau Cloud, gli amministratori del sito possono utilizzare queste funzionalità.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>È simile al precedente ruolo del sito Publisher, ma con nuove funzioni. Questo ruolo del sito fornisce agli utenti non amministratori il livello massimo di accesso al <em>contenuto</em>.</p><p>Puoi connetterti a Tableau o a dati esterni nel browser, creare e pubblicare flussi, origini dati e cartelle di lavoro, accedere ai Dashboard Starter e utilizzare le funzioni di interazione per le viste pubblicate. Puoi inoltre connetterti a dati di Tableau Prep o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, pubblicare (caricare/salvare) e scaricare flussi, cartelle di lavoro e origini dati.</p><p>A questo ruolo sul sito può essere assegnato un profilo amministratore, che concede funzionalità amministrative specifiche senza accesso a tutto il contenuto.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Ruoli del sito che utilizzano una licenza di <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>—Gli utenti che dispongono di questi ruoli del sito possono accedere al server dal browser o da Tableau Mobile.</p></td></tr><tr><td><p>Amministratore del server</p></td><td><p>Solo per Tableau Server; non applicabile a Tableau Cloud.</p><p>Se Explorer è il tipo di licenza più alto attivato sul server quando viene creato un nuovo utente amministratore del server, il ruolo del sito dell’utente è Amministratore del server. Tuttavia, l’utente non disporrà delle funzionalità complete di connessione e pubblicazione fornite solo con la licenza Creator.</p><p>La licenza Explorer consente a un amministratore del server di accedere senza limiti alle impostazioni di configurazione dell’ambiente del browser di Tableau Server, a tutti i siti presenti nel server, agli utenti e ai gruppi e a tutte le risorse del contenuto, ad esempio flussi, origini dati (incluse le informazioni sulla connessione) e cartelle di lavoro.</p><p>Tuttavia, con la licenza Explorer, un amministratore del server non può connettersi a dati esterni dal browser per creare una nuova origine dati. Può creare o pubblicare cartelle di lavoro e origini dati da <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Per quanto riguarda la pubblicazione, ha le stesse funzionalità del ruolo del sito Explorer (autorizzato a pubblicare). Non può pubblicare flussi di Tableau Prep.</p></td></tr><tr><td><p>Explorer amministratore sito</p></td><td><p>L’accesso alla configurazione di siti e utenti è identico a quello di Creator amministratore sito, ma l’utente non può connettersi a dati esterni o connessioni virtuali dall’ambiente di modifica Web.</p><p>Può connettersi alle origini dati pubblicate di Tableau per creare nuove cartelle di lavoro e modificare e salvare quelle esistenti. Non può modificare e salvare i flussi esistenti. Non può pubblicare i flussi di Tableau Prep.</p></td></tr><tr><td><p>Explorer (autorizzato a pubblicare)</p></td><td><p>Può pubblicare cartelle di lavoro dal Web utilizzando origini dati esistenti, navigare e interagire con le viste pubblicate, nonché usare tutte funzionalità di interazione.</p><p>Nell’ambiente di modifica Web, può modificare e salvare le cartelle di lavoro esistenti. Non può salvare nuove origini dati indipendenti dalle connessioni dati incorporate nelle cartelle di lavoro e non può connettersi a dati esterni o connessioni virtuali o creare nuove origini dati. Può eseguire flussi se dispone delle autorizzazioni <span class="uicontrol">Esegui flussi</span>. Non può modificare e salvare i flussi esistenti.</p><p>A questo ruolo sul sito può essere assegnato un profilo amministratore, che concede funzionalità amministrative specifiche senza accesso a tutto il contenuto.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Può esplorare e interagire con le viste pubblicate. Può sottoscriversi a contenuti, creare avvisi basati sui dati, collegarsi alle origini dati pubblicate di Tableau e aprire cartelle di lavoro nell’ambiente di creazione Web per query ad hoc, ma non può salvare il proprio lavoro. Non può connettersi a una connessione virtuale. Non può pubblicare né eseguire flussi di Tableau Prep, neanche se dispone delle autorizzazioni <span class="uicontrol">Esegui flussi</span>. Non può modificare e salvare i flussi esistenti.</p><p>A questo ruolo sul sito può essere assegnato un profilo amministratore, che concede funzionalità amministrative specifiche senza accesso a tutto il contenuto.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Ruoli del sito che utilizzano una licenza Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>Può visualizzare le viste pubblicate create da altri e utilizzare la maggior parte delle funzionalità di interazione. Può sottoscrivere viste e scaricarle come immagini o dati di riepilogo. Non può connettersi ai dati; creare, modificare o pubblicare contenuti; impostare avvisi basati sui dati. Non può ricevere l’assegnazione di un profilo amministratore.</p><p>Per un elenco di funzionalità specifiche, consulta la colonna <strong>Viewer</strong> nella matrice della <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/it-it/pricing/teams-orgs" target="_blank" title="Il collegamento apre la pagina con i prezzi delle licenze di Tableau in un’altra scheda del browser">pagina dei prezzi di Tableau</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Altri ruoli del sito</p></th></tr><tr><td><p>Senza licenza</p></td><td><p>Gli utenti senza licenza non possono accedere a <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o a <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. Agli utenti viene assegnato il ruolo Unlicensed nelle seguenti circostanze:</p><ul><li><p>Importi gli utenti da un file CSV e il loro livello di licenza è impostato su Unlicensed.</p></li><li><p>Il numero di licenze disponibili viene raggiunto quando aggiungi o importi utenti.</p></li><li><p>Rimuovi un utente proprietario di contenuti nel sito. L’utente rimane comunque proprietario dei contenuti, ma non potrà eseguire operazioni su di essi.</p></li><li><p>Un codice prodotto è scaduto. Consulta <a href="https://help.tableau.com/current/server-linux/it-it/license_refresh.htm" class="xref">Aggiornare la data di scadenza e gli attributi del codice prodotto</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Chi può pubblicare contenuti

I seguenti ruoli del sito corrispondono al livello indicato di accesso per la pubblicazione.

- Server Administrator (solo Tableau Server), Creator amministratore sito e Creator consentono la connessione e la pubblicazione senza limiti.
    
    È inclusa la connessione ai dati e la pubblicazione di nuovi flussi, nuove cartelle di lavoro e nuove origini dati da Tableau Desktop e dall’ambiente di modifica Web. I ruoli del sito consentono inoltre di modificare e salvare cartelle di lavoro pubblicate esistenti o di pubblicare aggiornamenti delle origini dati esistenti.
- I ruoli Explorer (autorizzato a pubblicare) ed Explorer amministratore sito presentano funzionalità di pubblicazione limitate, come descritto in [Funzionalità generali consentite per tutti i ruoli del sito](#site-role-capabilities-summary).
- Explorer, Viewer, Read Only e Unlicensed non consentono la pubblicazione.

## Ruoli del sito durante l’importazione e la sincronizzazione da Active Directory

Quando si importano utenti da una directory esterna come Active Directory, è possibile specificare il ruolo sul sito. Se un utente non è ancora membro di alcun sito nel server, viene aggiunto al sito con il ruolo assegnato. Quando sincronizzi i gruppi da una directory esterna, il ruolo sul sito viene applicato tramite l’impostazione Ruolo minimo del sito nella pagina Gruppi - Dettagli.

**Nota:** nel contesto della sincronizzazione di utenti e gruppi, Tableau Server configurato con un archivio identità LDAP è equivalente ad Active Directory. Le funzioni di sincronizzazione di Active Directory in Tableau Server funzionano perfettamente con le soluzioni directory LDAP correttamente configurate.

Se un utente esiste già in un sito di Tableau Server, il ruolo del sito assegnato durante l’importazione o la sincronizzazione viene applicato se fornisce all’utente più accesso in un sito. Importare o sincronizzare gli utenti o i gruppi di Active Directory può consentire di aumentare il ruolo del sito di un utente, non di diminuirlo.

Se un utente ha la possibilità di pubblicare, questa viene sempre mantenuta.

Nella seguente matrice sono indicate le regole applicate per i ruoli del sito al momento dell’importazione.

**Nota:** le intestazioni abbreviate nella riga **Importa ruolo del sito** indicano il ruolo del sito specificato per l’importazione. Le intestazioni delle colonne **Ruolo del sito corrente** indicano il ruolo del sito corrente dell’utente. I valori della tabella indicano il ruolo del sito risultante abbreviato.

- Amministratore del sito: SA
- Creator amministratore sito: SC
- Explorer amministratore sito: SE
- Creator: C
- Explorer: E
- Explorer (autorizzato a pubblicare): EP
- Viewer: V
- Unlicensed: U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Ruolo del sito corrente</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Importa ruolo del sito</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator amministratore sito</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Site Administrator&nbsp;Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (autorizzato a pubblicare)</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Senza licenza</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>