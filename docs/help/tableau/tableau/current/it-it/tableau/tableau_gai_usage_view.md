---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa1435a18e03648cbbe2dba8bbd7fa5eb4bf9d18645c1c1c614d66de4df7b3a4
title: Visualizzare il consumo di crediti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/it-it/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30b1e190a753e780f6c8d030d91529e917355949e98dcfe47e7f4606c207ff19
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Visualizzare il consumo di crediti

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Nota**: a partire da ottobre 2025, IA in Tableau non utilizza più crediti per le richieste di Einstein per l’utilizzo dell’intelligenza artificiale. Altri servizi, come i servizi Data 360, possono comunque utilizzare altri tipi di crediti. Per maggiori informazioni, consulta [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1).

Se utilizzi funzionalità di intelligenza artificiale generativa in Tableau Cloud e la funzionalità di raccolta e archiviazione dei dati di Einstein (nota anche come Audit Trail), le funzionalità di intelligenza artificiale generativa potrebbero consumare crediti Data 360. Per maggiori informazioni su questa funzionalità, consulta [Dati di audit e di feedback dell’IA generativa](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) nella guida di Salesforce.

Per aiutarti a monitorare i consumi, puoi usare le seguenti opzioni:

**In Salesforce Data 360**:

- Utilizza Digital Wallet per visualizzare il numero totale di crediti Data 360 utilizzati e quante richieste rimangono.
    
    **Nota**: nel tuo Digital Wallet puoi visualizzare il saldo delle richieste di Einstein. Tuttavia, le richieste di Einstein non verranno più utilizzate dalle funzionalità di IA in Tableau a partire dal 6 ottobre 2025.
- Visualizza le dashboard predefinite per vedere il numero di utenti, il numero di richieste, l'utilizzo settimanale dei token e il feedback degli utenti per area di funzionalità.

**In Tableau**:

- Connettiti a Data 360 e crea visualizzazioni utilizzando i dati delle tabelle del Digital Wallet. Per ulteriori informazioni su come connettersi alle tabelle di dati del Digital Walllet in Tableau, consulta [Query Digital Wallet Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) nella guida di Salesforce.

## Visualizzare il consumo di crediti con Digital Wallet

Digital Wallet è uno strumento gratuito di gestione degli account offerto in Data 360 per la tua organizzazione Salesforce. Fornisce dati e strumenti quasi in tempo reale per aiutarti a gestire l’utilizzo del consumo. Nella home page del Digital Wallet, puoi visualizzare un riepilogo del numero di crediti utilizzati e quanti ne rimangono. È anche possibile approfondire i dettagli per visualizzare una ripartizione dell'utilizzo per tipo, giorno e ora. Per maggiori informazioni su Digital Wallet, consulta [About Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) nella Guida di Salesforce.

![Pagina di riepilogo di Digital Wallet in Salesforce Data Cloud.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_digital_wallet_summary.png)

### Autorizzazioni

Per accedere a Digital Wallet nella tua organizzazione Salesforce, ti deve essere stata assegnata l'autorizzazione Visualizza consumo . Se il tuo profilo utente è Amministratore di sistema, questa autorizzazione è abilitata per impostazione predefinita e puoi accedere a Schede di consumo Digital Wallet per visualizzare l’utilizzo del consumo di crediti.

Come amministratore di sistema, puoi aggiungere l'autorizzazione Visualizza consumo a un insieme di autorizzazioni personalizzato. Quindi quell'insieme di autorizzazioni può essere applicato a vari profili e singoli utenti. Per maggiori informazioni sulle autorizzazioni personalizzate, consulta [Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) nella guida di Salesforce.

Puoi anche aggiungere l'autorizzazione Visualizza consumo a un Profilo utente per consentire l'accesso a tutti gli utenti con quel tipo di profilo. Per maggiori informazioni sulle autorizzazioni di Digital Wallet, consulta [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) nella guida di Salesforce.

Per abilitare questa autorizzazione per un profilo utente, procedi come segue:

