---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a290e6a9f8c92511d253a251352f37e3ce7d10a21eb03ca99460ff19e1d5dfe
title: Configurare un gruppo di amministrazione di TSM personalizzato
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b105832657a697eb3ee0c1ac91c8927f1c19c663bbb0cf5c0c99fc3a6d3ffabe
description: Configure a custom TSM administration group on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Configurare un gruppo di amministrazione di TSM personalizzato

In questo argomento viene descritto come configurare un gruppo di amministrazione TSM personalizzato.

Per impostazione predefinita, il processo di installazione di Tableau Server crea un gruppo denominato `tsmadmin`. Gli utenti di questo gruppo sono autorizzati come amministratori di TSM. Durante l’installazione puoi modificare questo gruppo predefinito. Vedi [Guida di output per lo script initialize-tsm.](https://help.tableau.com/current/server-linux/it-it/initialize_tsm-h.htm).

Se Tableau Server è già stato installato e desideri modificare il gruppo utilizzato per l’amministrazione di TSM, segui la procedura descritta in questo argomento.

Puoi configurare Tableau Server per l’utilizzo di un gruppo arbitrario come gruppo di amministrazione TSM personalizzato. Una volta configurato, qualsiasi utente che è un membro del gruppo personalizzato sarà in grado di amministrare TSM.

## Fase 1: creare il nuovo gruppo

Crea un nuovo gruppo nel computer. Non modificare le autorizzazioni per il gruppo predefinito creato da Linux.

## Fase 2: configurare Tableau Server

Il nome del gruppo di amministrazione di TSM personalizzato viene archiviato nella chiave di configurazione `tsm.authorized.groups`. Se desideri specificare un nome di gruppo (diverso da `tsmadmin`), dovrai aggiornare la chiave di configurazione `tsm.authorized.groups` e riavviare Tableau Server.

Utilizza il comando tsm configuration set per impostare il valore per il nome del gruppo. Ad esempio, per modificare il nome del gruppo di amministrazione di TMS in `myadmingroup`, esegui questo comando:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Note**

- L’impostazione della chiave di configurazione `tsm.authorized.groups` sovrascrive qualsiasi valore esistente memorizzato in tale chiave.
- Se sono presenti utenti nel gruppo `tsmadmin` esistente e sovrascrivi la chiave di configurazione `tsm.authorized.groups` con un nuovo valore, gli utenti del gruppo `tsmadmin` esistente non saranno più autorizzati per TSM.
- Puoi specificare più gruppi immettendo come valore un elenco separato da virgole di nomi di gruppo.

## Fase 3: aggiungere utenti al nuovo gruppo

Al termine dell’impostazione di `tsm.authorized.groups`, qualsiasi utente dei nuovi gruppi specificati avrà tutti i diritti amministrativi di TSM in Tableau Server.