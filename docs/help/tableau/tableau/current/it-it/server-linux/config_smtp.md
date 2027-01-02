---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd86fca977bb9d4aea234a05562bcf7453c6c86447a4cd5c2eba1f9c31c22fe4
title: Configurare l’impostazione SMTP
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35b0198f66459ee3bdc536fea1f6ebc2a95986b19ff7071942f7a56af39961c9
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Passa al contenuto principale](#main-content)

# Configurare l’impostazione SMTP

Tableau Server può inviare e-mail di notifica agli amministratori dei server sugli errori di sistema e informare gli utenti dei server in merito alle viste sottoscritte e agli avvisi basati sui dati. Innanzitutto, devi configurare il server SMTP utilizzato da Tableau Server per inviare email. Dopo aver configurato SMTP, completa i seguenti passaggi per configurare le notifiche ([Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm)), quindi all’avvio o al riavvio del server verrà inviata una notifica tramite e-mail che conferma la corretta impostazione delle notifiche.

Per configurare il SMTP devi riavviare i servizi di Tableau Server.

## SMTP protetto

Per abilitare e configurare TLS per SMTP, è necessario utilizzare l’interfaccia della riga di comando di TSM come descritto in questo argomento. Tableau Server supporta solo STARTTLS (TLS opportunistico o esplicito).

Se l’organizzazione non utilizza certificati pubblici per verificare le connessioni TLS, puoi caricare un certificato privato su Tableau Server in modo da verificare le connessioni attendibili. Per ulteriori informazioni, consulta il comando [tsm security custom-cert add](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#custom-cert-add).

Puoi anche configurare TLS di SMTP solo per la crittografia disabilitando il processo di convalida del certificato. Per maggiori informazioni, consulta la sezione _Riferimento del file di configurazione_ nella scheda _Utilizza l’interfaccia della riga di comando di TSM_ di seguito.

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850. Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic su Notifiche nella scheda Configurazione, quindi su Server e-mail.
3. Immetti le informazioni di configurazione SMTP per l’organizzazione:
4. Dopo aver immesso le informazioni di configurazione, fai clic su Salva modifiche in sospeso.
5. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-pending-changes-btn.png)
6. Fai clic su Applica modifiche e riavvia.
7. Esegui `tsm email test-smtp-connection` per visualizzare e verificare la configurazione della connessione. Consulta [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/it-it/cli_email.htm#tsm).

Per la configurazione iniziale di SMTP, consigliamo di utilizzare il modello di file di configurazione seguente per creare un file .json. Puoi anche impostare qualsiasi singola chiave di configurazione riportata di seguito con la sintassi descritta in [tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration_tsm.htm#TSMSet).

1. Copia il modello json seguente in un file.
    
    **Importante**: il modello proposto di seguito include le opzioni comuni per la maggior parte delle distribuzioni. Dopo avere copiato il modello in un file di testo, dovrai modificare i valori delle opzioni in base ai requisiti del server SMTP. Potrebbe essere necessario rimuovere o aggiungere alcune opzioni. Per maggiori informazioni su tutte le opzioni delle chiavi SMTP supportate, consulta la sezione di riferimento di seguito.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Esegui il comando `tsm settings import -f file.json` per passare il file json con valori appropriati a Tableau Services Manager per configurare Tableau Server per SMTP. Tableau Services Manager convaliderà i valori di entità.
3. Esegui il comando `tsm pending-changes apply` per applicare le modifiche. Consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).
4. Esegui `tsm email test-smtp-connection` per visualizzare e verificare la configurazione della connessione. Consulta [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/it-it/cli_email.htm#tsm).

### Riferimento per la configurazione dell’interfaccia a riga di comando SMTP

In questa tabella sono elencate tutte le opzioni che possono essere utilizzate per configurare SMTP con l’interfaccia a riga di comando di TSM.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Opzione</th><th>Descrizione</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Indirizzo del server SMTP.<p>Esempio:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Nome utente per l’account SMTP.</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Numero di porta per il server SMTP. Il valore predefinito è 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Password per l’account del server SMTP.<p>Esempio:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Specifica se la connessione al server SMTP è crittografata. Il valore predefinito è “false”.</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Se questa opzione è abilitata, Tableau Server rifiuterà di connettersi ai server SMTP senza utilizzare TLS. Anche l’opzione <code>svcmonitor.notification.smtp.ssl_enabled</code> deve essere impostata su true.</p><p>Il valore predefinito è “false”.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Se il valore è impostato su "true", Tableau Server verificherà l’identità del server SMTP come specificato da <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a>. Questi controlli aggiuntivi basati sul contenuto del certificato del server sono finalizzati a impedire attacchi di tipo "man in the middle".</p><p>Il valore predefinito è “false”.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>Quando si utilizza TLS, si considerano attendibili i certificati di tutti i server e-mail, ignorando la validità della catena di attendibilità del certificato. Impostando questa chiave su "true", TLS verrà utilizzato solo per crittografare il traffico verso l’host SMTP.</p><p>Il valore predefinito è “false”.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>I set di pacchetti di crittografia predefiniti e supportati sono definiti dalla versione di JDK installata con Tableau Server. Per l’elenco delle crittografie predefinite e supportate, consulta la sezione seguente <a href="#TLS_ciphers" class="xref">Crittografie di TLS</a>.</p><p>Per aggiornare i pacchetti di crittografia utilizzati da Tableau Server per le connessioni TLS di SMTP, immetti un elenco di pacchetti di crittografia separato da spazi per questo valore. Ad esempio, <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>Le versioni di TLS predefinite abilitate in questa versione di Tableau Server sono TLSv1, TLSv1.1, TLSv1.2 e TLSv1.3.</p><p>Il supporto per la versione di TLS è definito dalla versione di JDK installata con Tableau Server.</p><p>Le versioni di TLS supportate sono <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Per aggiornare le versioni utilizzate da Tableau Server per le connessioni TSL di SMTP, immetti un elenco di versioni separato da spazi per questo valore. Ad esempio, <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>Indirizzo e-mail che invierà una notifica in caso di errore di sistema. L’indirizzo e-mail deve avere una sintassi valida (ad esempio, ITalerts@bigco.com o noreply@mycompany), ma non deve essere un account e-mail effettivo su Tableau Server. (Alcuni server SMTP possono tuttavia richiedere un account e-mail effettivo.)<p class="note"><strong>Nota</strong>: puoi ignorare l’indirizzo e-mail a livello di sistema in base al sito. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/sites.htm" class="xref">Cos’è un sito</a>.</p><p>Esempio:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>Indirizzo e-mail per ricevere le notifiche. Se sono attivate le notifiche e-mail, devi includere almeno un indirizzo. Separa più indirizzi con le virgole.<p>Esempio:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL di Tableau Server. Immetti <code>http://</code> o <code> https://</code>, seguito dal nome o dall’indirizzo IP di Tableau Server. Utilizzato nel piè di pagina dell’e-mail di sottoscrizione.<p>Esempio:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### Crittografie di TLS

Di seguito è riportato un elenco delle crittografie di TLS supportate dal JDK incluso in Tableau Server. In questa versione di Tableau Server, tutte le crittografie indicate sono abilitate per impostazione predefinita. Puoi specificare un elenco personalizzato di crittografie per la configurazione di SMTP immettendo un elenco separato da spazi con l’opzione `svcmonitor.notification.smtp.ssl_ciphers`, come descritto nella tabella precedente.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Altri articoli in questa sezione