---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4dd51613bdc8da0eae35c1c5df8889707cbcc17b8a4f8b213ec7004a2c0adb4
title: Utilizzo di un dominio personalizzato con Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/custom_domain.md
canonical_url: https://help.tableau.com/current/online/it-it/custom_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51e095204a007631100adf9761037fa765bf538e5e2ed1bc3c915b5e5b66666c
description: Use a custom domain to redirect traffic to your Tableau Cloud site, with TLS and SAML considerations.
---
[Passa al contenuto principale](#main-content)

# Utilizzo di un dominio personalizzato con Tableau Cloud

Puoi utilizzare un dominio personalizzato per reindirizzare il traffico al tuo sito Tableau Cloud. Un dominio personalizzato ti consente di configurare un sottodominio, come `analytics.example.com`, per incorporare contenuto pubblicato e accedervi senza esporre i dettagli del sito Tableau. Con un dominio personalizzato puoi indirizzare gli utenti ai contenuti utilizzando l’URL della tua organizzazione.

In questo argomento viene descritto come configurare un dominio personalizzato nelle impostazioni del sito Tableau Cloud. Per informazioni sulla configurazione di un dominio personalizzato utilizzando l’aPI REST di Tableau, consulta [Endpoint OpenAPI dell’aPI REST di Tableau](https://help.tableau.com/current/api/rest_api/it-it/REST/TAG/index.html#tag/Custom-Domain-Methods).

## Prima di iniziare

Per aggiungere un dominio personalizzato a Tableau Cloud, devi soddisfare i seguenti requisiti per utente e certificato TLS.

### Requisiti utente

- **Accesso amministratore al sito di Tableau Cloud.** Devi disporre dell’accesso come amministratore al sito di Tableau Cloud in cui desideri aggiungere un dominio personalizzato.
- **Privilegi di amministratore per la configurazione DNS del dominio padre.** Devi disporre dei privilegi di amministratore per aggiungere record CNAME alla configurazione DNS del dominio padre.
    
    Un dominio padre è il dominio primario in una gerarchia DNS. Contiene domini figlio o sottodomini. Ad esempio, `example.com` è un dominio padre, mentre sottodomini quali `abc.example.com` o `xyz.example.com` si trovano sotto di esso.

### Requisiti del certificato TLS

Acquisisci un file della catena TLS valido da un’autorità attendibile (ad esempio, Verisign, Thawte, Comodo, GoDaddy). Non puoi utilizzare un certificato interno rilasciato dalla tua organizzazione.

Quando acquisisci un certificato TLS per il dominio personalizzato, segui queste linee guida e requisiti:

- **Certificato TLS che include l’intera catena di certificati.** Il certificato TLS deve includere l’intera catena di certificati nell'ordine del certificato di identità > certificato intermedio > certificato radice.
- **Certificati x509 validi con codifica PEM.** Tutti i file dei certificati devono essere certificati x509 validi con codifica PEM.
- **Viene utilizzato SHA-256 come algoritmo di firma.** I file di certificato devono utilizzare l'hash della firma SHA-2 (256 bit o 512 bit).
- **RSA viene utilizzato come algoritmo di crittografia.** I file di certificato devono utilizzare l’algoritmo di crittografia RSA.
- **Nome comune corrispondente al dominio personalizzato.** Il nome comune (CN) del certificato deve corrispondere al dominio personalizzato immesso nella pagina Impostazioni di Tableau Cloud. Tableau non supporta certificati con caratteri jolly, come `*.example.com` o controlla il campo SAN (Subject Alternate Name).
- **Scadenza da 90 giorni a 365 giorni.** La data di scadenza del certificato deve essere compresa tra 90 giorni e 365 giorni dalla data di emissione. Il periodo di validità massimo per i certificati TLS pubblicamente attendibili è di 397 giorni, che includono il periodo di tolleranza standard di 30 giorni da parte del provider.
    
    **Nota:** Quando aggiungi o sostituisci un certificato, questo deve avere almeno 88 giorni di validità residua dalla data di caricamento.
- **File chiave privata RSA valido.** Oltre al file di certificato, carica un file chiave di certificato TLS corrispondente. Il file chiave deve essere una chiave privata RSA valida con estensione `.key` e avere una lunghezza in bit di 2048 bit o superiore.

### Esempio di file con codifica PEM

Questo esempio mostra il formato per i file di certificato e chiave privata con codifica PEM. Il contenuto è stato abbreviato a scopo illustrativo.

> [!IMPORTANT]
> 
> **Importante:** il file della catena di certificati deve iniziare con `-----BEGIN CERTIFICATE-----`. Inoltre, non includere commenti tra le sezioni `-----END` e `-----BEGIN` del file della catena di certificati.

**File catena di certificati**

\-----BEGIN CERTIFICATE-----
MIIGiTCCBHGgAwIBAgIIY5dpPr2gQjowDQYJKoZIhvcNAQENBQAwgYsxCzAJBgNV
...
A7jcIyoWtoPP1rZ3VjP4LIVVro8pce7MNtD9CzUYN8kQk1iftBKWjcCd20Km
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIGqzCCBJOgAwIBAgIIYifB1rX/1pAwDQYJKoZIhvcNAQELBQAwgYUxCzAJBgNV
...
g+qyDLoAy/td0D8ha8SlWt5ee2cAF9Xu7Y9jNe21Ug==
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIDpjCCAyugAwIBAgIQDTYMRISRziTtCzVA2HCg3TAKBggqhkjOPQQDAzBhMQsw
...
7LX35CV+ypuVTbKZkjATTvROgmL5AgTbsAg=
-----END CERTIFICATE-----

**File chiave privata**

\-----BEGIN PRIVATE KEY-----
MIIEpAIBAAKCAQEAgN9TePjxsgvjZ8QERQILf3YbofaBHGks5E3k9dRP0cx7sw1O
...
xpAh+dRkr0vjsj/ZnJyYfaUQDcV4wslFcn6eKoINEQrtBj40P1iqig==
-----END PRIVATE KEY-----

## Compatibilità con l’accesso Single Sign-On (SSO) SAML

Se il tuo sito Tableau Cloud utilizza l’autenticazione SAML, devi aggiornare la configurazione del provider di identità (IdP) dopo l’aggiunta di un dominio personalizzato. In particolare, aggiorna i seguenti valori nell’IdP in modo che riflettano il dominio personalizzato del sito:

- ID entità
- URL ACS

Per maggiori informazioni sulla configurazione dell’autenticazione SAML, consulta [SAML](https://help.tableau.com/current/online/it-it/saml.htm).

**Nota:** a partire da giugno 2026, i domini personalizzati sono supportati con l’integrazione con [SCIM](https://help.tableau.com/current/online/it-it/scim_config_online.htm).

## Compatibilità con connessioni OAuth personalizzate

Quando configuri un nuovo client OAuth, utilizza il tuo dominio personalizzato per l'URL di reindirizzamento. Ad esempio, se il dominio personalizzato è `analytics.example.com`, l’URL di reindirizzamento sarà `https://analytics.example.com/auth/add_oauth_token`. Le cartelle di lavoro esistenti continuano a funzionare come previsto, indipendentemente dalla configurazione del dominio personalizzato. Per maggiori informazioni sui client personalizzati OAuth, consulta [Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm).

## Aggiungere un dominio di base per il sito

Per aggiungere un dominio personalizzato al Tableau Cloud sito, utilizza la procedura descritta nelle sezioni seguenti.

### Aggiungere il nome del dominio

1. Accedi al sito come amministratore del sito Tableau Cloud e seleziona Impostazioni.
2. Nella scheda Generalescorri fino alla sezione Dominio personalizzato.
3. Immetti un nome di dominio per il sito. Il valore deve essere un sottodominio. Tableau non supporta i domini padre, ad esempio `example.com`, per il dominio personalizzato.
4. Seleziona Salva.
    
    ![Un’interfaccia di configurazione del dominio personalizzato in tre fasi che mostra una prima fase attiva per aggiungere un nome di dominio.](/tableau/current/it-it/online/it-it/Img/custom_domain_add.png)

### Convalidare CNAME

1. Utilizzando il dominio creato da Tableau visualizzato nella fase 1, crea un record CNAME nella configurazione DNS. Questo passaggio viene eseguito all’esterno di Tableau Cloud e richiede l’accesso dell’amministratore di rete dell'organizzazione. La convalida CNAME scade 48 ore dopo l’aggiunta del dominio personalizzato, a quel punto è necessario riavviare il processo.
    
    > [!TIP]
    > 
    > **Suggerimento:** per il record CNAME usa un valore TTL (Time To Live) compreso tra 30 e 60 minuti.
2. Seleziona la casella di controllo per confermare di aver creato un record CNAME dal dominio personalizzato scelto sul CNAME di Tableau nella configurazione DNS.
3. Seleziona Convalida.
    
    ![Interfaccia di configurazione del dominio personalizzato che mostra una fase completata per il nome di dominio e una fase di convalida CNAME attiva.](/tableau/current/it-it/online/it-it/Img/custom_domain_validate.png)

### Carica certificato TLS e chiave privata

1. Carica i file completi della catena di certificati e delle chiavi private associati al dominio personalizzato. La catena di certificati deve includere i certificati radice, intermedio e utente finale. Per maggiori informazioni sui requisiti del certificato, consulta [Requisiti del certificato TLS](#TLS-certificate-requirements).
2. Seleziona Salva.
    
    ![Un’interfaccia di configurazione del dominio personalizzato che mostra le fasi completate di convalida del nome di dominio e del CNAME e una fase di caricamento del certificato TLS attiva.](/tableau/current/it-it/online/it-it/Img/custom_domain_upload_cert.png)

Dopo che i file sono stati caricati correttamente, il provisioning del dominio può richiedere fino a 60 minuti. Viene visualizzata una notifica di stato durante il provisioning che scompare quando il dominio personalizzato è disponibile.

![Un’interfaccia di dominio personalizzato che mostra un banner dello stato del provisioning e i dettagli della configurazione corrente.](/tableau/current/it-it/online/it-it/Img/custom_domain_provision.png)

## Cosa aspettarsi quando si utilizza un dominio personalizzato

Quando utilizzi un dominio personalizzato, vengono applicate alcune modifiche all’interfaccia utente.

- L'URL nella barra degli indirizzi mostra il dominio personalizzato anziché il pod che Tableau Cloud che ospita tuo sito. Questa modifica non influisce sull’accesso. Gli utenti possono comunque accedere al sito da [https://online.tableau.com](https://online.tableau.com/).
- Il collegamento della finestra di dialogo Condividi e il codice di incorporamento puntano al dominio personalizzato anziché al pod Tableau Cloud che ospita il tuo sito. Questo avviene poiché la finestra di dialogo popola i campi utilizzando le informazioni dell’URL corrente. Per i contenuti condivisi o incorporati in precedenza, l'URL continua a fare riferimento al pod Tableau Cloud. Per utilizzare invece il dominio personalizzato, devi aggiornare i collegamenti precedenti utilizzando i nuovi valori della finestra di dialogo Condividi. Per maggiori informazioni sulla condivisione dei contenuti Tableau, consulta [Condividere contenuti Web](https://help.tableau.com/current/pro/desktop/it-it/shareworkbooks.htm) nella Guida di Tableau Desktop.
- Per gli utenti membri di più siti, il selettore del sito non è disponibile quando si accede al contenuto con un dominio personalizzato. Per passare da un sito all’altro, disconnettiti e autenticati sul sito desiderato.

## Sostituire o aggiornare il certificato TLS

Sostituisci il certificato TLS e i file chiave quando si avvicinano alla scadenza o quando la tua organizzazione lo richiede. La data di scadenza del certificato viene visualizzata nella sezione Dominio personalizzato della pagina Impostazioni.

Per sostituire il certificato TLS e i file chiave privata:

1. Accedi al sito come amministratore del sito Tableau Cloud e seleziona Impostazioni.
2. Nella scheda Generalescorri fino alla sezione Dominio personalizzato.
3. Seleziona Sostituisci certificato e segui la procedura descritta in [Caricare il certificato TLS](#upload-certificate-and-private-key). Il certificato sostitutivo deve avere almeno 88 giorni di validità residua. Se il certificato scade tra meno di 88 giorni dalla data di caricamento, il caricamento non riesce.
    
    ![Un’interfaccia di dominio personalizzato che mostra un banner dello stato del provisioning, i dettagli della configurazione corrente e i campi di caricamento del certificato e della chiave privata attivi.](/tableau/current/it-it/online/it-it/Img/custom_domain_replace_update.png)

## Rimuovere il dominio personalizzato

Quando rimuovi un dominio personalizzato, gli URL utilizzati per condividere e incorporare il contenuto non sono più disponibili. Per evitare collegamenti interrotti, chiedi agli utenti di aggiornare i segnalibri e il contenuto incorporato prima di rimuovere il dominio. Gli URL aggiornati devono utilizzare il nome del pod Tableau Cloud che ospita il loro sito. Per l’elenco dei pod Tableau Cloud, consulta [Salesforce Trust](https://status.salesforce.com/products/Tableau).

Per rimuovere il dominio personalizzato dal sito:

1. Accedi al sito come amministratore del sito Tableau Cloud e seleziona Impostazioni.
2. Nella scheda Generalescorri fino alla sezione Dominio personalizzato.
3. Seleziona Rimuovi dominio > Rimuovi.
    
    ![Interfaccia di dominio personalizzato che mostra una finestra di dialogo di conferma Rimuovi dominio.](/tableau/current/it-it/online/it-it/Img/custom_domain_remove.png)

## Risoluzione dei problemi

### Propagazione DNS ritardata durante l’aggiunta di un record CNAME

Se si verifica un ritardo durante l’aggiunta del record CNAME alla configurazione DNS, verifica che il CNAME rifletta il mapping previsto. Puoi utilizzare strumenti a riga di comando come `dig` and `nslookup` per verificare il mapping CNAME.

### Errori del certificato

Per correggere gli errori del certificato, segui le istruzioni visualizzate a schermo e verifica che il certificato soddisfi [i requisiti del certificato TLS](#TLS-certificate-requirements).