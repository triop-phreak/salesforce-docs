---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 093490d612cdda6ebdc8ae28e0541ebeef6de397c4a89d57c603bf246a933d53
title: Configurare SAML con Salesforce
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/it-it/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f511f3c5a8504cf26520cf43e4339d08e9c29f0409fb00230b3ac47a3944f13f
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML con Salesforce

Se hai configurato Salesforce come identity provider SAML (IdP), utilizza le informazioni contenute in questo argomento insieme alla documentazione Salesforce per aggiungere Tableau Cloud o Tableau Cloud Manager (TCM) alle tue applicazioni Single Sign-On.

**Note:** 

- Questi passaggi riflettono un’applicazione Salesforce e possono variare a nostra insaputa. Se i passaggi descritti qui non corrispondono alle schermate che vedi in Salesforce, usa i [passaggi generali di configurazione di SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#SAML), , insieme alla documentazione di Salesforce.
- A partire da febbraio 2022, l’autenticazione a più fattori (MFA) con Salesforce è un requisito di Tableau Cloud e Salesforce.
- Le fasi di configurazione nell’IdP potrebbero seguire un ordine diverso rispetto a quello indicato in Tableau Cloud o TCM.

## Fase 1. Configurare SAML in Tableau Cloud o Tableau Cloud Manager

Per configurare l’applicazione Salesforce, devi utilizzare le informazioni contenute nelle impostazioni SAML di Tableau Cloud o TCM.

1. Accedi al tuo sito Tableau Cloud come amministratore e seleziona Impostazioni > Autenticazione.
2. Nella scheda Autenticazione fai clic sul pulsante Nuova configurazione, seleziona SAML dall’elenco a discesa Autenticazione, quindi immetti un nome per la configurazione.
    
    ![Screenshot della pagina delle impostazioni di autenticazione del sito Tableau Cloud - pagina Nuova configurazione](/tableau/current/it-it/online/it-it/Img/saml_config_site3.png)
    
    **Nota:** Le configurazioni create prima di gennaio 2025 (Tableau 2024.3) non possono essere rinominate.

In alternativa, in TCM, esegui queste operazioni:

1. Accedi a TCM come amministratore cloud e seleziona Impostazioni > Autenticazione.
2. Seleziona la casella di controllo Abilita un metodo di autenticazione aggiuntivo e seleziona SAML dal menu a discesa Autenticazione.
3. Fai clic sulla freccia a discesa Configurazione (obbligatorio).

## Fase 2. Configurare l’”applicazione Tableau Cloud“ nel tuo IdP

Per integrare un provider di servizi con la tua organizzazione Salesforce, utilizza un’app client esterna che implementi SAML 2.0. Per maggiori informazioni, consulta [Configurazione delle impostazioni e delle policy SAML 2.0 dell’app client esterna](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) nella Guida di Salesforce.

In alternativa, puoi seguire la procedura descritta in [Configurare l’accesso SSO da Salesforce a Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (deprecato) se le app connesse Salesforce sono ancora disponibili.

## Fase 3. Aggiungere utenti al sito Tableau Cloud abilitato per SAML o TCM

1. Dopo aver completato la procedura di configurazione Salesforce, torna al sito Tableau Cloud o TCM.
2. Completa la configurazione SAML aggiungendo gli utenti assegnati nella pagina di assegnazione del profilo applicazione Salesforce a Tableau Cloud o TCM, selezionando utenti esistenti di Tableau Cloud o TCM o aggiungendo nuovi utenti che desideri approvare per SAML.
    
    Quando aggiungi o importi utenti, specifichi anche il loro tipo di autenticazione. Nella pagina Utenti puoi modificare il tipo di autenticazione degli utenti in qualsiasi momento dopo averli aggiunti. Per maggiori informazioni, consulta i seguenti argomenti:
    
    - [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm) o [Importare utenti](https://help.tableau.com/current/online/it-it/users_import.htm) per Tableau Cloud
    - [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm) per TCM