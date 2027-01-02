---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bbe973588d7de1360eccd4ef29b162f61c4aede5e32ce2b1baa24d1089fcfd5
title: Elenco di controllo per la migrazione degli utenti finali
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2711125d37fae6aceb07eb5b6cd559ae4ab80f4b31527124d213bceb941f5010
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Elenco di controllo per la migrazione degli utenti finali

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

Ti diamo il benvenuto in Tableau Cloud!

Sei qui perché il tuo amministratore di Tableau ha recentemente eseguito la migrazione dell’ambiente Tableau Server a [Tableau Cloud](https://online.tableau.com/), la piattaforma di analisi completamente gestita di Tableau.

Come parte della tua migrazione, le seguenti attività richiedono qualche minuto del tuo tempo per assicurarti una transizione senza problemi a Tableau Cloud. Se utilizzavi una delle funzionalità seguenti in Tableau Server, sarà necessario ricrearle su Tableau Cloud. Esamina questo elenco per capire quali funzionalità devono essere ricreate e segui le fasi specificate per farlo.

Collabora con l’amministratore di Tableau per accedere sia a Tableau Server che a Tableau Cloud durante la migrazione di questi elementi.

- **Azioni URL**: dovrai aggiornare le azioni URL che sono state create in Tableau Server in modo che puntino agli URL di Tableau Cloud oppure puoi utilizzare variabili di campo aggiornate. Vedi [Azioni URL](https://help.tableau.com/current/pro/desktop/it-it/actions_url.htm).
- **Sottoscrizioni**: dovrai eseguire di nuovo le sottoscrizioni alle viste, alle cartelle di lavoro e ai flussi sul sito di Tableau Cloud. Vedi [Creare una sottoscrizione a una vista o cartella di lavoro](https://help.tableau.com/current/online/it-it/subscribe_user.htm).
- **Viste personalizzate**: una vista personalizzata è una copia di una vista con le selezioni e i filtri applicati. Dovrai applicare nuovamente le viste personalizzate sul sito di Tableau Cloud. Vedi [Usare le viste personalizzate](https://help.tableau.com/current/pro/desktop/it-it/customview.htm).
- **Sicurezza a livello di riga**: i nomi degli utenti e dei gruppi possono cambiare durante una migrazione. Se hai utilizzato gruppi e nomi utente in soluzioni di sicurezza a livello di riga all’interno di criteri dati, origini dati o cartelle di lavoro di Tableau, dovrai aggiornarli dopo una migrazione.
- **Lenti di Chiedilo ai dati**: dovrai riconfigurare le lenti di Chiedilo ai dati in Tableau Cloud. Vedi [Creare lenti che focalizzano Chiedilo ai dati per destinatari specifici](https://help.tableau.com/current/pro/desktop/it-it/ask_data_lenses.htm).
- **Preferiti**: devi ricreare i tuoi preferiti. Puoi aggiungere qualsiasi tipo di contenuto ai Preferiti, ad eccezione delle origini dati incorporate. Vedi [Contrassegnare come preferiti](https://help.tableau.com/current/pro/desktop/it-it/favorites.htm).
- **Raccolte**: le raccolte dovranno essere create nuovamente dagli utenti in Tableau Cloud.
- **Impostazioni dell’account utente**: aggiorna le impostazioni e-mail e le opzioni dell’interfaccia utente. Vedi [Gestire le impostazioni dell’account](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm).
- **Credenziali salvate per le origini dati**: devi aggiornare tutte le origini dati e i flussi che in precedenza includevano credenziali salvate. Vedi [Gestire le credenziali salvate per le connessioni dati](https://help.tableau.com/current/pro/desktop/it-it/manage_stored_credentials.htm).
- **Webhook**: devi ricreare i webhook su Tableau Cloud. Vedi [Webhook di Tableau](https://help.tableau.com/current/developer/webhooks/it-it/index.html).
- **Incorporamento di soluzioni**: se le viste di Tableau Server sono incorporate in altre applicazioni, tali soluzioni dovranno essere aggiornate per utilizzare le configurazioni di Tableau Cloud. Questo include, a titolo esemplificativo, l’URL dell’elemento di contenuto, il modo in cui la pagina Web interagisce con gli elementi e l’autenticazione per la visualizzazione.
- **Estensioni di dashboard**: a seconda del caso di utilizzo, potrebbe essere necessario adattare le estensioni di dashboard al nuovo ambiente Tableau Cloud. Vedi [Estensioni di dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_extensions.htm). Per l’amministratore di Tableau potrebbe essere necessario [configurare il supporto delle estensioni di dashboard sul sito Cloud](https://help.tableau.com/current/online/it-it/dashboard_extensions_server.htm).
- **Data Management**: se la tua organizzazione dispone di funzionalità Data Management (tramite Data Management acquistato in precedenza o acquistando Tableau Enterprise), devi aggiornare gli avvisi sulla qualità dei dati e le descrizioni dei campi. Vedi [Connessioni virtuali e criteri dati](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm).

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. [Pianificare la migrazione](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part1.htm)
2. [Creare e configurare un sito di Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2.htm)
3. [Eseguire la migrazione delle connessioni virtuali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2-5.htm)
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part3.htm)
5. [Ricreare le pianificazioni di aggiornamento per Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part4.htm)
6. [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm)
7. [Aggiungere gli utenti rimanenti a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part6.htm)
8. **Ti trovi qui**: Elenco di controllo per la migrazione degli utenti finali