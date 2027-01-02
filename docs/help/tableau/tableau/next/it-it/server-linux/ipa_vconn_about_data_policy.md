---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01c395093b109bafdbb5ef83a837677c68cb08d1f515e72588f69a3a34e4fd4e
title: Informazioni sui criteri dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4adb415f6c37b10a959ba44767726601c766e196a8d246340f1186bdc184bc88
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Informazioni sui criteri dati

Utilizza un criterio dati quando desideri applicare la sicurezza a livello di riga a una o più tabelle nella connessione. I criteri dati si applicano sia alle connessioni live che a quelle di estrazione.

I criteri dati si basano su tre componenti principali:

![Un esempio dei tre componenti di un criterio dati](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconns_policy_components.png)

1. Le tabelle a cui si applicano, denominate tabelle dei criteri. Queste sono le tabelle che vengono filtrate.
2. Le colonne mappate che definiscono le relazioni tra le tabelle (ad esempio, tra le tabelle dei diritti e quelle dei fatti) e tra le colonne delle tabelle e le colonne dei criteri. Una colonna del criterio è la colonna utilizzata per filtrare i dati.
3. La condizione del criterio, che è un’espressione che viene valutata per ogni riga al momento dell’esecuzione della query. Se è TRUE, la riga viene mostrata nella query.

Per iniziare, fai clic su ![Pulsante Crea nuovo criterio](/tableau/next/it-it/server-linux/it-it/Img/ipa_Create_New_Policy_btn.png).

[Leggi l’intero argomento](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_rlspolicy.htm)

## Attività correlate

[Informazioni sull’editor delle connessioni virtuali](https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_about_editor.htm)

[Aggiungere tabelle alla connessione](https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_add_tables.htm)

[Creare e testare i criteri dati](https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_create_data_policy.htm)

Non trovi quello che ti serve?

Consulta [tutta la Guida di Tableau](https://www.tableau.com/it-it/support/help) online