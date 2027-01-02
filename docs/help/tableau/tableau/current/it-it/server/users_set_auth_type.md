---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d04acbdcd97472bef15551c4b081c3ee779c55219426bf3a6d7348615c1cbad
title: Impostare il tipo di autenticazione utente per SAML
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/it-it/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdc7802aea2d21b4040a389ef9dd081c005bbc06462de6b9b87d9a4a4abf95e6
description: Set the authentication method for users on a Tableau Cloud site.
---
[Passa al contenuto principale](#main-content)

# Impostare il tipo di autenticazione utente per SAML

In un sito configurato per l’autenticazione SAML al sito specifico, gli amministratori possono specificare il tipo di autenticazione degli utenti. Se ad esempio Tableau Server è stato configurato per l’autenticazione con protocollo il SAML del sito specifico e dell’intero server, gli amministratori possono specificare quali utenti possono autenticarsi con il SAML del sito specifico e quali utenti possono autenticarsi con il SAML dell’intero server.

Puoi assegnare il metodo di autenticazione nel momento in cui aggiungi gli utenti a Tableau Server e in qualsiasi momento successivo.

1. Una volta effettuato l’accesso al sito Tableau Server, seleziona **Utenti**.
2. Nella pagina Utentidel sito seleziona le caselle di controllo accanto agli utenti di cui vuoi assegnare o modificare il tipo di autenticazione.
3. Nel menu Azioni, seleziona Autenticazione.
    
    ![Menu Azioni con l’opzione per l’autenticazione.](/tableau/current/it-it/server/it-it/Img/users_set_authentication.png)
4. Nella finestra di dialogo Autenticazione, seleziona SAML del sito o Predefinita del server.

## Note

- Gli utenti che si autenticano con il protocollo SAML specifico del sito possono essere associati a un solo sito. Se un utente deve essere associato a più siti, imposta il suo tipo di autenticazione sull’impostazione predefinita del server. A seconda di come il protocollo SAML specifico del sito è stato configurato dall’amministratore del server, l’impostazione predefinita del server può essere l’autenticazione locale o il protocollo SAML a livello di server.
- Se modifichi l’autenticazione degli utenti al SAML specifico del sito, al momento dell’accesso successivo gli utenti vengono indirizzati al sito del tuo provider di identità e devono inserire le credenziali.