1. Nella tua organizzazione Salesforce, nell'angolo in alto a destra, seleziona l'icona Configurazione ![Icona dell'ingranaggio di configurazione di Salesforce](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_setup_icon_19x20.png).
2. Seleziona Configura dal menu a discesa.
    
    ![Opzione del menu di configurazione di Salesforce.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_data_cloud_setup3.png)
3. Nella casella Ricerca rapida, digita Utenti, quindi seleziona **Profili** dai risultati.
    
    ![Menu Configurazione utenti di Salesforce che mostra l'opzione Profili.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Nella pagina Profili, seleziona il Nome del profilo del tipo di utente che deve disporre delle autorizzazioni Visualizza consumo. Fai clic sul Nome del profilo per aprire e modificare i permessi per tutti gli utenti con quel profilo.
    
    ![Pagina Profili utente di Salesforce.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_setup_profiles.png)
5. Nella pagina Profili dell'utente, scorri verso il basso fino alla sezione Sistema, quindi seleziona Autorizzazioni di sistema.
    
    ![Pagina delle impostazioni dei profili utente di Salesforce.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_setup_sys_permissions.png)
6. Nella pagina Autorizzazioni di sistema, fai clic su Modifica.
    
    ![Opzione di modifica delle autorizzazioni di sistema di Salesforce.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Scorri verso il basso fino all'autorizzazione Visualizza consumo e seleziona la casella di controllo Abilitato. Quindi fai clic su Salva.
    
    ![Pagina dei profili utente di Salesforce che mostra l'autorizzazione di sistema "Visualizza consumo" abilitata.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_set_user_permission_dw.png)

### Visualizzare Digital Wallet

Puoi accedere a Digital Wallet nella tua organizzazione Salesforce tramite Schede di consumo nel programma di avvio app. Per maggiori informazioni sull'accesso a Digital Wallet, consulta [Access Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) nella guida di Salesforce.

1. Nella tua organizzazione Salesforce, nell'angolo in alto a destra, fai clic su Programma di avvio app.
2. Digita Schede di consumo nella casella di ricerca, quindi selezionalo dai risultati.
    
    ![Programma di avvio app di Salesforce che mostra le schede di consumo nella casella di ricerca.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_view_dw.png)

## Monitorare l’utilizzo del consumo con dashboard predefinite

Utilizza la dashboard Controllo e feedback dell’intelligenza artificiale generativa di Einstein per monitorare l’utilizzo delle funzionalità di intelligenza artificiale generativa di Tableau. È possibile visualizzare e analizzare il conteggio delle richieste settimanali, il coinvolgimento degli utenti, il feedback degli utenti e il consumo di token.

Per accedere e utilizzare questa dashboard, devi prima attivare Raccolta e archiviazione dei dati di intelligenza artificiale generativa di Einstein nella tua organizzazione Salesforce. Per maggiori informazioni su come attivare la raccolta e l'archiviazione dei dati di intelligenza artificiale generativa di Einstein nella tua organizzazione Salesforce, consulta [Configurare l'organizzazione Salesforce](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-your-salesforce-org) e [Turn On Einstein Generative AI Data Collection and Storage](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) nella guida di Salesforce.

**Nota**: se non visualizzi alcun risultato nella tua dashboard, controlla l'impostazione del sito IA in Tableau e assicurati di aver effettuato l'accesso alla tua organizzazione Salesforce e di aver attivato IA in Tableau per il Web authoring di Tableau Cloud, Tableau Prep o Tableau Catalog. Consulta [Configurare IA in Tableau](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-tableau-ai). I risultati dovrebbero apparire entro 24 ore.

![Dashboard di controllo e feedback dell'intelligenza artificiale generativa di Einstein.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Per visualizzare la dashboard di controllo e feedback in Data 360, procedi come segue:

1. Nell'organizzazione Salesforce, fai clic su Programma di avvio app e nel campo di ricerca inserisci Data Cloud.
    
    ![Il menu Programma di avvio app in Salesforce mostra l'elenco delle app.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_data_cloud.png)
2. In Data 360, in alto a destra, seleziona il menu a discesa e seleziona Dashboard dall’elenco.
    
    ![Menu Altro di Salesforce Data Cloud.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_data_cloud_more_menu.png)
3. In Dashboard, nel riquadro di sinistra, sotto CARTELLE, fai clic su Tutte le cartelle.
    
    - Nella casella di ricerca digita Einstein.
    - Fai clic su Controllo e feedback dell'intelligenza artificiale generativa di Einstein
        
        ![Cartella Tutte le dashboard dell'organizzazione Salesforce che mostra le cartelle della dashboard di intelligenza artificiale generativa di Einstein.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_dashboards_all_folders.png)
4. Nella cartella Controllo e feedback dell'intelligenza artificiale generativa di Einstein, fai clic su Dati di controllo e feedback dell'intelligenza artificiale generativa di Einstein
    
    ![Collegamento alla dashboard di controllo e feedback dell'intelligenza artificiale generativa di Einstein.](/tableau/current/it-it/tableau/it-it/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

La dashboard si aprirà e verrà aggiunta all'elenco Recente.