---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66ae393fa34b538a551dbffb6422e9bf6dd3185f6e5e8fcb2154e6982bb95901
title: Configurare SAML con Microsoft Entra ID
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/saml_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/it-it/saml_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ef0df42869298df454c62a8d4bdf2639f8f1f3ed87870b247a37d5d92098213
description: Configure Microsoft Entra ID as a SAML identity provider for Tableau Cloud or TCM.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML con Microsoft Entra ID

Se come provider di identità (IdP) SAML hai configurato Microsoft Entra ID, noto anche come Microsoft Azure Active Directory (Azure AD), utilizza le informazioni contenute in questo argomento insieme alla documentazione di Microsoft Entra per aggiungere Tableau Cloud o Tableau Cloud Manager (TCM) alle tue applicazioni Single Sign-On.

**Note:** 

- Questi passaggi riflettono un’applicazione di terze parti e sono soggette a modifiche a nostra insaputa. Se i passaggi qui descritti non corrispondono alle schermate che vedi nel tuo account IdP, usa i [passaggi generali di configurazione di SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#SAML), i insieme alla documentazione dell’IdP.
- A partire da febbraio 2022, l’autenticazione a più fattori (MFA) tramite il tuo provider di identità (IdP) SSO SAML è un requisito di Tableau.
- Le fasi di configurazione nell’IdP potrebbero seguire un ordine diverso rispetto a quello indicato in Tableau.

## Prerequisiti

Prima di poter configurare Tableau e SAML con Entra ID, il tuo ambiente deve avere le seguenti caratteristiche:

- [Soddisfare i prerequisiti](https://learn.microsoft.com/it-it/entra/identity/saas-apps/tableauonline-tutorial#prerequisites) come descritto nella documentazione Esercitazione: integrazione dell'accesso Single Sign-On di Microsoft Entra con Tableau Cloud

- [Creare un utente di prova di Microsoft Entra](https://learn.microsoft.com/it-it/entra/identity/saas-apps/tableauonline-tutorial#create-a-microsoft-entra-test-user) come descritto nella documentazione Esercitazione: integrazione dell'accesso Single Sign-On di Microsoft Entra con Tableau Cloud

## Fase 1. Inizio

In Tableau Cloud, esegui le seguenti operazioni:

1. Accedi al tuo sito Tableau Cloud come amministratore e seleziona Impostazioni > Autenticazione.
2. Nella scheda Autenticazione fai clic sul pulsante Nuova configurazione, seleziona SAML dall’elenco a discesa Autenticazione, quindi immetti un nome per la configurazione.
    
    ![Screenshot della pagina delle impostazioni di autenticazione del sito Tableau Cloud - pagina Nuova configurazione](/tableau/current/it-it/online/it-it/Img/saml_config_site3.png)
    
    **Nota:** Le configurazioni create prima di gennaio 2025 (Tableau 2024.3) non possono essere rinominate.

In alternativa, in TCM, esegui queste operazioni:

1. Accedi a TCM come amministratore cloud e seleziona Impostazioni > Autenticazione.
2. Seleziona la casella di controllo Abilita un metodo di autenticazione aggiuntivo e seleziona SAML dal menu a discesa Autenticazione.
3. Fai clic sulla freccia a discesa Configurazione (obbligatorio).

In Entra, esegui queste operazioni:

**Nota:** per TCM, si utilizza l'"applicazione Tableau Cloud" nell'IdP per configurare l'autenticazione TCM.

1. Accedi al [Centro di amministrazione di Microsoft Entra](https://entra.microsoft.com/) almeno come amministratore di applicazioni cloud.
2. Vai a Applicazioni aziendali > Nuova applicazione.
3. Nella pagina Sfoglia la Raccolta di Microsoft Entra, immetti "Tableau Cloud" nella casella di ricerca.
4. Seleziona Tableau Cloud: dai risultati di ricerca e nel pannello di destra, modifica facoltativamente il nome predefinito dell'istanza dell’applicazione e quindi fai clic su Crea.  
    **Note:** 
    
    - L'aggiunta dell'istanza dell'applicazione Tableau Cloud potrebbe richiedere alcuni minuti.
    - Quando si crea un'istanza dell'applicazione Tableau Cloud tramite la raccolta, SAML è l'unico tipo di configurazione supportato per l'integrazione con Tableau.
5. Nel riquadro di sinistra, vai a Single Sign-On.
6. Nella pagina Seleziona un metodo di Single Sign-On, seleziona SAML.
7. Nella pagina Imposta Single Sign-On con SAML, accanto a Configurazione SAML di base, fai clic su Modifica ed esegui le seguenti operazioni:
    
    1. Nella casella di testo Identificatore (ID entità), immetti il seguente URL segnaposto che modificherai nuovamente nella fase 3: `https://sso.online.tableau.com/public/sp/metadata?alias=<entityid>`
    2. Nella casella di testo URL di risposta, immetti il seguente URL segnaposto che modificherai nuovamente nella fase 3: `https://sso.online.tableau.com/public/sp/`
    3. Seleziona Salva.
8. Quindi, accanto a Certificato di firma SAML, fai clic su Modifica.
9. Fai clic su Scarica per scaricare il file XML dei metadati di federazione.
10. Infine, accanto a Attributi e attestazioni, seleziona Modifica per preparare la fase 2.2 di seguito.

## Fase 2. Configurare SAML in Tableau Cloud o in TCM

Dopo aver salvato il file di metadati SAML da Entra, come descritto nella sezione precedente, completa la seguente procedura.

**Per Tableau Cloud**

1. Torna in Tableau Cloud, nella pagina Nuova configurazione, sotto 2\. Caricamento dei metadati in Tableau, fai clic sul pulsante Scegli un file e seleziona il file di metadati SAML che hai salvato da Entra. I valori ID entità IdP e URL del servizio Single Sign-On verranno compilati automaticamente.
2. In 3\. Attributi della mappa copia i nomi degli attributi corrispondenti (asserzioni) dalla sezione Attributi e asserzioni di Entra:
    
    1. Nel campo Nome utente immetti il valore di asserzione corretto utilizzato dalla tua organizzazione. Ad esempio, la tua organizzazione potrebbe utilizzare `nameID`, `mail`, `userprincipalName`, l’URL `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` o un altro valore di asserzione.
    2. Per i restanti campi facoltativi, copia i nomi delle attestazioni URL.
3. In 4\. Scelta dell’impostazione predefinita per le viste incorporate (facoltativo), seleziona l’esperienza che desideri abilitare quando gli utenti accedono al contenuto Tableau incorporato.
4. Seleziona il pulsante Salva e continua.
5. Vai a 5\. Ottieni metadati di Tableau Cloud per preparare la fase 3.1 di seguito.

**Per TCM**

1. Torna in TCM. Nella pagina Autenticazione, in 2\. Caricamento dei metadati in Tableau, fai clic sul pulsante Scegli un file e seleziona il file di metadati SAML che hai salvato da Entra. I valori ID entità IdP e URL del servizio Single Sign-On verranno compilati automaticamente.
2. In 3\. Attributi della mappa copia i nomi degli attributi corrispondenti (asserzioni) dalla sezione Attributi e asserzioni di Entra:
    
    1. Nel campo Nome utente immetti il valore di asserzione corretto utilizzato dalla tua organizzazione. Ad esempio, la tua organizzazione potrebbe utilizzare `nameID`, `mail`, `userprincipalName`, l’URL `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` o un altro valore di asserzione.
    2. Per i restanti campi facoltativi, copia i nomi delle attestazioni URL.
3. Seleziona il pulsante Salva e continua.
4. Vai a 4\. Ottieni metadati di Tableau Cloud per preparare la fase 3.1 di seguito.

## Fase 3. Configurare l’applicazione Tableau Cloud nel tuo IdP

1. Torna a Entra, nella pagina Imposta Single Sign-On con SAML, accanto a Configurazione SAML di base, fai clic su Modifica ed esegui queste operazioni:
    
    1. Per Identificatore (ID entità), esegui una delle seguenti operazioni:
        
        - In 5\. Ottieni i metadati di Tableau Cloud, copia l’URL ID entità Tableau Cloud.
        - In 4\. Ottieni i metadati di Tableau Cloud, copia l’URL ID entità Tableau Cloud.
    2. Per URL di risposta, esegui una delle seguenti operazioni:
        
        - In 5\. Ottieni i metadati di Tableau Cloud, copia l’URL ACS Tableau Cloud.
        - In 4\. Ottieni i metadati di Tableau Cloud, copia l’URL ACS Tableau Cloud.
    3. Seleziona Salva.

## Fase 4. Verificare la configurazione SAML

In Entra, esegui queste operazioni:

- Assegna l'[Utente di prova Microsoft Entra](https://learn.microsoft.com/it-it/entra/identity/saas-apps/tableauonline-tutorial#assign-the-microsoft-entra-test-user) come descritto nella documentazione Esercitazione: integrazione dell'accesso Single Sign-On di Microsoft Entra con Tableau Cloud.

In Tableau Cloud o TCM, esegui le seguenti operazioni:

1. Aggiungi l'utente Entra a Tableau Cloud o a TCM per verificare la configurazione SAML.
    
    - Per aggiungere utenti in Tableau Cloud, consulta l’argomento [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
    - Per aggiungere utenti in TCM, consulta l’argomento [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).
2. Esegui _una_ di queste operazioni:
    
    - In Tableau Cloud, nella pagina Nuova configurazione, sotto 7\. Verifica configurazione fai clic sul pulsante Verifica configurazione.
    - In TCM, nella pagina Autenticazione, sotto 6\. Verifica configurazione fai clic sul pulsante Verifica configurazione.

È consigliabile testare la configurazione SAML per evitare eventuali scenari di blocco. La verifica della configurazione ti consente di assicurarti di aver configurato SAML correttamente prima di modificare il tipo di autenticazione degli utenti in SAML. Per testare correttamente la configurazione, assicurati che sia presente almeno un utente che puoi utilizzare per l’accesso, di cui è stato eseguito il provisioning nell’IdP e che è stato aggiunto a Tableau Cloud o TCM con il tipo di autenticazione SAML configurato.

## Note aggiuntive per il supporto di SAML con Microsoft Entra ID

- Per evitare di abilitare il single logout (SLO) avviato da SP, verifica che i metadati del provider di identità (IdP) caricati nelle impostazioni SAML di Tableau Cloud o TCM non contengano l'endpoint SLO. In alternativa, nei metadati dell'IdP caricati nelle impostazioni SAML di Tableau Cloud o TCM, puoi sostituire il valore "SingleLogoutService" esistente con "https://sso.online.tableau.com/public/idp/SSO".
- Se utilizzi il Single Sign-On avviato da IdP per l'applicazione, non fornire un valore “URL di accesso” nell'applicazione Tableau Cloud o TCM dalla raccolta in Entra. Specificare un valore per questo campo farà sì che venga ignorato il Single Sign-On avviato dall'IdP.
- Se configuri un [Utilizzo di un dominio personalizzato con Tableau Cloud](https://help.tableau.com/current/online/it-it/custom_domain.htm) per il tuo sito Tableau Cloud, devi aggiornare sia l’ID entità che l’URL ACS di Tableau Cloud nelle impostazioni dell’applicazione del tuo IdP per riflettere il dominio personalizzato. Ad esempio, se il dominio personalizzato è `analytics.example.com`, aggiorna questi URL in modo che utilizzino tale dominio anziché gli URL di Tableau Cloud predefiniti.
    
    Ad esempio, aggiorna **l’identificatore** (ID entità) e **l’URL di risposta** (URL ACS) di Entra ID.