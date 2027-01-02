---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7150fe343b318efabd087fc2fcb608176d767e2bbd3791da2f4d23eefc5a671a
title: Configurare SAML con l’IdP di Salesforce su Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f8d3a19e0ec203f910e3db1d09c3e61b527721d44adef17711bff95c34be819
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML con l’IdP di Salesforce su Tableau Server

Questo argomento fornisce le fasi della roadmap che descrivono come configurare SAML su Tableau Server con l’IdP di Salesforce.

In questo argomento viene inoltre illustrato come abilitare Lightning Web Component (LWC). LWC consente agli amministratori di Salesforce di incorporare una visualizzazione di Tableau all’interno di una pagina Lightning. Quando SSO è configurato per Tableau Viz LWC su Tableau Server, l’esperienza utente è senza soluzione di continuità: dopo l’accesso dell’utente a Salesforce, le viste di Tableau incorporate funzioneranno senza un’ulteriore autenticazione in Tableau Server.

## Abilitare Salesforce come provider di identità SAML

Se non hai ancora configurato Salesforce come IdP, segui la procedura [Enable Salesforce as a SAML Identity Provider](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5) nel sito della Guida di Salesforce.

Durante il processo di abilitazione di Salesforce come IdP SAML, dovrai specificare un certificato oppure Salesforce genererà un certificato autofirmato da utilizzare con SAML. Scarica questo certificato (file .crt) e il file di metadati del provider associato (.xml). Avrai bisogno di queste risorse nella fase successiva.

## Configurare SAML su Tableau Server

Utilizzando i file del certificato e dei metadati scaricati nella fase precedente, segui la procedura in [Configurare SAML a livello di server](https://help.tableau.com/current/server-linux/it-it/config_saml.htm).

Nell’ambito del processo di configurazione, genererai un ID entità SAML e un URL di accesso per Tableau Server. Avrai bisogno di queste risorse per la fase successiva.

(Facoltativo) Dopo aver configurato SAML a livello di server, puoi configurare SAML specifico del sito in Tableau Server. Consulta [Configurare SAML specifico del sito](https://help.tableau.com/current/server-linux/it-it/saml_site_specific.htm).

## Aggiungere Tableau Server come app client esterna o app connessa in Salesforce

Per abilitare l’integrazione di Tableau con Salesforce, devi prima configurare l’integrazione delle applicazioni in Salesforce. È consigliabile utilizzare app client esterne. Se disponibili, puoi utilizzare le app connesse Salesforce.

### App client esterna (consigliata)

Segui la procedura descritta nell’argomento [Integrate a SAML SSO Service Provider as an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5) nella Guida di Salesforce.

### App connessa (deprecata)

> [!WARNING]
> 
> **Importante:** A partire dal rilascio Spring ‘26 di Salesforce, la creazione di app connesse è limitata. Puoi continuare a utilizzare le app connesse esistenti durante e dopo Spring ‘26, ma l’utilizzo di app client esterne è fortemente consigliato. Per maggiori informazioni, consulta i seguenti argomenti nella Guida di Salesforce: [Non è più possibile creare nuove app connesse in Spring ‘26 (in inglese)](https://help.salesforce.com/s/articleView?id=005228017), [Creare un’app client esterna (in inglese)](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) e [Migrazione da app connessa ad app client esterna (in inglese)](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

Segui la procedura descritta nell’argomento [Integrate Service Providers as Connected Apps with SAML 2.0](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5) nella Guida di Salesforce.

In questo processo creerai una nuova app connessa (Tableau Server). Alcuni dettagli importanti:

- Seleziona "Abilita SAML"
- Inserisci l’ID entità e l’URL di accesso che hai generato durante la configurazione di Tableau nella sezione precedente. Per impostazione predefinita, l’URL di accesso è `https://<tableauserver>/wg/saml/SSO/index.html`.
- Per il certificato IdP, assicurati di selezionare lo stesso certificato che hai specificato o generato quando hai abilitato Salesforce come provider SAML.
- Per consentire agli utenti di accedere a Tableau Server dalla tua organizzazione, gestisci l’accesso all’app connessa assegnando i profili o gli insiemi di autorizzazioni appropriati.

## Abilitare Lightning Web Component

Per abilitare LWC per l’accesso SSO SAML in Tableau Server, devi abilitare l’autenticazione in-frame. Prima di abilitare LWC, esegui l’upgrade all’ultima versione di manutenzione di Tableau Server. Due dettagli aggiuntivi sulla versione sono importanti:

- Se non esegui la versione di manutenzione più recente e gli utenti utilizzano browser Chrome per accedere a Salesforce Lightning, consulta l’articolo della Knowledge Base di Tableau [Impossibile caricare le viste incorporate dopo l’aggiornamento a Chrome 80](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=it-it).
- Se utilizzi LWC con SAML specifico del sito in Tableau Server, devi eseguire Tableau Server 2020.4 o versione successiva.

Dopo aver configurato SAML in Tableau Server, esegui questi comandi TSM per abilitare l’autenticazione in-frame:

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## Incorporare viste di Tableau in Salesforce

Dopo aver configurato Tableau Server per SSO, puoi installare LWC nell’organizzazione Salesforce e incorporare le viste di Tableau. Consulta [Incorporare viste di Tableau in Salesforce](https://help.tableau.com/current/pro/desktop/it-it/embed_ex_lwc.htm).