---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b92ae511f052fcd1b4b740b5b4fcf7d6c569267097f12f4424e297061f26c055
title: Configurare il provider di identità per OpenID Connect
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f6d988c9f0870d6aaec7d62bdb101b3b89b20f4a347ad0a9e3ef3882a73b0ea
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Passa al contenuto principale](#main-content)

# Configurare il provider di identità per OpenID Connect

Questo argomento fornisce informazioni sulla configurazione di un provider di identità (IdP) per l’utilizzo di OpenID Connect (OIDC) con Tableau Server. Questo è un passaggio in un processo a più fasi. I seguenti argomenti forniscono informazioni sulla configurazione e l’utilizzo di OIDC con Tableau.

1. [OpenID Connect](https://help.tableau.com/current/server-linux/it-it/openid_auth.htm) Panoramica
2. Configurare il provider di identità per OpenID Connect (ti trovi qui)
3. [Configurare Tableau Server per OpenID Connect](https://help.tableau.com/current/server-linux/it-it/openid_auth_server_config.htm)
4. [Accedere a Tableau Server tramite OpenID Connect](https://help.tableau.com/current/server-linux/it-it/openid_auth_signing_in.htm)

Prima di poter utilizzare OpenID Connect con Tableau Server, devi disporre di un account con un provider di identità (IdP) e un progetto o applicazione con l’IdP. Quando configuri Tableau Server, devi essere in grado di fornire le seguenti informazioni:

- **ID client:** si tratta dell’identificatore che l’IdP ha assegnato all’applicazione..
- **Segreto client:** è un token utilizzato da Tableau per verificare l’autenticità della risposta dell’IdP. Questo valore è segreto e deve essere tenuto al sicuro.
- **URL di configurazione:** questo è l’URL del documento di individuazione della configurazione del provider che contiene i metadati del provider OpenID.

#### URL di reindirizzamento

Alcuni IdP richiedono un URL di reindirizzamento per Tableau Server.

Puoi creare manualmente il tuo URL per l’IdP usando la seguente sintassi:

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

Ad esempio, `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Algoritmo di firma

Tableau Cloud supporta RS256 (RSA che utilizza SHA-256).

#### Processo IdP di esempio

La seguente procedura fornisce una panoramica dei passaggi da seguire con il provider. Ad esempio, la procedura illustra l’utilizzo di Google come provider. Ogni provider, tuttavia, ha un flusso diverso, pertanto le specifiche dei passaggi (e il loro ordine) possono variare a seconda del provider.

1. Registrati sul sito di sviluppo del provider ed esegui l’accesso. Ad esempio, per Google, puoi accedere alla Developers Console tramite questo URL: [https://console.developers.google.com](https://console.developers.google.com)
2. Crea un nuovo progetto, un’applicazione o un nuovo account del componente.
3. Nella dashboard di sviluppo, esegui la procedura per ottenere un ID client OAuth 2.0 e un segreto client. Registra questi valori per un secondo momento.
    
    **Nota:** conserva il segreto client in un luogo sicuro.
4. Sul sito di sviluppo, trova l’URL dell’endpoint che l’IdP utilizza per l’individuazione di OpenID Connect. Ad esempio, Google utilizza l’URL [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Registra l’URL per un secondo momento.
    
    In alternativa, se il file IdP ha fornito un documento di individuazione statico, copia il file in una directory locale su Tableau Server per un secondo momento.