---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bb6bfe43512053b8f9b0eb9956910973e978d206b9783a261d327e358f33de3
title: SAML
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/saml.md
canonical_url: https://help.tableau.com/current/online/it-it/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5f3fcc09a92af084d786accfe885526ddf841c027e528dd43d79fd507f5918b
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Passa al contenuto principale](#main-content)

# SAML

SAML (Security Assertion Markup Language) è uno standard XML che consente ai domini Web sicuri di scambiare dati per l’autenticazione e l’autorizzazione degli utenti. Puoi configurare Tableau Cloud o Tableau Cloud Manager (TCM) perché utilizzi un identity provider (IdP) esterno per autenticare gli utenti tramite SAML 2.0. Le credenziali utente non vengono archiviate con Tableau e l’utilizzo di SAML consente di aggiungere Tableau all’ambiente Single Sign-On dell’organizzazione.

L’autenticazione utente tramite SAML non si applica a permessi e autorizzazioni per il contenuto di Tableau Cloud, ad esempio origini dati e cartelle di lavoro. Inoltre non consente di controllare l’accesso ai dati sottostanti ai quali si collegano le cartelle di lavoro e le origini dati.

**Nota:** Tableau Cloud supporta sia SAML avviato dal provider di servizi che da IdP nei browser e nell’app Tableau Mobile. Le connessioni SAML da Tableau Desktop devono essere avviate dal provider di servizi.

## Panoramica sull’autenticazione

L’immagine seguente mostra i passaggi per l’autenticazione di un utente con Single Sign-On in un tipico flusso iniziato dal provider di servizi:

![](/tableau/current/it-it/online/it-it/Img/saml_about_cloud.png)

1. L’utente passa alla pagina di accesso di Tableau Cloud o di TCM, o fa clic sull’URL di una cartella di lavoro pubblicata.
2. Tableau avvia il processo di autenticazione e reindirizza il client all’IdP configurato.
3. L’IdP richiede il nome utente e la password. Quando l’utente immette delle credenziali valide, l’IdP autentica l’utente.
4. L’IdP restituisce l’esito positivo dell’autenticazione nel formato di una risposta SAML al client. Il client passa la risposta SAML a Tableau Cloud or TCM.
5. Tableau Cloud o TCM verifica che il nome utente nella risposta SAML corrisponda a un utente provvisto di licenza archiviato nel repository di Tableau Cloud. Se viene trovata una corrispondenza, Tableau Cloud o TCM risponde al client con il contenuto o le informazioni richieste.

## Altri articoli in questa sezione