---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02f909fb1785a88c32fc769467b6705424ccd993690c129a8eacf7cb7f04d653
title: Consentire token di accesso salvati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 262a2d5b07643a38d9674d0c4d061290a3774a163a17083a68b5176ae57ecb88
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Passa al contenuto principale](#main-content)

# Consentire token di accesso salvati

Dopo aver configurato Tableau Server per OAuth, puoi decidere di consentire agli utenti di gestire le proprie credenziali OAuth oppure di gestirle in modo centralizzato. Se desideri che gli utenti gestiscano le proprie credenziali, dovrai abilitare le impostazioni del profilo utente dal server.

**Nota:** se non hai ancora configurato il server per abilitare le connessioni dati OAuth, consulta gli argomenti correlati elencati di seguito.

**Nota**: al momento, i token di aggiornamento monouso non sono supportati per le connessioni OAuth a Tableau. Nella maggior parte dei casi, puoi configurare il tuo provider di identità. ad esempio Okta o Redshift IDC, in modo che utilizzi invece token di aggiornamento graduale. Per ulteriori informazioni, consulta la documentazione OAuth del tuo provider.

1. Accedi a Tableau Server come amministratore del server.
2. **Sito singolo**: fai clic su Impostazioni\> Generale.
    
    **Multisito**: nel menu del sito, fai clic su **Gestisci tutti i siti**, quindi su Impostazioni > Generale.
3. Nella sezione Credenziali salvate per le origini dati, seleziona quanto segue:
    
    - Consenti agli utenti di salvare le password per le origini dati (consente agli utenti di salvare le proprie credenziali con le origini dati).
    - Consenti agli utenti di salvare i token di accesso OAuth per le origini dati
    
    ![](/tableau/current/it-it/server-linux/it-it/Img/allow_saved_tokens.png)
4. Fai clic su Salva.

Dopo aver selezionato queste caselle di controllo, gli utenti visualizzeranno una sezione Gestisci credenziali nelle impostazioni del loro profilo, in cui possono aggiungere token di accesso per le connessioni dati OAuth.

![](/tableau/current/it-it/server-linux/it-it/Img/allow_saved_tokens3.png)

## Gestire le credenziali a livello centrale

In alternativa, gli amministratori del server possono gestire le credenziali OAuth a livello centrale. Questo può essere efficace, ad esempio, se più utenti lavorano con gli stessi dati e si dispone di un account utente dedicato per il proprio provider di dati.

Per gestire le credenziali a livello centrale, esegui le operazioni seguenti:

- Deseleziona le caselle di controllo descritte nella procedura precedente.
- Modifica le informazioni di connessione mentre vengono pubblicate le origini dati.
    
    Quando modifichi la connessione, includi le credenziali che utilizzano un token di accesso OAuth al posto del nome utente e della password di un soggetto.

Quando le impostazioni per il salvataggio delle password e dei token di accesso non sono abilitate, la sezione relativa alla gestione delle credenziali viene esclusa dalle impostazioni del profilo utente.

## Vedi anche

[Impostare OAuth per Google](https://help.tableau.com/current/server-linux/it-it/config_oauth_google.htm)

[Modificare Salesforce.com OAuth per l’utilizzo di credenziali salvate](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm)

[Configurare OAuth per le connessioni Snowflake in Tableau Server](https://help.tableau.com/current/server-linux/it-it/config_oauth_snowflake.htm)

[Impostare OAuth per Intuit QuickBooks Online](https://help.tableau.com/current/server-linux/it-it/config_oauth_qbo.htm)