---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c25b87371d21d131b66a3d41c0e663af10d294c1add0b90d8f0e4c8a7a40b6b
title: Fase 5. Configurare e gestire Slack e i riepiloghi delle informazioni dettagliate sulle metriche
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b0fa26ea6c340885b68142e2babc160c2cf3e2c0b2de67cbf49358a49c3a3eb
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 5. Configurare e gestire Slack e i riepiloghi delle informazioni dettagliate sulle metriche

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Amministratore Tableau Next, amministratore Salesforce, amministratore Slack o proprietario dell’organizzazione Slack

**Informazioni su questa fase:** sebbene sia facoltativa, la connessione a Slack e ai riepiloghi delle informazioni dettagliate sulle metriche consente agli utenti di condividere i collegamenti alle anteprime delle metriche di Tableau Next in Slack.

## Abilitare le integrazioni Slack per Tableau Next

**Perché:** per la condivisione di dashboard e metriche tramite Slack.

**Nota:** per la connessione di Slack a Salesforce, è necessario che il proprietario o l’amministratore dell’organizzazione Slack si coordini con l’amministratore Salesforce.

Come fare

1. [Connettere Slack a Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. In Slack: richiedi una connessione Salesforce in Slack
    2. In Salesforce: approva la richiesta in Salesforce
    3. In Slack: attiva la connessione in Slack
2. In Tableau Next, fai clic su Amministrazione, quindi su Impostazioni.
3. Nella pagina Generale verifica che Collabora con Slack e Tableau Next sia abilitato.

Ulteriori informazioni: [Abilitare l’integrazione di Slack per Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Abilitare i riepiloghi delle informazioni dettagliate sulle metriche

**Perché:** i riepiloghi delle informazioni dettagliate sulle metriche forniscono agli utenti informazioni dettagliate sulle metriche di Tableau Next che seguono.

Come fare

1. Abilitare i riepiloghi delle informazioni dettagliate sulle metriche
    
    1. In Tableau Next, fai clic su Amministrazione, quindi su Impostazioni.
    2. Nella pagina Generale, abilita Riepiloghi delle informazioni dettagliate sulle metriche.
2. Assegna l’autorizzazione utente Segui metriche Tableau Next.
    
    1. Da Imposta, nella casella Ricerca veloce, immetti Utenti, quindi seleziona Utenti.
    2. Seleziona un utente.
    3. Fai clic su Modifica.
    4. Abilita l’autorizzazione utente Segui metriche Tableau Next.
    5. Fai clic su Salva.

Ulteriori informazioni: [Abilitare i riepiloghi delle informazioni dettagliate sulle metriche](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## Il gioco è fatto!

Congratulazioni! Hai connesso Tableau Next e Slack per consentire agli utenti di visualizzare e condividere metriche e riepiloghi delle metriche nel flusso di lavoro.

_Passa a_ [Fase 6. Connettere, trasformare e armonizzare i dati in Data Cloud](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_data_cloud.htm)

## Risorse

- [Abilitare i riepiloghi delle informazioni dettagliate sulle metriche](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Abilitare le integrazioni Slack per Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Connettere Slack a Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)