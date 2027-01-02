---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 810b3a5bf728dbc5ace373c1e1470ed53fba62bdcd9b0f358f048bc7925c3c01
title: Configurare TLS su Gateway indipendente
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_tsig_configure_tls.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_tsig_configure_tls.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a49b43ba2ae5363a6d6221c8815b66f3af825816a05a0cf6e0fc68dbe2f5f4c
description: Configure TLS on Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Configurare TLS su Gateway indipendente

Il supporto TLS per Gateway indipendente è in Tableau Server 2022.1.2 e versioni successive.

Sia Tableau Server sia Gateway indipendente Tableau Server utilizzano il modulo SSL (mod\_ssl) creato con OpenSSL per implementare le funzionalità Transport Layer Security (TLS).

A causa della sua complessità e della natura sensibile alla sicurezza, consigliamo che la configurazione TLS sia pianificata e implementata da un professionista IT che abbia familiarità con TLS su Apache httpd.

In molti casi utilizziamo "SSL" nei nomi delle cose per la compatibilità con le proprietà o i concetti di configurazione httpd di TSM o Apache esistenti. "SSL" si riferisce in realtà a versioni di protocollo ora considerate insicure e obsolete. Tuttavia, il nome legacy persiste e viene spesso utilizzato convenzionalmente in modo intercambiabile con TLS. Tableau Server e Gateway indipendente non supportano i protocolli dell’era SSL.

