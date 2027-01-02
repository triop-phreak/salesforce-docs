---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83fa4755d5bac14e4b361417f3105685f793b1ba1da08385476f8515f20cae48
title: Funzioni utente
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c4d48d54bc4e19663877ddcc729bb8ca9d893c76676440676f6501f29e131f9
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Funzioni utente

Questo articola illustra le funzioni utente e i relativi utilizzi in Tableau. Mostra anche come creare un calcolo utente attraverso un esempio.

## Perché utilizzare le funzioni utente

È possibile utilizzare le funzioni utente per creare filtri utente o filtri di sicurezza a livello delle righe che influiscono sulle visualizzazioni pubblicate in Tableau Server o Tableau Cloud, in modo che solo certe persone possano vedere la tua visualizzazione.

Se, ad esempio, disponi di una visualizzazione che mostra le prestazioni delle vendite per ogni dipendente del tuo reparto pubblicate su Tableau Server o Tableau Cloud, potresti voler consentire solo ai dipendenti di vedere i propri dati relativi alle vendite quando accedono a tale visualizzazione.

In questo caso, puoi utilizzare la funzione ISMEMBEROF per creare un campo che restituisce vero se il nome utente della persona che ha effettuato l’accesso al server è membro di un gruppo specificato (sul server), ad esempio il gruppo "Manager". Quando filtri la vista utilizzando questo campo calcolato, solo una persona che fa parte di quel gruppo può visualizzare i dati.

Il calcolo in questo caso potrebbe presentarsi in questo modo:

ISMEMBEROF('Managers')

Nota: se il gruppo o i nomi utente contengono determinati caratteri non alfanumerici, devi utilizzare la codifica URL HTML per i caratteri speciali quando utilizzi le funzioni seguenti.

Alcuni caratteri speciali sono consentiti senza codifica URL HTML, ad esempio caratteri di sottolineatura, parentesi e punti esclamativi. `_ ( ) !` Molti altri caratteri devono essere codificati.

