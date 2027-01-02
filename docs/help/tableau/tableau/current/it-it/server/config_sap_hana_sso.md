---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dfe435cb66b125066d5273659099cd6a798be184dbdf4b4f76e2066aab3154a
title: Configurare l’SSO SAP HANA
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/config_sap_hana_sso.md
canonical_url: https://help.tableau.com/current/server/it-it/config_sap_hana_sso.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a826b96a240423e1839ca05d398d6c43e343e028267ce903b550f2dbf68ab01
description: Configure Tableau Server SAML delegation to provide single sign-on for SAP HANA.
---
[Passa al contenuto principale](#main-content)

# Configurare l’SSO SAP HANA

Puoi configurare Tableau Server per l’utilizzo della delega SAML per fornire un’esperienza Single Sign-On (SSO) per SAP HANA. Questo scenario non dipende dall’autenticazione SAML a Tableau Server. Non devi utilizzare la connessione SAML con Tableau Server per utilizzare la delega SAML HANA. Puoi accedere a Tableau Server utilizzando qualsiasi metodo scelto.

Con la delega SAML per SAP HANA, Tableau Server funziona come provider di identità (IdP).

## Prima di iniziare

La configurazione della delega SAML con SAP HANA richiede la configurazione sia su Tableau Server che su SAP HANA. In questo argomento vengono fornite le informazioni sulla configurazione di Tableau Server. Prima di configurare Tableau Server, devi eseguire le seguenti operazioni:

- Acquisisci un certificato SAML e un file di chiave per Tableau Server.
    - Il file di certificato deve essere un certificato x509 codificato PEM con estensione .crt o .cert. Questo file viene utilizzato da Tableau Server e deve essere installato anche su HANA.
    - La chiave privata deve essere un file di chiave privata codificato DER, in formato PKCS#8, non protetto da password e con estensione .der. Questo file viene utilizzato solo da Tableau Server.
- Installa il certificato su HANA. Per evitare errori `libxmlsec` in HANA, è consigliabile configurare l’archivio certificati in memoria su SAP HANA. Per maggiori informazioni, consulta questo [argomento dell’assistenza SAP](https://launchpad.support.sap.com/#/notes/0002148434).
- Installa l’ultima versione del driver di SAP HANA (la versione minima è 1.00.9) su Tableau Server.
- Configura la crittografia di rete da Tableau Server su SAP HANA (consigliato).

Per maggiori informazioni sulla generazione del certificato/coppia di chiavi, sulla crittografia della connessione SAML e sulla configurazione di SAP HANA, consulta [Come configurare SAP HANA per SSO SAML con Tableau Server](https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000gUuG80AK "Collegamento alla community Trailhead di Tableau") nella community Trailhead di Tableau.

## Configura SAML di Tableau Server per SAP HANA

La seguente procedura descrive come configurare SAML per SAP HANA in Tableau Server utilizzando `[tsm data-access](https://help.tableau.com/current/server/it-it/cli_data-access.htm#set-saml-delegation)` Inoltre, puoi configurare SAML per SAP HANA utilizzando l’[Entità sapHanaSettings](https://help.tableau.com/current/server/it-it/entity_sapHanaSettings.htm).

Se utilizzi Tableau Server distribuito, esegui la seguente procedura sul nodo iniziale.

1. Posiziona i file di certificato in una cartella denominata `saml`. Ad esempio:
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
2. Esegui i seguenti comandi per specificare il percorso dei file di certificato e delle chiavi:
    
    `tsm data-access set-saml-delegation configure --cert-key <cert-key> --cert-file <cert-file>`
    
    Dove `<cert-key>` e `<cert-file>` sono rispettivamente percorsi di file per la chiave privata e il file di certificato.
    
    Ad esempio,
    
    `tsm data-access set-saml-delegation configure --cert-key "c:\Program Files\Tableau\Tableau Server\SAML\saml_key.der" --cert-file "c:\Program Files\Tableau\Tableau Server\SAML\saml_cert.crt"`
    
    Puoi specificare altre opzioni. Ad esempio, puoi specificare il formato del nome utente e il modo in cui vengono normalizzate le credenziali. Vedi [tsm data-access](https://help.tableau.com/current/server/it-it/cli_data-access.htm#set-saml-delegation).
3. Esegui i seguenti comandi per abilitare la delega:
    
    `tsm data-access set-saml-delegation enable`
    
    `tsm configuration set -k wgserver.sap_hana_sso.enabled -v true`
    
    `tsm configuration set -k wgserver.delegation.enabled -v true`
4. Al termine, esegui `tsm pending-changes apply`.
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).