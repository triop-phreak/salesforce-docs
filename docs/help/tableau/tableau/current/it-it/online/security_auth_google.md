---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 292ec0b59d41957ca721996c36d29c5ff5771ba18a3acdb061a44f039570cb33
title: Autenticazione Google
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/it-it/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cddd91550be2270c0ccbd79cad2c5619b24fab0fc1b1f6011071b726d524657c
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Passa al contenuto principale](#main-content)

# Autenticazione Google

Se l’organizzazione utilizza Google, puoi abilitare Tableau Cloud o TCM per l’utilizzo degli account Google per l’accesso Single Sign-On (SSO) con l’autenticazione a più fattori (MFA) tramite OpenID Connect. Tableau supporta l’autenticazione Google come tipo di autenticazione. Quando abiliti l’autenticazione Google, gli utenti vengono indirizzati alla pagina di accesso Google per immettere le proprie credenziali, che vengono memorizzate e gestite da Google.

## Configurare il tipo di autenticazione

Se la tua organizzazione utilizza già Google, imposta il tipo di autenticazione su Google in Tableau Cloud o TCM.

**Per Tableau Cloud**

1. Accedi a Tableau Cloud come amministratore del sito.
2. Seleziona Impostazioni > Autenticazione, fai clic sul pulsante Nuova configurazione e seleziona Google dall’elenco a discesa Autenticazione.
    
    **Nota:** se Google non è presente nell’elenco delle opzioni disponibili, l’autenticazione Google è già abilitata per il tuo sito.
3. Immetti un nome per la configurazione e fai clic su Salva modifiche.
    
    ![](/tableau/current/it-it/online/it-it/Img/to_site_auth_google.png)
    
    **Nota:** Le configurazioni create prima di gennaio 2025 (Tableau 2024.3) non possono essere rinominate.
4. Aggiungi i nuovi utenti (o aggiorna gli utenti precedenti) per l’utilizzo di Google come tipo di autenticazione configurato.
    
    - Per aggiungere utenti, consulta [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
    - Per aggiornare il metodo di autenticazione di un utente, consulta [Impostare il tipo di autenticazione utente](https://help.tableau.com/current/online/it-it/users_set_auth_type.htm).

**Per TCM**

1. Accedi a TCM come amministratore cloud.
2. Seleziona Impostazioni > Autenticazione e seleziona la casella di controllo Abilita un metodo di autenticazione aggiuntivo.
3. Dal menu a discesa Autenticazione seleziona Google.
4. Aggiungi i nuovi utenti (o aggiorna gli utenti precedenti) per l’utilizzo di Google come tipo di autenticazione configurato.
    
    - Per aggiungere utenti, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).
    - Per aggiornare il metodo di autenticazione di un utente, consulta [Impostare il tipo di autenticazione utente](https://help.tableau.com/current/online/it-it/users_set_auth_type.htm).