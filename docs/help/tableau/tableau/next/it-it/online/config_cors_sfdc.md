---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e43e3d8a7dfa15643bc7a651d3e1e1e4345cbf75296e7e78843620909eebb6e
title: Configura CORS in Salesforce.com per l’integrazione di Einstein Discovery in Tableau Cloud
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/config_cors_sfdc.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a08e3f8a2248497a8433bcbf4494428ab28d775112db6c86a8626cbc98e31b7
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Configura CORS in Salesforce.com per l’integrazione di Einstein Discovery in Tableau Cloud

Nella versione 2021.1.0 è stata aggiunta la possibilità di integrare le previsioni di Einstein Discovery nelle dashboard di Tableau. Puoi eseguire questa operazione utilizzando l’estensione di dashboard Einstein Discovery. Un prerequisito è la configurazione di CORS (Cross-Origin Resource Sharing) nell’organizzazione Salesforce che ospita Tableau CRM e include il modello e le previsioni da utilizzare.

Questa procedura descrive come un amministratore in un’organizzazione Salesforce.com può eseguire questa configurazione. Ulteriori informazioni su CORS sono disponibili nella documentazione di Salesforce, [Configure Salesforce CORS Allowlist](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configurare CORS per Einstein Discovery

**Nota:** questa procedura documenta il processo in Salesforce Lightning. Se utilizzi l’interfaccia tradizionale, la navigazione potrebbe essere diversa ma la configurazione è la stessa.

1. Accedi all’account sviluppatore di Salesforce.com, fai clic sul nome utente in alto a destra, quindi seleziona Configurazione.
    
    ![Icona a forma di ingranaggio con informazioni in cui è riportata la dicitura Configurazione.](/tableau/next/it-it/online/it-it/Img/config_oauth_einstein_cxapp_setup.png)
2. Nella colonna di spostamento sinistra cerca "cors" e seleziona CORS.
    
    ![Campo di ricerca in cui è stato immesso CORS come termine di ricerca e visualizzazione del risultato della ricerca di CORS.](/tableau/next/it-it/online/it-it/Img/config_cors_einstein_search.png)
3. In CORS, nella sezione Allowed Origins List, fai clic su New.
    
    ![Finestra di configurazione di CORS in cui sono visualizzati l’elenco delle origini consentite e un cursore che passa sopra il pulsante New.](/tableau/next/it-it/online/it-it/Img/config_cors_einstein_new.png)
4. In CORS Allowed Origin List Edit immetti l’URL di Tableau Cloud, che inizia con "https://".
    
    ![Finestra di configurazione di CORS in cui sono visualizzati un modello URL originale immesso e un cursore che passa sopra il pulsante Save.](/tableau/next/it-it/online/it-it/Img/config_cors_einstein_allow_list.png)
    
    Per maggiori informazioni sul modello URL, consulta la documentazione per gli sviluppatori di Salesforce: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Fai clic su Salva.