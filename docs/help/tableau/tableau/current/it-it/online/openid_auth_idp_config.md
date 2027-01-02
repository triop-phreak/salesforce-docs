---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 489099ec8e0974d30153051c7736901ed5fad78f32edb5dd2f662efe6dac1750
title: Configurare il provider di identità per OpenID Connect
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/it-it/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8173093a99f19a927874eca0dc3972608250d0c6a932b667b2e71387050da962
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Passa al contenuto principale](#main-content)

# Configurare il provider di identità per OpenID Connect

Questo argomento fornisce informazioni sulla configurazione di un provider di identità (IdP) per l’utilizzo di OpenID Connect (OIDC) con Tableau Cloud o Tableau Cloud Manager (TCM). Questo è un passaggio in un processo a più fasi. I seguenti argomenti forniscono informazioni sulla configurazione e l’utilizzo di OIDC con Tableau.

1. [OpenID Connect](https://help.tableau.com/current/online/it-it/openid_auth.htm) Panoramica
2. Configurare il provider di identità per OpenID Connect (ti trovi qui)
3. [Configurare Tableau Cloud o TCM per OpenID Connect](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm)

Prima di poter utilizzare OpenID Connect con Tableau Cloud e TCM, devi disporre di un account con un provider di identità (IdP) e un progetto o applicazione con l’IdP. Quando configuri Tableau Cloud e TCM, devi essere in grado di fornire le seguenti informazioni:

- **ID client:** si tratta dell’identificatore che l’IdP ha assegnato all’applicazione..
- **Segreto client:** è un token utilizzato da Tableau per verificare l’autenticità della risposta dell’IdP. Questo valore è segreto e deve essere tenuto al sicuro.
- **URL di configurazione:** questo è l’URL del documento di individuazione della configurazione del provider che contiene i metadati del provider OpenID.

**Nota:** l’abilitazione dell’autenticazione OIDC per TCM richiede una configurazione separata e l’integrazione dell’app da Tableau Cloud.

#### URL di reindirizzamento

Alcuni IdP richiedono un URL di reindirizzamento per il sito Tableau Cloud o il tenant TCM.

#### Algoritmo di firma

Tableau Cloud supporta RS256 (RSA che utilizza SHA-256).