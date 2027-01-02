---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c57b4423b5a42530f563687ae203ffe3b35a76220914cb3dfedf033cd1ea642
title: Impostare la lingua per le e-mail di invito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/email_language.md
canonical_url: https://help.tableau.com/current/online/it-it/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f1e72a8e89b7c8ed3f7ab0c66b92ba7ecbe92e0db84f67734bcffcb652708cf
description: Set the default language for invitation emails.
---
[Passa al contenuto principale](#main-content)

# Impostare la lingua per le e-mail di invito

Puoi impostare la lingua predefinita per le e-mail di invito al sito, note anche come notifiche di benvenuto, che vengono inviate ai nuovi utenti quando li aggiungi al tuo sito Tableau Cloud o al tenant Tableau Cloud Manager (TCM).Puoi impostare un’unica lingua per le notifiche e-mail di invito oppure impostare una lingua per ogni utente tramite l’API REST di Tableau o l’API REST di TCM.

## Metodo 1. Configurare la lingua predefinita a livello di sito (solo Tableau Cloud)

L’impostazione a livello di sito Lingua e-mail consente di assegnare una lingua prevedibile a ogni notifica e-mail di invito al sito.Le nuove notifiche e-mail di invito utilizzano la lingua predefinita per qualsiasi utente per il quale non sia stata configurata una lingua specifica (tutti i nuovi utenti).Se non è impostata alcuna lingua predefinita, la notifica e-mail di invito dell’utente viene inviata in inglese (Stati Uniti).

1. Accedi a [Tableau Cloud](https://online.tableau.com/) come amministratore del sito.
2. Dal riquadro di navigazione a sinistra, vai a Impostazioni e scorri fino a Lingua e-mail.
3. Dal menu a discesa Lingua, seleziona la lingua che desideri utilizzare per le notifiche e-mail di invito al sito.
4. Fai clic su Salva.

## Metodo 2. Configurare la lingua per singolo utente

Questo metodo ti consente di configurare la lingua per singoli utenti, ad esempio i membri di un team regionale.Se non è impostata alcuna lingua per l’utente, la notifica e-mail di invito dell’utente viene inviata in inglese (Stati Uniti).

### Tableau Cloud

In qualità di amministratore del sito, puoi utilizzare l’API REST di Tableau per impostare la lingua per un utente specifico.Una lingua configurata in questo modo sostituisce l’impostazione Lingua e-mail a livello di sito per la notifica e-mail di invito di tale utente.

Per maggiori informazioni, consulta i metodi [Aggiungere l’utente a sito](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) e [Aggiornare l’utente](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_users_and_groups.htm#update_user) (in inglese).

### Tableau Cloud Manager (TCM)

In qualità di amministratore cloud, puoi utilizzare l’API REST di TCM per impostare la lingua per un utente specifico nel tenant e nel sito.L’impostazione della lingua per l’utente TCM (amministratore cloud) consente di definire la lingua per la notifica e-mail di invito a livello di tenant.L’impostazione della lingua per un utente del sito consente anche di definire la lingua della notifica e-mail di invito a livello di sito e sostituisce l’impostazione Lingua e-mail predefinita a livello di sito eventualmente configurata.

Per maggiori informazioni, consulta i metodi [Aggiungere l’utente tenant](https://help.tableau.com/current/api/cloud-manager/it-it/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) e [Aggiornare l’utente tenant](https://help.tableau.com/current/api/cloud-manager/it-it/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole) (in inglese).