**Importante:** a partire dalla versione 2025.2 (Tableau Desktop), dalla versione 2025.3 (Tableau Server) e da giugno 2025 (Tableau Cloud), Tableau utilizza OpenSSL 3.4.x e la sicurezza di livello 2.La sicurezza di livello 2 richiede chiavi di 2048 bit o più.Tutte le chiavi di sicurezza di livello 1 esistenti non funzioneranno più e dovrai generare e distribuire una nuova coppia di chiavi.Se hai generato chiavi con lunghezza di almeno 2048 bit come consigliato, non è necessaria alcuna azione.Per maggiori informazioni, consulta [Generare un file chiave](https://help.tableau.com/current/server-linux/it-it/ssl_cert_create.htm#generate-key).

## Esempio di configurazione TLS

Per un esempio di configurazione TLS end-to-end, consulta [Configurare SSL/TLS dal servizio di bilanciamento del carico a Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/it-it/edg_part6.htm#configure-ssltls-from-load-balancer-to-tableau-server) nella Guida alla distribuzione aziendale per le organizzazioni di grandi dimensioni. L’argomento illustra un esempio dettagliato relativo alla configurazione di TLS in Tableau Server su Linux in una distribuzione AWS. Sebbene l’esempio descriva il processo per Linux, l’esempio di configurazione è utile anche per Tableau Server su Windows.

## Panoramica della configurazione TLS

Puoi configurare TLS per HTTPS su una qualsiasi delle seguenti sezioni del percorso da Internet a Tableau Server:

- Dalla rete esterna (bilanciamento del carico Internet o front-end) a Gateway indipendente
- Da Gateway indipendente a Tableau Server
- Per il processo di pulizia da Tableau Server a Gateway indipendente

Questo argomento fornisce le procedure per configurare ciascuno di questi hop.

Dovrai apportare delle modifiche alla configurazione dei computer di Gateway indipendente e al cluster di Tableau Server.

### Requisiti e considerazioni per il certificato

I requisiti del certificato per Gateway indipendente sono gli stessi specificati per "SSL esterno" di Tableau Server. Consulta [Requisiti del certificato SSL](https://help.tableau.com/current/server-linux/it-it/ssl_config.htm#cert-req).

Altre considerazioni:

- Per semplificare la gestione e la distribuzione dei certificati e come procedura consigliata per la sicurezza, consigliamo di utilizzare i certificati generati da una delle principali autorità di certificazione (CA) di terze parti affidabili. In alternativa, puoi generare certificati autofirmati o utilizzare i certificati di un’infrastruttura a chiave pubblica per TLS. In questo caso, presta attenzione alle opzioni di configurazione per l’attendibilità dei certificati CA e per la convalida dei certificati.
- Se l’implementazione richiede l’uso di un file della catena di certificati, consulta l’articolo della Knowledge Base [Configurare TLS su gateway indipendente quando si usa un certificato con una catena di certificati](https://kb.tableau.com/articles/HowTo/configure-tls-on-independent-gateway-when-using-intermediate-certificate?lang=it-it).
- Se stai eseguendo più istanze di Gateway indipendente devi distribuire i certificati a ciascun computer nella stessa posizione (percorso del file).
- Se stai eseguendo una distribuzione di Tableau Server con più di un nodo, i certificati che carichi con i comandi TSM vengono distribuiti automaticamente tra i nodi. Esegui tutti i comandi TSM sul nodo iniziale.

## Configurazioni TLS globali

Le seguenti configurazioni sono globali. Le opzioni di configurazione seguenti si riferiscono alle chiavi di configurazione che devono essere impostate con il comando `tsm configuration set`. I comandi devono includere l’opzione `--force-keys`.

È improbabile che tu debba cambiare tali valori.

Tieni presente che ogni coppia di chiavi condivide lo stesso formato di denominazione, dove la stringa `tsig` imposta il valore per Gateway indipendente. La chiave che _non_ include la stringa `tsig` imposta il valore per il processo del gateway nel cluster di Tableau Server.

Se non imposti un valore per la chiave `tsig`, verrà utilizzato il valore predefinito del gateway di Tableau Server.

`gateway.tsig.httpd.socache` oppure `gateway.httpd.socache`

Per impostazione predefinita: `shmcb`

Valore alternativo: `dbm`

Il tipo di archiviazione della cache di sessione SSL tra i processi. Per maggiori informazioni sui tipi di archiviazione shmcb e dbm, consulta [SSLSessionCache Directive](https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslsessioncache) sul sito web di Apache.

`gateway.tsig.httpd.shmcb.size` oppure `gateway.httpd.shmcb.size`

Per impostazione predefinita: `2048000`

Quantità di memoria, in byte, da utilizzare per il buffer circolare durante l’utilizzo del tipo di archiviazione `shmcb`.

**Nota**: un’altra chiave globale è `gateway.tsig.ssl.key.passphrase.dialog`. Se applicabile, esiste una sola configurazione per `gateway.tsig.ssl.key.passphrase.dialog`. Per progettazione, raccoglie le passphrase per tutti i file di chiavi private crittografate nella configurazione. Le sezioni applicabili più avanti in questo argomento descrivono l’uso di questa chiave.

## Dal TLS esterno a Gateway indipendente

Il processo di configurazione delle connessioni esterne per terminare TLS sui server di Gateway indipendente è concettualmente simile alla configurazione di "SSL esterno" per un cluster di Tableau Server. La meccanica è diversa. TSM non distribuisce automaticamente il certificato e il materiale delle chiavi ai nodi di Gateway indipendente. Inoltre Gateway indipendente non fornisce automaticamente un modo per fornire la passphrase della chiave TLS opzionale all’avvio.

Le fasi seguenti descrivono come configurare TLS da un’origine esterna ai computer di Gateway indipendente.

### Fase 1: distribuire i file ai computer di Gateway indipendente

1. Colloca i certificati e i file correlati in una posizione e con autorizzazioni che consentano al servizio Gateway indipendente (tsig-httpd) di leggerli. È consigliabile limitare l’accesso ai file chiave in modo che solo il servizio Gateway indipendente possa leggerli.
2. Colloca tutti i file, i certificati e le chiavi esattamente nelle stesse posizioni in tutti i computer di Gateway indipendente. Posiziona i file al di fuori dei percorsi TSIG\_INSTALL e TSIG\_DATA in modo che non vengano rimossi se reinstalli o aggiorni Gateway indipendente.

### Fase 2: aggiornare le variabili di ambiente nei computer di Gateway indipendente

In ciascun computer di Gateway indipendente, imposta le variabili di ambiente `TSIG_PORT` e `TSIG_PROTOCOL` rispettivamente su `443` (per convenzione, ma è supportato qualsiasi numero di porta TCP non utilizzato) e `https`.

Modifica questi valori aggiornando le variabili di ambiente `TSIG_PORT` e `TSIG_PROTOCOL` in`environment.bash`.

Per impostazione predefinita, `environment.bash` si trova in `/etc/opt/tableau/tableau_tsig`.

Dopo aver aggiornato il file, è necessario riavviare tsig-httpd:

sudo su - tableau-tsig
systemctl --user restart tsig-httpd
exit

### Fase 3: impostare le proprietà di configurazione TLS su Tableau Server

La maggior parte delle chiavi di configurazione TSM nella tabella seguente derivano dalle direttive httpd di Apache. Pertanto i valori di configurazione per queste chiavi di configurazione TSM vengono mappati direttamente ai valori validi per la corrispondente direttiva Apache. I collegamenti alle direttive corrispondenti sono inclusi nella tabella seguente.

In alcuni casi, se non è impostata una chiave particolare, la configurazione utilizzerà le configurazioni di fallback. Queste sono indicate nella tabella seguente.

Le opzioni di configurazione nella tabella seguente si riferiscono alle chiavi di configurazione che è necessario impostare con il comando `tsm configuration set`. Tutti i comandi devono includere l’opzione `--force-keys`. Ad esempio:

tsm configuration set -k gateway.tsig.ssl.enabled -v true --force-keys

Dopo aver impostato le chiavi di configurazione devi eseguire `tsm pending-changes apply`.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 40%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Proprietà di configurazione</th><th>Descrizione</th><th>Direttiva Apache corrispondente</th></tr><tr><td>gateway.tsig.ssl.enabled</td><td><p>Obbligatorio.</p><p>Abilita TLS. Deve essere impostata su <code>true</code>.</p></td><td>Non applicabile</td></tr><tr><td>gateway.tsig.ssl.cert.nome_file</td><td><p>Obbligatorio.</p><p>Percorso + nome del file del certificato per Gateway indipendente. Ad esempio, <code>/etc/ssl/certs/tsig-ssl.crt</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcacertificatefile" target="_blank">SSLCertificateFile</a></td></tr><tr><td>gateway.tsig.ssl.key.nome_file</td><td><p>Obbligatorio.</p><p>Percorso + nome del file della chiave del certificato per Gateway indipendente. Ad esempio, <code>/etc/ssl/keys/tsig-ssl.key</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcertificatekeyfile" target="_blank">SSLCertificateKeyFile</a></td></tr><tr><td>gateway.tsig.ssl.key.passphrase.dialog</td><td>Se la tua chiave richiede una passphrase, devi configurare questa chiave con la stringa corretta prevista dalla direttiva Apache httpd SSLPassPhraseDialog. Non inserire la passphrase letterale per questa chiave. Per informazioni su come configurare la chiave, consulta la documentazione di Apache.<br>Questa configurazione è globale per Gateway indipendente.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslpassphrasedialog" target="_blank">SSLPassPhraseDialog</a></td></tr><tr><td><p>gateway.tsig.ssl.protocols</p><p>Fallback: ssl.protocols</p></td><td>Specifica le versioni supportate di SSL/TLS. Per maggiori informazioni sulla configurazione predefinita, consulta <a href="https://help.tableau.com/current/server-linux/it-it/security_harden.htm" class="xref">Checklist per il miglioramento della sicurezza</a>.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslprotocol" target="_blank">SSLProtocols</a></td></tr><tr><td><p>gateway.tsig.ssl.ciphersuite</p><p>Fallback:&nbsp;ssl.ciphersuite</p></td><td>Specifica i codici che il client può negoziare per la connessione SSL.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslciphersuite" target="_blank">SSLCipherSuite</a></td></tr><tr><td>gateway.tsig.ssl.client_certificate_login.required</td><td><p>Imposta questo valore su <code>true</code> per abilitare il TLS reciproco su questa connessione.</p><p>Devi anche impostare la proprietà <code>gateway.tsig.ssl.cacert.file</code> come di seguito specificato.</p></td><td>Non applicabile</td></tr><tr><td>gateway.tsig.ssl.cacert.file</td><td>Specifica il file contenente i certificati CA concatenati per il processo di autenticazione del client.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcacertificatefile" target="_blank">SSLCACertificateFile</a></td></tr><tr><td>gateway.tsig.ssl.revocation.file</td><td>Specifica il file contenente gli elenchi di revoche CA concatenati per i client che si connettono a Gateway indipendente.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcarevocationfile" target="_blank">SSLCARevocationFile</a></td></tr><tr><td>gateway.tsig.ssl.redirect</td><td><p>Quando Gateway indipendente è stato configurato per TLS, questa opzione forza il reindirizzamento delle richieste del client dalla porta 80 (predefinita) a TLS.</p><p>Per impostazione predefinita: <code>true</code>.</p></td><td>Non applicabile</td></tr><tr><td>gateway.tsig.ssl.redirect_from_port</td><td><p>Quando <code>gateway.tsig.ssl.redirect</code> è impostato su <code>true</code>, questa opzione consente di specificare la porta da cui viene reindirizzato il traffico.</p><p>Per impostazione predefinita: <code>80</code>.</p></td><td>Non applicabile</td></tr></tbody></table>

## Da Gateway indipendente a Tableau Server

Questa sezione descrive come crittografare la connessione tra Gateway indipendente e Tableau Server.

### Fase 1: configurare e abilitare TLS su Tableau Server

Consulta [Configurare SSL per il traffico HTTP esterno da e verso Tableau Server](https://help.tableau.com/current/server-linux/it-it/ssl_config.htm).

Tieni presente che "SSL" è in realtà un’implementazione TLS e che "esterno" si riferisce a una connessione esterna a Tableau Server. In questo scenario, Gateway indipendente è la connessione "esterna".

Ti consigliamo di abilitare e verificare che i client possano connettersi con TLS direttamente a Tableau Server prima di configurare Gateway indipendente.

### Fase 2: distribuire i file del certificato sui computer di Gateway indipendente

Sarà necessario distribuire i file del certificato sui computer di Gateway indipendente se si verifica una delle seguenti condizioni:

- Stai utilizzando certificati autofirmati o PKI per i certificati TLS nella distribuzione di Tableau Server.
- Stai abilitando il TLS reciproco sulla connessione da Gateway indipendente a Tableau Server.

Come per tutti i file relativi a TLS sui computer di Gateway indipendente, è necessario inserire i file negli stessi percorsi su ciascun computer. Anche tutti i nomi dei file condivisi TLS devono essere gli stessi.

### Fase 3: impostare le proprietà di configurazione TLS su Tableau Server

La maggior parte delle chiavi di configurazione TSM nella tabella seguente derivano dalle direttive httpd di Apache. Pertanto i valori di configurazione per queste chiavi di configurazione TSM vengono mappati direttamente ai valori validi per la corrispondente direttiva Apache. I collegamenti alle direttive corrispondenti sono inclusi nella tabella seguente.

In alcuni casi, se non è impostata una chiave particolare, la configurazione utilizzerà le configurazioni di fallback. Queste sono indicate nella tabella seguente.

Le opzioni di configurazione nella tabella seguente si riferiscono alle chiavi di configurazione che è necessario impostare con il comando `tsm configuration set`. Tutti i comandi devono includere l’opzione `--force-keys`. Ad esempio:

tsm configuration set -k gateway.tsig.ssl.enabled -v true --force-keys

Dopo aver impostato le chiavi di configurazione devi eseguire `tsm pending-changes apply`.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 40%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Proprietà di configurazione</th><th>Descrizione</th><th>Direttiva Apache corrispondente</th></tr><tr><td><p>gateway.tsig.ssl.proxy.cacertificatefile</p></td><td>Se la tua organizzazione utilizza un certificato TLS autofirmato o generato da PKI per Tableau Server, devi specificare un percorso per il file del certificato CA radice. Il file del certificato CA radice deve essere archiviato nei computer di Gateway indipendente.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslproxycacertificatefile" target="_blank">SSLProxyCACertificateFile </a></td></tr><tr><td><p>gateway.tsig.ssl.proxy.protocols</p><p>Fallback: ssl.protocols</p></td><td>Specifica le versioni supportate di SSL/TLS. Per maggiori informazioni sulla configurazione predefinita, consulta <a href="https://help.tableau.com/current/server-linux/it-it/security_harden.htm" class="xref">Checklist per il miglioramento della sicurezza</a>.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslprotocol" target="_blank">SSLProtocols</a></td></tr><tr><td><p>gateway.tsig.ssl.proxy.ciphersuite</p><p>Fallback:&nbsp;ssl.ciphersuite</p></td><td>Specifica i codici che il client può negoziare per la connessione SSL.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslciphersuite" target="_blank">SSLCipherSuite</a></td></tr><tr><td>gateway.tsig.ssl.proxy.machinecertificatefile</td><td>Per TLS reciproco. Specifica il file contenente le coppie certificato-chiave concatenate per l’autenticazione di Gateway indipendente su Tableau Server.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslproxymachinecertificatefile" target="_blank">SSLProxyMachineCertificateFile</a></td></tr><tr><td>gateway.tsig.ssl.proxy.verify</td><td><p>Specifica se Gateway indipendente deve verificare il certificato presentato da Tableau Server.</p><p>Per impostazione predefinita è <code>require</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslproxyverify" target="_blank">SSLProxyVerify</a></td></tr><tr><td>gateway.tsig.ssl.proxy.checkpeername</td><td><p>Specifica se Gateway indipendente esamina il certificato di Tableau Server per verificare che il nome del soggetto corrisponda al nome del server.</p><p>Per impostazione predefinita è <code>off</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslproxycheckpeername" target="_blank">SSLProxyCheckPeerName</a></td></tr><tr><td>gateway.tsig.ssl.proxy.checkpeerexpire</td><td><p>Specifica se Gateway indipendente esamina il certificato di Tableau Server per verificarne la scadenza:</p><p>Per impostazione predefinita è <code>off</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslproxycheckpeerexpire" target="_blank">SSLProxyCheckPeerExpire</a></td></tr></tbody></table>

### Fase 4: caricare il certificato CA radice su Tableau Server

Se il certificato TLS in uso nei computer di Gateway indipendente è un certificato autofirmato o generato da PKI, devi eseguire questa fase aggiuntiva. Se il certificato TLS in uso nel computer di Gateway indipendente è di un’autorità di certificazione di terze parti attendibile, puoi saltare questa fase.

Copia il certificato CA radice utilizzato per i computer di Gateway indipendente nel nodo iniziale di Tableau Server, quindi esegui i seguenti comandi:

tsm security custom-cert add -c <root-certificate-file-name>.pem
tsm pending-changes apply

## Connessione per la pulizia fra Tableau Server e Gateway indipendente

Il processo di pulizia mantiene lo stato di configurazione tra la distribuzione back-end di Tableau Server e Gateway indipendente.

Quando è installato Gateway indipendente, la configurazione predefinita fornisce una connessione HTTP non crittografata. Gateway indipendente è in ascolto delle richieste di pulizia provenienti dal cluster di Tableau Server (come definito durante l’installazione).

Se stai eseguendo più istanze di Gateway indipendente, tutti i server devono accettare le richieste di pulizia con TLS o tutte senza TLS. Questa sezione descrive come configurare la connessione di pulizia per TLS. Questo processo richiede il riavvio di Tableau Server per cui comporta dei tempi di inattività.

Come per i precedenti scenari TLS descritti sopra, molte delle modifiche alla configurazione per la connessione di pulizia sono impostate sulle proprietà di configurazione gestite dal cluster di Tableau Server. Tuttavia, la configurazione di pulizia TLS richiede delle fasi aggiuntive su Gateway indipendente.

### Fase 1: distribuire i file ai computer di Gateway indipendente

Se hai abilitato TLS con rete esterna e Gateway indipendente, puoi utilizzare lo stesso certificato e gli stessi file chiave per la connessione di pulizia.

Se utilizzi le stesse risorse, l’unico altro file di certificato che devi distribuire è il certificato CA radice per il certificato utilizzato da Tableau Server. Se il certificato TLS presentato da Tableau Server è generato da una CA di terze parti attendibile, non è necessario copiare un certificato CA radice sui computer di Gateway indipendente.

1. Colloca i certificati e i file correlati in una posizione e con autorizzazioni che consentano al servizio Gateway indipendente (tsig-httpd) di leggerli. È consigliabile limitare l’accesso ai file chiave in modo che solo il servizio Gateway indipendente possa leggerli.
2. Colloca tutti i file, i certificati e le chiavi esattamente nelle stesse posizioni in tutti i computer di Gateway indipendente.

### Fase 2: importare il certificato CA radice di Gateway indipendente nell’archivio attendibilità di Tableau Server

Se il certificato TLS in uso nei computer di Gateway indipendente è un certificato autofirmato o generato da PKI, devi eseguire questa fase aggiuntiva. Se il certificato TLS in uso nel computer di Gateway indipendente è di un’autorità di certificazione di terze parti attendibile, puoi saltare questa fase.

Puoi caricare su Tableau Server solo un certificato CA radice. Pertanto, se hai già caricato un certificato CA radice, lo stesso certificato CA radice deve firmare il certificato che utilizzerai per la connessione di pulizia.

Copia il certificato CA radice utilizzato per i computer di Gateway indipendente nel nodo iniziale di Tableau Server, quindi esegui i seguenti comandi:

tsm security custom-cert add -c <root-certificate-file-name>.pem
tsm pending-changes apply

### Fase 3: aggiornare le variabili di ambiente nei computer di Gateway indipendente

In ciascun computer di Gateway indipendente, imposta la variabile d’ambente `TSIG_HK_PROTOCOL` su `https`. Puoi specificare una porta alternativa per la pulizia (l’impostazione predefinita è 21319) impostando anche la variabile d’ambiente `TSIG_HK_PORT`.

Modifica questi valori aggiornando le variabili di ambiente `TSIG_HK_PORT` e `TSIG_HK_PROTOCOL` in`environment.bash`.

Per impostazione predefinita, `environment.bash` si trova in `/etc/opt/tableau/tableau_tsig`.

Dopo aver aggiornato il file, è necessario riavviare tsig-httpd:

sudo su - tableau-tsig
systemctl --user restart tsig-httpd
exit

### Fase 4: aggiornare httpd.conf.stub in Gateway indipendente

Devi aggiornare il file `httpd.conf.stub` in ciascun server di Gateway indipendente. Il file `httpd.conf.stub` viene utilizzato per eseguire il seeding della configurazione httpd globale.

Il file si trova in `TSIG_DATA/config/httpd.conf.stub`.

In un’installazione predefinita: `/var/opt/tableau/tableau_tsig/config/httpd.conf.stub`.

1. Apri il file `httpd.conf.stub` in un editor di testo. Devi aggiornare il blocco `<VirtualHost *:${TSIG_HK_PORT}>` con i dettagli della configurazione di pulizia. L’esempio seguente mostra le modifiche necessarie:
    
    <VirtualHost \*:${TSIG\_HK\_PORT}>
     SSLEngine on
     #TLS# SSLHonorCipherOrder on
     #TLS# SSLCompression off
     SSLCertificateFile /etc/ssl/certs/tsig-ssl.crt
     SSLCertificateKeyFile /etc/ssl/private/tsig-ssl.key
     SSLCACertificateFile /etc/ssl/certs/rootTS-CACert.pem 
    #TLS# SSLCARevocationFile /path/to/file
    </VirtualHost>				
    
    Note:
    
    - per impostazione predefinita, ogni riga nel blocco `<VirtualHost *:${TSIG_HK_PORT}>` è commentata dalla stringa `#TLS#`. Per "abilitare" una riga nel blocco, elimina la stringa `#TLS#` all’inizio della riga.
    - Come per tutte le configurazioni httpd, ogni file di riferimento richiede un percorso assoluto del file.
    - `SSLCACertificateFile` specifica il certificato CA radice per la CA che genera il certificato presentato da Tableau Server. Devi impostarlo solo se il certificato TLS utilizzato da Tableau Server è autofirmato o generato da una PKI.
2. Arresta il servizio tsig-httpd.
    
    sudo su - tableau-tsig
    
    systemctl --user stop tsig-httpd
    
    exit
    
    A questo punto inizierai a ricevere dei controlli di stato non riusciti, a indicazione del fatto che che il componente Gateway indipendente in TSM è danneggiato.
3. Copia `httpd.conf.stub` in `httpd.conf`.
    
    Il file `httpd.conf` si trova nella stessa directory. Sovrascrivi il file `httpd.conf` con il file `httpd.conf.stub`.
    
    cp httpd.conf.stub httpd.conf
4. Avvia il servizio tsig-httpd.
    
    sudo su - tableau-tsig
    systemctl --user start tsig-httpd
    exit
    
    A questo punto continuerai a ricevere dei controlli di stato non riusciti, a indicazione del fatto che che il componente Gateway indipendente in TSM è danneggiato. Questi controlli di stato avranno esito negativo finché non avrai completato la configurazione come descritto nelle fasi seguenti.

### Fase 5: impostare le proprietà di configurazione TLS su Tableau Server

L’applicazione delle modifiche alla configurazione richiede il riavvio del server. Per evitare lunghi tempi di inattività, ti consigliamo di arrestare il server prima di applicare le modifiche impostate qui. Nella fase 6 esegui un comando di aggiornamento e poi riavvia TSM. L’arresto di TSM in questa fase della configurazione comporta un tempo di inattività più breve.

1. Arresta TSM. Esegui questo comando:
    
    tsm stop
2. La maggior parte delle chiavi di configurazione TSM nella tabella seguente derivano dalle direttive httpd di Apache. Pertanto i valori di configurazione per queste chiavi di configurazione TSM vengono mappati direttamente ai valori validi per la corrispondente direttiva Apache. I collegamenti alle direttive corrispondenti sono inclusi nella tabella seguente.
    
    Esistono dei nomi di proprietà di configurazione TSM che includono il nodo `hk` nel prefisso: `gateway.tsig.hk.xyz.abc`. Se impostati, questi valori vengono utilizzati per la configurazione di pulizia TLS. Se non sono impostati, molte proprietà di configurazione utilizzeranno il fallback a `gateway.tsig.xyz.abc`, che a sua volta potrebbero o meno eseguire il fallback a `gateway.xyz.abc`. La proprietà di configurazione di fallback è elencata quando pertinente.
    
    Le opzioni di configurazione nella tabella seguente si riferiscono alle chiavi di configurazione che è necessario impostare con il comando `tsm configuration set`. Tutti i comandi devono includere l’opzione `--force-keys`. Ad esempio:
    
    tsm configuration set -k gateway.tsig.hk.ssl.enabled -v true --force-keys
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 40%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Proprietà di configurazione</th><th>Descrizione</th><th>Direttiva Apache corrispondente</th></tr><tr><td><p>gateway.tsig.hk.ssl.enabled</p><p>(Nessun fallback)</p></td><td><p>Obbligatorio.</p><p>Abilita TLS. Deve essere impostata su <code>true</code>.</p></td><td>Non applicabile</td></tr><tr><td><p>gateway.tsig.hk.ssl.cert.nome_file</p><p>Fallback:</p><p>gateway.tsig.ssl.cert.nome_file</p></td><td><p>Percorso + nome del file del certificato per Gateway indipendente. Ad esempio, <code>/etc/ssl/certs/tsig-ssl.crt</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcacertificatefile" target="_blank">SSLCertificateFile</a></td></tr><tr><td><p>gateway.tsig.hk.ssl.key.nome_file</p><p>Fallback:</p><p>gateway.tsig.ssl.key.nome_file</p></td><td><p>Percorso + nome del file della chiave del certificato per Gateway indipendente. Ad esempio, <code>/etc/ssl/keys/tsig-ssl.key</code>.</p></td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcertificatekeyfile" target="_blank">SSLCertificateKeyFile</a></td></tr><tr><td><p>gateway.tsig.ssl.key.passphrase.dialog</p><p>(Proprietà globale)</p></td><td>Se la tua chiave richiede una passphrase, devi configurare questa chiave con la stringa corretta prevista dalla direttiva Apache httpd SSLPassPhraseDialog.<br>Questa configurazione è globale per Gateway indipendente.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslpassphrasedialog" target="_blank">SSLPassPhraseDialog</a></td></tr><tr><td><p>gateway.tsig.hk.ssl.protocols</p><p>Fallback:</p><p>gateway.tsig.ssl.protocols</p><p>ssl.protocols</p></td><td>Specifica le versioni supportate di SSL/TLS. Per maggiori informazioni sulla configurazione predefinita, consulta <a href="https://help.tableau.com/current/server-linux/it-it/security_harden.htm" class="xref">Checklist per il miglioramento della sicurezza</a>.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslprotocol" target="_blank">SSLProtocols</a></td></tr><tr><td><p>gateway.tsig.hk.ssl.ciphersuite</p><p>Fallback:</p><p>gateway.tsig.ssl.ciphersuite</p><p>ssl.ciphersuite</p></td><td>Specifica i codici che il client può negoziare per la connessione SSL.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslciphersuite" target="_blank">SSLCipherSuite</a></td></tr><tr><td><p>gateway.tsig.hk.ssl.client_certificate_login.required</p><p>(Nessun fallback)</p></td><td><p>Imposta questo valore su <code>true</code> per abilitare il TLS reciproco su questa connessione.</p><p>Devi anche impostare la proprietà <code>gateway.tsig.hk.ssl.cacert.file</code> come di seguito specificato.</p></td><td>Non applicabile</td></tr><tr><td><p>gateway.tsig.hk.ssl.cacert.file</p><p>Fallback:</p><p>gateway.tsig.ssl.cacert.file</p></td><td>Specifica il file contenente i certificati CA concatenati per il processo di autenticazione del client.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcacertificatefile" target="_blank">SSLCACertificateFile</a></td></tr><tr><td><p>gateway.tsig.hk.ssl.revocation.file</p><p>Fallback:</p><p>gateway.tsig.hk.ssl.revocation.file</p></td><td>Specifica il file contenente gli elenchi di revoche CA concatenati per i client che si connettono a Gateway indipendente.</td><td><a href="https://httpd.apache.org/docs/2.4/mod/mod_ssl.html#sslcarevocationfile" target="_blank">SSLCARevocationFile</a></td></tr></tbody></table>
3. Applica le modifiche. Esegui questo comando:
    
    `tsm pending-changes apply`.

### Fase 6: aggiornare il file di configurazione JSON di Gateway indipendente

La fase finale consiste nell’aggiornare la configurazione di Gateway indipendente con un file JSON che riflette il passaggio a `https` e, se applicabile, altri numeri di porta.

Fai riferimento all’argomento dell’installazione per maggiori informazioni sulla modifica di questo file. Consulta [Fase 3. Abilitare Gateway indipendente in Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_tsig_new_install.htm#TSIG-enableIG) .

Dopo aver aggiornato il file JSON, esegui i comandi seguenti:

tsm topology external-services gateway update -c tsig.json
tsm start

## Risoluzione dei problemi

Per i suggerimenti relativi alla risoluzione dei problemi, consulta [Risoluzione dei problemi del Gateway indipendente di Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/it-it/edg_part7.htm#troubleshooting-tableau-server-independent-gateway) nella Guida alla distribuzione aziendale per le organizzazioni di grandi dimensioni. La Guida alla distribuzione aziendale per le organizzazioni di grandi dimensioni fornisce un esempio di distribuzione di Tableau Server su Linux. La procedura per la risoluzione dei problemi è utile per le versioni Windows o Linux di Tableau Server.