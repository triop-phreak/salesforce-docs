---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a9782a2d5b615364be402048bda76b2a72b64a0c5d6a955fb01e20e6babba1d
title: Impostare il tipo di autenticazione utente
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/it-it/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6e6e0e1d8904351bc20d08b53c206c3e24d763673e3150f1a4ac1ac9e8d2fd2
description: Set the authentication method for users on a Tableau Cloud site.
---
[Passa al contenuto principale](#main-content)

# Impostare il tipo di autenticazione utente

Su un sito abilitato per Google, OIDC, Salesforce o SAMLo tenant di Tableau Cloud Manager (TCM), gli amministratori del sito o cloud possono specificare il metodo di autenticazione degli utenti. Ad esempio, quali utenti possono accedere a Tableau Cloud o TCM utilizzando le proprie credenziali Single Sign-On (SSO).

Puoi assegnare il metodo di autenticazione nel momento in cui aggiungi gli utenti a Tableau Cloud e in qualsiasi momento successivo.

**Per Tableau Cloud**

1. Una volta effettuato l’accesso al sito Tableau Cloud, seleziona **Utenti**.
2. Nella pagina del sito seleziona le caselle di controllo accanto agli utenti di cui vuoi assegnare o modificare il tipo di autenticazione.
3. Nel menu Azioni, seleziona Autenticazione.
    
    ![Menu Azioni con l’opzione per l’autenticazione.](/tableau/current/it-it/online/it-it/Img/users_set_authentication.png)
4. Nella finestra di dialogo Autenticazione seleziona il metodo di autenticazione oppure Tableau con MFA.

**Per TCM**

1. Una volta effettuato l’accesso a TCM, seleziona **Utenti**.
2. Nella pagina Utenti seleziona l'icona del filtro sul lato sinistro della pagina e seleziona la casella di controllo Mostra solo amministratori cloud.
3. Seleziona le caselle di controllo accanto agli utenti di cui vuoi assegnare o modificare il tipo di autenticazione.
4. Nel menu Azioni, seleziona Appartenenza al sito.
5. Nella finestra di dialogo Appartenenza al sito, nel menu a discesa Autenticazione per Tableau Cloud Manager, seleziona il metodo di autenticazione o Tableau con MFA.

## Note

- In Tableau Cloud, se l'autenticazione per il sito viene modificata, verrà visualizzato un simbolo di avviso nella colonna Autenticazione della pagina Utenti quando a un utente viene assegnato il metodo di autenticazione specificato. A partire da gennaio 2025 (Tableau 2024.3), se a un utente viene assegnato un metodo di autenticazione la cui configurazione è stata eliminata, nella colonna Autenticazione per tale utente verrà visualizzato “Non definito”.
    
    **Nota:** potresti vedere “Non definito” anche se è stato utilizzato l’attributo `authSetting` al posto dell’attributo `idpConfigurationId` durante l’assegnazione di un metodo di autenticazione a un utente mediante l’API REST di Tableau. Per maggiori informazioni, consulta i metodi [Aggiungi utente a sito](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) e [Aggiorna utente](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_users_and_groups.htm#update_user) nella Guida dell’API REST di Tableau.
- Se modifichi l’autenticazione degli utenti da Tableau con MFA a Google, al momento dell’accesso successivo gli utenti vengono indirizzati al sito del tuo provider di identità e devono inserire le credenziali.
- Se gli utenti effettuavano l’accesso con le proprie credenziali dell’IdP esterno e hai modificato il loro tipo di autenticazione su Tableau con MFA, se non dispongono di credenziali Tableau riceveranno un’e-mail con istruzioni per la creazione di nuove credenziali Tableau.
- Ti consigliamo di dedicare un account amministratore del sito o amministratore cloud che sia sempre configurato per l’autenticazione su Tableau con MFA. In caso di problemi con l’IdP, l’account dedicato per Tableau ti consente di poter accedere sempre al tuo sito o tenant.
- Consulta [Autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/to_security_mfa.htm) per ulteriori informazioni sull’opzione di autenticazione di Tableau con MFA.