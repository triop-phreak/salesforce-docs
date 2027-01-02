---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad1b099e3cd36fcbc6eb8ab3e5a68b89acdccc5a46be9d1a3fc5ab43c1685143
title: Fase 1. Attivare l’organizzazione Salesforce
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f08d7e723e0ee23c15f1f0f7f9b04260546a5c1597d5c939a838eb948a58f1a
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 1. Attivare l’organizzazione Salesforce

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Amministratore Salesforce

**Informazioni su questa fase:** Tableau Next e Data Cloud richiedono come base un’organizzazione Salesforce. Un’organizzazione è una distribuzione di Salesforce con un insieme definito di utenti provvisti di licenza. La tua organizzazione includerà tutti i tuoi dati e le tue applicazioni. Tutti gli utenti di Tableau Next previsti devono esistere già all’interno dell’organizzazione Salesforce.

## Attivare l’organizzazione Salesforce

**Perché:** un’organizzazione Salesforce è lo spazio virtuale univoco di un’azienda nella piattaforma cloud Salesforce e contiene tutti i dati, le app e le personalizzazioni Salesforce. È l’hub centralizzato e sicuro in cui un’azienda può svolgere le proprie attività in Salesforce utilizzando Tableau Next, Data Cloud e Agentforce.

Come fare

Una volta completato l’acquisto, Salesforce invia un invito via e-mail per l’attivazione della nuova organizzazione Salesforce, se non ne possiedi già uno. L’attivazione esegue il provisioning della tua organizzazione Salesforce e finalizza la creazione di un utente dell’organizzazione.

Accedi alla tua organizzazione tramite il collegamento fornito nell’e-mail con le informazioni di accesso.