Ad esempio, è necessario scrivere la funzione `ISMEMBEROF("USERS+")` come `ISMEMBEROF("USERS%2B")` perché il simbolo "%2B" è la codifica URL HTML per il simbolo "+". Per informazioni sulla codifica URL HTML, consulta [HTML URL Encoding Reference](https://www.w3schools.com/tags/ref_urlencode.asp) nel sito Web per gli sviluppatori W3schools.

### Funzioni degli attributi utente per controllare e personalizzare l’accesso ai dati

Tra le funzioni utente in Tableau, è possibile utilizzare un sottoinsieme di funzioni, note come funzioni degli attributi utente, per nascondere o visualizzare i dati in base a chi accede ai contenuti. Per poter utilizzare le funzioni degli attributi utente, gli attributi utente devono essere passati a Tableau in fase di esecuzione nell’ambito del flusso di lavoro di autenticazione.

Considerazioni sull’authoring:

- Le funzioni degli attributi utente possono essere incluse nei contenuti di cui viene eseguito l’authoring in Tableau Desktop, Tableau Cloud o Tableau Server.
- Le funzioni degli attributi utente nei contenuti a cui si accede tramite workflow Single Sign-On (SSO) OIDC o SAML sono supportate solo su Tableau Cloud e Tableau Server.
- L’anteprima del contenuto con queste funzioni non è disponibile durante l’authoring in Tableau Desktop Tableau Cloud o Tableau Server. Le funzioni degli attributi utente restituiranno valori NULL o FALSE. Per assicurarti che le funzioni degli attributi utente funzionino come previsto, ti consigliamo di esaminare i contenuti dopo che sono stati resi disponibili. Per maggiori informazioni sui workflow che includono queste funzioni utente, consulta la Guida dell’[API di incorporamento di Tableau versione 3](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html), gli argomenti su [OIDC](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm#user_attributes) o [SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#user_attributes) in Tableau Cloud oppure gli argomenti su [OIDC](https://help.tableau.com/current/server/it-it/openid_auth_requirements.htm#user_attributes) o [SAML](https://help.tableau.com/current/server/it-it/config_saml.htm#user_attributes) in Tableau Server.
- Le funzioni degli attributi utente non possono essere utilizzate in flussi di lavoro che si basano su Tableau Bridge.

#### Flusso di lavoro 1: flussi di lavoro di incorporamento (JWT con app connesse di Tableau o token di accesso unificato)

Le funzioni degli attributi utente (USERATTRIBUTE e USERATTRIBUTEINCLUDES) nel contenuto incorporato possono essere abilitate attributi utente passati in un token Web JSON (JWT) utilizzando:

- [App connesse di Tableau](https://help.tableau.com/current/online/it-it/connected_apps.htm) in Tableau Cloud
- [App connesse di Tableau](https://help.tableau.com/current/online/it-it/connected_apps.htm) in Tableau Server 2025.1 e versioni successive
- [Token di accesso unificati](https://help.tableau.com/current/api/cloud-manager/it-it/docs/unified_access_tokens.html) in Tableau Cloud a partire da dicembre 2025

Quando gli attributi utente vengono trasmessi dai token Web JSON (JWT), il contenuto incorporato creato con queste funzioni può controllare e personalizzare i dati visualizzati agli utenti.

**Note:**

- Consulta la Guida dell’[API di incorporamento di Tableau versione 3](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html#known-issues) per informazioni sui _problemi noti_ e sulle _limitazioni_ che potrebbero interessare il tuo flusso di lavoro.
- Affinché l’attributo utente funzioni:
    
    - In Tableau Cloud l’amministratore del sito deve 1) abilitare l’impostazione Controlla accesso utente nei workflow di autenticazione, 2) configurare l’app connessa o il token di accesso unificato con i valori di attestazione degli attributi utente nel token JWT, mentre 3) l’autore dei contenuti deve creare una funzione degli attributi utente (USERATTRIBUTE o USERATTRIBUTEINCLUDES).
    - In Tableau Server l’amministratore del server deve 1) abilitare la funzionalità degli attributi utente tramite il metodo [Aggiorna sito](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#update_site) utilizzando l’API REST di Tableau e facoltativamente abilitare l’opzione [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm#uaf) di TSM, 2) configurare l’app connessa con i valori di attestazione degli attributi utente nel token JWT, mentre 3) l’autore dei contenuti deve creare una [funzione degli attributi utente](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm#user_attributes).
        
        Per maggiori informazioni, consulta l’argomento relativo a come [personalizzare e controllare l’accesso ai dati utilizzando gli attributi utente](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_user_attributes.html) nella Guida dell’API di incorporamento di Tableau versione 3.

#### Workflow 2: workflow per i contenuti con accesso diretto a SAML o OIDC

Oltre al workflow di incorporamento descritto in precedenza, la funzionalità delle funzioni degli attributi utente verrà estesa ad altri workflow di incorporamento e non di incorporamento. Le funzioni degli attributi utente nei contenuti possono essere abilitate tramite attributi utente trasmessi in attestazioni OIDC o asserzioni SAML acquisite quando l’utente esegue l’accesso per accedere ai contenuti, se è configurato per accedere tramite Single Sign-On OIDC o SAML. Quando gli attributi vengono trasmessi dalle attestazioni o dalle asserzioni, i contenuti creati con queste funzioni (USERATTRIBUTE e USERATTRIBUTEINCLUDES) possono controllare e personalizzare i dati visualizzati agli utenti.

**Note:**

- Consulta gli argomenti su [OIDC](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm#user_attributes_known_issues) o [SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#user_attributes_known_issues) in Tableau Cloud oppure gli argomenti su [OIDC](https://help.tableau.com/current/server/it-it/openid_auth_requirements.htm#user_attributes) o [SAML](https://help.tableau.com/current/server/it-it/config_saml.htm#user_attributes) in Tableau Server (a partire da Tableau Server 2026.2) per informazioni sui problemi noti e sulle limitazioni che potrebbero influire sul tuo workflow.
- Per il corretto funzionamento dell’attributo utente, l’amministratore deve includere gli attributi utente nelle attestazioni OIDC o nelle asserzioni SAML e l’autore dei contenuti deve creare una funzione degli attributi utente (USERATTRIBUTE o USERATTRIBUTEINCLUDES).

## Funzioni utente disponibili in Tableau

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>FULLNAME( )</code></td></tr><tr><td>Output</td><td>Stringa</td></tr><tr><td>Definizione</td><td><p>Restituisce il nome completo dell’utente corrente.</p></td></tr><tr><td>Esempio</td><td><pre>FULLNAME( )</pre><p>Restituisce il nome completo dell’utente che ha effettuato l’accesso, ad esempio “Hamlin Myrer”.</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>Se il responsabile “Hamlin Myrer” ha effettuato l’accesso, in questo esempio viene restituito TRUE solo se nel campo Responsabile nella vista è specificato “Hamlin Myrer”.</p></td></tr><tr><td>Note</td><td><p>Questa funzione controlla:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;il nome completo dell’utente che ha effettuato l’accesso</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: il nome completo locale o di rete dell’utente</li></ul><p><b>Filtri utente</b></p><p>Se utilizzato come filtro, un campo calcolato come <code>[Username field] = FULLNAME( )</code> può essere utilizzato per creare un filtro utente che mostra solo i dati rilevanti per la persona che ha effettuato l’accesso al server.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Output</td><td>Booleano</td></tr><tr><td>Definizione</td><td><p>Restituisce <code>TRUE</code> se il nome completo dell’utente corrente corrisponde al nome completo specificato o <code>FALSE</code> se non corrisponde.</p></td></tr><tr><td>Esempio</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Note</td><td><p>L’argomento <code>&lt;"User Full Name"&gt;</code> deve essere una stringa letterale, non un campo.</p><p>Questa funzione controlla:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;il nome completo dell’utente che ha effettuato l’accesso</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: il nome completo locale o di rete dell’utente</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Output</td><td>Booleano o Null</td></tr><tr><td>Definizione</td><td><p>Restituisce <code>TRUE</code> se la persona che attualmente utilizza Tableau è un membro di un gruppo che corrisponde alla stringa specificata, <code>FALSE</code> se non è un membro, e <code>NULL</code> se non ha effettuato l’accesso.</p></td></tr><tr><td>Esempio</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Note</td><td><p>L’argomento <code>&lt;"Group Full Name"&gt;</code> deve essere una stringa letterale, non un campo.</p><p>Se l’utente ha effettuato l’accesso a <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> o <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>, l’appartenenza al gruppo è determinata dai gruppi Tableau. La funzione restituirà TRUE se la stringa data è “Tutti gli utenti”</p><p>La funzione <code>ISMEMBEROF( )</code> accetta anche i domini Active Directory. Il dominio Active Directory deve essere dichiarato nel calcolo con il nome del gruppo.</p><p>Se viene apportata una modifica all’appartenenza al gruppo di un utente, la modifica nei dati basati sull’appartenenza al gruppo si riflette in una cartella di lavoro o in una vista con una nuova sessione. La sessione esistente rifletterà i dati non aggiornati.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Output</td><td>Booleano</td></tr><tr><td>Definizione</td><td>Restituisce <code>TRUE</code> se il nome dell’utente corrente corrisponde al nome utente specificato o <code>FALSE</code> se non corrisponde.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Note</td><td><p>L’argomento <code>&lt;"username"&gt;</code> deve essere una stringa letterale, non un campo.</p><p>Questa funzione controlla:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;il nome utente dell’utente che ha effettuato l’accesso</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: il nome utente locale o di rete dell’utente</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Output</td><td>Stringa</td></tr><tr><td>Definizione</td><td>Restituisce il dominio dell’utente corrente.</td></tr><tr><td>Note</td><td><p>Questa funzione controlla:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;il dominio dell’utente che ha effettuato l’accesso</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: il dominio locale se l’utente appartiene a un dominio</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>USERNAME( )</code></td></tr><tr><td>Output</td><td>Stringa</td></tr><tr><td>Definizione</td><td>Restituisce il nome utente dell’utente corrente.</td></tr><tr><td>Esempio</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Restituisce il nome dell’utente che ha effettuato l’accesso, ad esempio “hmyrer”.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Se il responsabile “hmyrer” ha effettuato l’accesso, in questo esempio viene restituito TRUE solo se nel campo Responsabile nella vista è specificato “hmyrer”.</p></td></tr><tr><td>Note</td><td><p>Questa funzione controlla:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;il nome utente dell’utente che ha effettuato l’accesso</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: il nome utente locale o di rete dell’utente</li></ul><p><b>Filtri utente</b></p><p>Se utilizzato come filtro, un campo calcolato come <code>[Username field] = USERNAME( )</code> può essere utilizzato per creare un filtro utente che mostra solo i dati rilevanti per la persona che ha effettuato l’accesso al server.</p></td></tr></tbody></table>

### USERATTRIBUTE

**Nota**: prima di utilizzare questa funzione, consulta [Funzioni degli attributi utente per controllare e personalizzare l’accesso ai dati](#user_attributes). Per maggiori informazioni, a seconda del flusso di lavoro, consulta [Autenticazioni e viste incorporate](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_auth.html) nella Guida dell’API di incorporamento v3, gli argomenti [OIDC](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm#user_attributes) o [SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#user_attributes) di Tableau Cloud oppure gli argomenti [OIDC](https://help.tableau.com/current/server/it-it/openid_auth_requirements.htm#user_attributes) o [SAML](https://help.tableau.com/current/server/it-it/config_saml.htm#user_attributes) di Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>Output</td><td>Stringa o Null</td></tr><tr><td>Definizione</td><td><p>Se <code>&lt;'attribute_name'&gt;</code> fa parte della risposta JWT (tramite app connesse, UAT, attestazione OIDC) o XML SAML passata a Tableau, il calcolo restituisce il primo valore di <code>&lt;'attribute_name'&gt;</code>.</p><p>Restituisce NULL se <code>&lt;'attribute_name'&gt;</code> non esiste.</p></td></tr><tr><td>Esempio</td><td><p>Supponiamo che “Region” sia l’attributo utente incluso nella risposta JWT o SAML e passato a Tableau.</p><p>In qualità di autore della cartella di lavoro, puoi configurare la tua visualizzazione per filtrare i dati in base a una regione specifica. In tale filtro, puoi fare riferimento al seguente calcolo.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>Quando User2 della regione occidentale visualizza la visualizzazione incorporata, Tableau mostra i dati appropriati solo per la regione occidentale.</p></td></tr><tr><td>Note</td><td>Puoi usare la funzione <code>USERATTRIBUTEINCLUDES</code> se prevedi che <code>&lt;'attribute_name'&gt;</code> restituisca più valori.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**Nota**: prima di utilizzare questa funzione, consulta [Funzioni degli attributi utente per controllare e personalizzare l’accesso ai dati](#user_attributes). Per maggiori informazioni, a seconda del flusso di lavoro, consulta [Autenticazioni e viste incorporate](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_auth.html) nella Guida dell'API di incorporamento v3, gli argomenti [OIDC](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm#user_attributes) o [SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#user_attributes) di Tableau Cloud oppure gli argomenti [OIDC](https://help.tableau.com/current/server/it-it/openid_auth_requirements.htm#user_attributes) o [SAML](https://help.tableau.com/current/server/it-it/config_saml.htm#user_attributes) di Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintassi</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>Output</td><td>Booleano</td></tr><tr><td>Definizione</td><td><p>Restituisce <code>TRUE</code> se si verificano entrambe le seguenti condizioni:</p><ul><li><code>&lt;'attribute_name'&gt;</code> fa parte della risposta JWT (tramite app connessa, UAT, attestazione OIDC) o XML SAML passata a Tableau</li><li>uno dei valori <code>&lt;'attribute_name'&gt;</code> è uguale a <code>&lt;'expected_value'&gt;</code>.</li></ul><p>In caso contrario, restituisce <code>FALSE</code>.</p></td></tr><tr><td>Esempio</td><td><p>Supponiamo che “Region” sia l’attributo utente incluso nella risposta JWT o SAML e passato a Tableau.</p><p>In qualità di autore della cartella di lavoro, puoi configurare la tua visualizzazione per filtrare i dati in base a una regione specifica. In tale filtro, puoi fare riferimento al seguente calcolo.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>Se User2 della regione occidentale accede alla visualizzazione incorporata, Tableau controlla se l’attributo utente Region corrisponde a uno dei valori del campo [Region]. Se è true, la visualizzazione mostra i dati appropriati.</p><p>Quando User3 della regione settentrionale accede alla stessa visualizzazione, non potrà visualizzare alcun dato perché non c’è corrispondenza con i valori del campo [Region].</p></td></tr></tbody></table>

## Creare un calcolo utente

I calcoli utente funzionano direttamente con gli utenti e i gruppi impostati in Tableau Server o Tableau Cloud. Puoi creare calcoli utente da utilizzare come filtri per consentire agli utenti di visualizzare solo i dati pertinenti.

Se, ad esempio, disponi di una visualizzazione con mappa simile a quella seguente, che mostra i dati relativi alle vendite per 48 stati degli Stati Uniti, puoi creare un calcolo utente per mostrare solo le parti della mappa pertinenti a ogni utente, ad esempio i dati pertinenti per un manager regionale rispetto a un manager nazionale (un manager nazionale dovrebbe essere in grado di visualizzare i dati per l’intero paese, mentre un manager regionale dovrebbe essere in grado di visualizzare i dati solo per la regione che gestisce).

Quando il manager nazionale effettua l’accesso, vede la seguente visualizzazione:

![Mappa colorata degli Stati Uniti con le vendite totali per regione.](/tableau/current/it-it/pro/desktop/it-it/Img/userfunctions1.png)

Quando il manager della regione occidentale effettua l’accesso, vede le vendite solo per la sua regione:

![Mappa con diversi colori della zona occidentale degli Stati Uniti, in cui la California si distingue per il volume di vendite più elevato.](/tableau/current/it-it/pro/desktop/it-it/Img/userfunctions2.png)

Per creare una funzione utente che funzioni in modo analogo a questo esempio, segui i passaggi seguenti.

### Prima di iniziare

Per seguire questo esempio, devi avere accesso a Tableau Server o Tableau Cloud. Devi inoltre essere un Server o un Amministratore del sito.

### Fase 1. Creare gli utenti e i gruppi

1. Accedi a Tableau Server o Tableau Cloud.
2. In Tableau Server o Tableau Cloud, aggiungi gli utenti seguenti:
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    Per maggiori informazioni, consulta [Aggiungere utenti a un sito](http://onlinehelp.tableau.com/current/server/it-it/sites_addusers.htm) nella Guida di Tableau Server.
3. Crea un nuovo gruppo denominato **Manager nazionali**.
    
    Per maggiori informazioni, consulta [Aggiungere un gruppo locale](http://onlinehelp.tableau.com/current/server/it-it/groups_create_local.htm) nella Guida di Tableau Server.
4. Aggiungiti al gruppo Manager nazionali.
    
    Per maggiori informazioni, consulta [Aggiungere utenti a un gruppo](http://onlinehelp.tableau.com/current/server/it-it/users_add_group.htm) nella Guida di Tableau Server.

### Fase 2. Creare la visualizzazione

1. Apri Tableau Desktop e connettiti all’origine dati **Sample - Superstore**, fornita con Tableau.
2. Nell’angolo inferiore sinistro dell’area di lavoro, fai clic sulla scheda Origine dati.
3. Sulla pagina Origine dati, dal riquadro Connessioni a sinistra, trascina il foglio Persone nell’area di join.
4. Fai clic sull’icona di join e seleziona Sinistra.
    
    ![Creare un join a sinistra.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions1.gif)
5. Passa a un nuovo foglio di lavoro.
6. Nel riquadro **Dati**, in Dimensioni, fai doppio clic su Stato.
    
    Si genera una vista mappa.
7. Dal riquadro **Dati**, in Misure, trascina Vendite su Colore nella scheda Indicatori.
8. Sullo spazio Colonne, seleziona il campo Longitudine e tieni premuto Control (Comando su Mac) sulla tastiera per copiarlo. Trascina la copia a destra dell’originale sullo spazio Colonne.
    
    ![Creare una mappa a doppio asse in Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions2.gif)
9. Sulla scheda Indicatori, fai clic sulla seconda scheda **Longitudine** (in basso).
10. Dal riquadro **Dati**, trascina Regione su Colore sulla scheda Indicatori.
    
    La vista mappa a destra viene aggiornata con nuovi colori.
    
    ![Vista mappa con la nuova tavolozza applicata.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions3.png)
11. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona **Mappa**.
    
    ![Scheda Indicatori con l’opzione Mappa selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions4.png)
12. Sulla scheda Indicatori, fai clic su **Colore** e, sotto Opacità, imposta il dispositivo di scorrimento su 50%.
13. Sulla scheda Indicatori, fai clic sulla prima scheda **Longitudine**.
14. Sulla scheda Indicatori, fai clic su Colore \> Modifica colori, quindi seleziona **Grigio** dall’elenco a discesa della palette dei colori.
    
    Si aggiorna la vista mappa sulla sinistra.
    
    ![Vista mappa con la nuova tavolozza applicata.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions5.png)
15. Sullo spazio Colonne, fai clic con il pulsante destro del mouse sul campo **Longitudine** a destra e seleziona Doppio asse.
    
    ![Menu Colonne con l’opzione Doppio asse selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions7.png)

La mappa si presenta così:

![Vista mappa con le nuove colonne applicate.](/tableau/current/it-it/pro/desktop/it-it/Img/user_functions6.png)

### Fase 3. Creare il calcolo utente

1. Seleziona Analisi > Crea campo calcolato.
2. Nell’editor di calcolo che si apre, esegui le seguenti operazioni:

- Denomina il campo calcolato Filtro utente.
- Immetti la seguente formula:
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    Questo calcolo controlla se una persona è inclusa nel campo Regione (persone) o se è inclusa nel gruppo Manager nazionali. In caso affermativo, restituisce vero.
- Al termine, fai clic su OK.

Visualizzerai il nuovo calcolo utente sotto Dimensioni nel riquadro Dati. Proprio come gli altri campi, puoi utilizzarlo in una o più visualizzazioni.

### Fase 4. Aggiungere il calcolo utente allo spazio Filtri

1. Dal riquadro Dati, sotto Dimensioni, trascina Filtro utente sullo spazio Righe.
2. Nella finestra di dialogo Filtro che si apre, seleziona Vero, quindi fai clic su OK.
    
    **Nota**: se non hai effettuato l’accesso a Tableau Server o Tableau Cloud, l’opzione Vero non è visibile. In Tableau Desktop, accedi a Tableau Server o Tableau Cloud per selezionarlo. Per maggiori informazioni, consulta [Accedere a Tableau Server o Tableau Cloud da Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm).

### Fase 5. Testare il calcolo

1. In Tableau Desktop, nell’angolo in basso a destra dell’area di lavoro, fai clic sul menu a discesa Filtra per utente e cambia l’utente scegliendo Sadie Pawthorne.
    
    La mappa viene aggiornata per mostrare solo la regione ovest degli Stati Uniti in quanto Sadie è assegnata alla regione ovest nel foglio Persone.
2. Seleziona di nuovo il menu a discesa Filtra per utente e cambia l’utente scegliendo Roxanne Rodriguez.
    
    La mappa viene aggiornata per mostrare solo la regione centrale degli Stati Uniti in quanto Roxanne è assegnata alla regione centrale nel foglio Persone.
3. Seleziona di nuovo il menu a discesa Filtra per utente e cambia l’utente scegliendo Chuck Magee.
    
    La mappa viene aggiornata per mostrare solo la regione est degli Stati Uniti in quanto Chuck è assegnato alla regione est nel foglio Persone.
4. Seleziona di nuovo il menu a discesa Filtra per utente e cambia l’utente scegliendo Fred Suzuki.
    
    La mappa viene aggiornata per mostrare solo la regione sud degli Stati Uniti in quanto Fred è assegnato alla regione del sud nel foglio Persone.
5. Seleziona il menu a discesa Filtra per utente un’altra volta e cambia l’utente scegliendo di nuovo te.
    
    La mappa viene aggiornata per mostrare tutti i dati perché tu fai parte del gruppo Manager nazionali sul server.

Questo comportamento si ripete se pubblichi la vista su Tableau Server o Tableau Cloud. Gli utenti non elencati nel gruppo Manager nazionali o nel foglio Persone nell’origine dati Sample - Superstore vedono solo una pagina vuota.

## Vedi anche

[Funzioni in Tableau](https://help.tableau.com/current/pro/desktop/it-it/functions.htm)

[Funzioni di Tableau (per categoria)](https://help.tableau.com/current/pro/desktop/it-it/functions_all_categories.htm)

[Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/pro/desktop/it-it/functions_all_alphabetical.htm)