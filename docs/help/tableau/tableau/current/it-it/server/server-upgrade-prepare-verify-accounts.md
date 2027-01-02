---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c77978b0bef79886f189c13f233820ec6f90e5613a16f5edcea33bc838261b5
title: "Upgrade del server: verificare gli account"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/it-it/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7f8ce50267aa09bf96d17cb3b82eef668b280fd9fbe676eb53a1d5b39826880
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade del server: verificare gli account

Prima di eseguire l’upgrade di Tableau Server, verifica di disporre delle password per due account:

- Un account membro del gruppo di amministratori locali: l’account che utilizzi per installare Tableau Server deve essere un membro del gruppo di amministratori locali.
- Account del servizio Esegui come: se l’organizzazione utilizza Active Directory come archivio identità e/o se Tableau Server è stato configurato per la connessione a origini dati in Active Directory, è consigliabile tenere a portata di mano le credenziali dell’account del servizio Esegui come durante l’esecuzione dell’upgrade.

Il programma di installazione di Tableau Server non modificherà le autorizzazioni per le directory esistenti durante il processo di upgrade. È tuttavia consigliabile verificare eventuali configurazioni delle autorizzazioni non predefinite prima di eseguire il programma di installazione:

- Se hai installato Tableau Server in un’unità non predefinita (l’impostazione predefinita in genere è `C:\Program Files`), verifica che le autorizzazioni per l’account del servizio Esegui come siano conformi alle autorizzazioni richieste specificate in [Installazione in una posizione non predefinita](https://help.tableau.com/current/server/it-it/runas_confirm_read_ex.htm#Installi).
- Inoltre, se disponi di autorizzazioni con ambito nel computer che esegue Tableau Server, verifica che tali autorizzazioni siano conformi alle autorizzazioni richieste per le directory specificate in [Account e autorizzazioni di Windows](https://help.tableau.com/current/server/it-it/security_windows_accounts_perms.htm).

Passa a [Upgrade del server: eseguire il backup di Tableau Server](https://help.tableau.com/current/server/it-it/server-upgrade-prepare-backup.htm).