**Ulteriori informazioni**. [Attivare l’organizzazione Salesforce](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Verificare il provisioning di Data Cloud

**Perché:** Data Cloud è un prerequisito per Tableau Next. Il provisioning di Data Cloud viene eseguito automaticamente non appena viene aggiunta una licenza di Data Cloud all’organizzazione Salesforce, ad eccezione delle organizzazioni Developer. Semantica Tableau è disponibile per i clienti Data Cloud e le sue funzionalità sono disponibili sia in Data Cloud che in Tableau Next.

Come fare

1. Nella parte superiore di una qualsiasi pagina Salesforce, seleziona l’icona a forma di ingranaggio ![Icona a forma di ingranaggio](/tableau/current/it-it/tableau-next/it-it/Img/sf_setup_gear.png), quindi seleziona Imposta.
2. Immetti Data Cloud nella casella Ricerca veloce e cerca Impostazione Data Cloud.
3. Se viene visualizzata questa opzione, Data Cloud e Semantica Tableau sono disponibili.

**Nota:** Le organizzazioni Developer devono abilitare manualmente Data Cloud selezionando Per iniziare in Impostazione Data Cloud. Per maggiori informazioni, consulta [Attivare Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

## Aggiungere utenti nell’organizzazione Salesforce

**Perché:** se devi aggiungere altri utenti a Tableau Next oltre a te, devi aggiungerli all’organizzazione Salesforce. Gli utenti devono essere già presenti in Salesforce perché tu possa concedere loro l’accesso a Data Cloud e a Tableau Next. Questa fase consente solo di aggiungere utenti all’organizzazione. Gli insiemi di autorizzazioni per Tableau Next e Data Cloud sono trattati nella fase 3.

Come fare

Aggiungere utenti all’organizzazione Salesforce:

1. Nella casella Ricerca veloce in Imposta, digita e seleziona Utenti.
2. Seleziona Nuovo utente per aggiungere un singolo utente. In alternativa, seleziona Aggiungi più utenti.
3. Seleziona una licenza utente e un profilo da associare agli utenti che stai creando. Gli utenti Tableau Next devono avere almeno la licenza utente Identity, ma è possibile utilizzare un’altra licenza, se applicabile.
    
    ![Pagina Imposta per la creazione di un nuovo utente in Salesforce. Contiene un certo numero di campi e il campo “Licenza utente” è evidenziato.](/tableau/current/it-it/tableau-next/it-it/Img/tabnext_setup_lic.png)
4. Seleziona Genera password e avvisa l’utente tramite email per inviare un nome di accesso e una password temporanea a ogni utente.
5. Salva.

Per maggiori informazioni sull’aggiunta di utenti Salesforce, consulta [Linee guida per l’aggiunta di utenti](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Aggiungere un singolo utente](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) e [Aggiungere più utenti](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5).

## Assegnare autorizzazioni Architetto Data Cloud e Amministratore Tableau Next a un utente

**Perché:** l’architetto Data Cloud può abilitare e configurare Data Cloud. L’architetto può coincidere con l’amministratore Salesforce o essere un altro utente. Se sei amministratore Salesforce (con un profilo di amministratore di sistema), non hai bisogno dell’insieme di autorizzazioni standard di Data Cloud per accedere a Impostazione Data Cloud. L’amministratore Tableau Next può abilitare e configurare Tableau Next. L’amministratore Tableau Next può coincidere con l’utente architetto Data Cloud (consigliato) o con l’amministratore Salesforce, oppure essere un altro utente.

Come fare

1. Assegna le autorizzazioni Architetto Data Cloud e Amministratore Tableau Next all’utente o agli utenti che si occuperanno della configurazione di Data Cloud e Tableau Next e dell’assegnazione delle autorizzazioni utente.
2. Da Imposta, nella casella Ricerca veloce, digita e seleziona Utenti.

![Riquadro Imposta con l’opzione “Utenti” evidenziata.](/tableau/current/it-it/tableau-next/it-it/Img/tabnext_setup_users.png)

4. Aggiungi nuovi utenti o modifica un utente esistente.
5. Seleziona un utente e fai clic su Assegnazioni dell’insieme di autorizzazioni.
6. Fai clic su Modifica assegnazioni.  
    ![Scheda Assegnazioni dell’insieme di autorizzazioni con il pulsante Modifica assegnazioni evidenziato.](/tableau/current/it-it/tableau-next/it-it/Img/tabnext_setup_editassign.png)
7. Seleziona l’insieme di autorizzazioni Architetto Data Cloud e fai clic su Aggiungi.
8. Seleziona l’insieme di autorizzazioni Amministratore Tableau Next e fai clic su Aggiungi.  
    ![Finestra con due elenchi: il lato sinistro contiene gli insiemi di autorizzazioni disponibili, mentre il lato destro contiene gli insiemi di autorizzazioni abilitati. Il lato destro è evidenziato e contiene gli insiemi di autorizzazioni Architetto Data Cloud e Amministratore Tableau Next.](/tableau/current/it-it/tableau-next/it-it/Img/tabnext_setup_permset.png)
9. Salva le modifiche.

Per maggiori informazioni sugli insiemi di autorizzazioni disponibili per Tableau Next, consulta [Insiemi di autorizzazioni e licenze Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) e [Assegnare un insieme di autorizzazioni Tableau Next a un utente](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5). Per maggiori informazioni sulle autorizzazioni Architetto Data Cloud, consulta [Insiemi di autorizzazioni standard di Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5).

## Il gioco è fatto!

Congratulazioni! Ora disponi di un’organizzazione Salesforce funzionante con Data Cloud e Semantica Tableau e di un amministratore per Tableau Next. Continua con la fase successiva per configurare Data Cloud e abilitare Tableau Next.

_Passa a_ [Fase 2. Configurare Data Cloud e abilitare Tableau Next](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_configure_data_cloud.htm)

## Risorse

- [Cosa succede quando acquisti Salesforce?](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [Panoramica delle licenze](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [Visualizzare e gestire gli utenti](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Insiemi di autorizzazioni standard di Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Linee guida per l’aggiunta di utenti](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [Aggiungere un singolo utente](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) e [Aggiungere più utenti](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Attivare Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Attivare l’organizzazione Salesforce](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)