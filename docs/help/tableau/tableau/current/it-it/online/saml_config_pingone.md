---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05cf89012c33777433effae085cecffe3453495dda52f316a065d41fd3052d74
title: Configurare SAML con PingOne
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/saml_config_pingone.md
canonical_url: https://help.tableau.com/current/online/it-it/saml_config_pingone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 909050064191500dbd90d7598f6336e7a15c7a28e5794e4d3b1770f18a21cfd2
description: Configure PingOne as a SAML identity provider for Tableau Cloud or TCM.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML con PingOne

Se utilizzi PingOne come provider di identità SAML (IdP), puoi utilizzare le informazioni contenute in questo argomento per configurare l’autenticazione SAML per Tableau Cloud o Tableau Cloud Manager (TCM).

**Note:** 

- Questi passaggi riflettono un’applicazione di terze parti e sono soggette a modifiche a nostra insaputa. Se i passaggi qui descritti non corrispondono alle schermate che vedi nel tuo account IdP, usa i [passaggi generali di configurazione di SAML](https://help.tableau.com/current/online/it-it/saml_config_site.htm#SAML), i insieme alla documentazione dell’IdP.
- A partire da febbraio 2022, l’autenticazione a più fattori (MFA) tramite il tuo provider di identità (IdP) SSO SAML è un requisito di Tableau.
- Le fasi di configurazione nell’IdP potrebbero seguire un ordine diverso rispetto a quello indicato in Tableau.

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

In PingOne, esegui le seguenti operazioni:

**Nota:** per TCM, si utilizza l'"applicazione Tableau Cloud" nell'IdP per configurare l'autenticazione TCM.

1. Apri una nuova scheda o finestra del browser, accedi al tuo account PingOne, quindi fai clic sulla scheda Applicazioni.
2. In Catalogo applicazioni cerca e seleziona Tableau Cloud.
3. Fai clic sul pulsante Configurazione, il pulsante Salva e pubblica, quindi sul collegamento Scarica accanto a Metadati SAML e infine salva il file di metadati SAML di PingOne sul tuo computer.
    
    ![](/tableau/current/it-it/online/it-it/Img/saml_config_pingone3.png)

## Fase 2. Configurare SAML in Tableau Cloud o Tableau Cloud Manager

Dopo aver scaricato il file di metadati SAML da PingOne, come descritto nella sezione precedente, completa la seguente procedura.

**Per Tableau Cloud**

1. Torna in Tableau Cloud, nella pagina Nuova configurazione, in 2\. Carica i metadati in Tableau, fai clic sul pulsante Scegli un file e seleziona il file di metadati SAML che hai scaricato dal tuo account PingOne.
2. Procedi alla Fase 3. Mappare gli attributi, e completa le fasi restanti come descritto.
3. In 4\. Scegli l’impostazione predefinita per le viste incorporate, puoi facoltativamente selezionare la modalità di autenticazione degli utenti nelle viste incorporate.
4. Fai clic sul pulsante Salva e continua.
5. In 5\. Ottieni i metadati di Tableau Cloud, fai clic sul pulsante Esporta metadati e salva il file di metadati di Tableau sul computer.
    
    Per impostazione predefinita, il nome file è **saml\_sp\_metadata.xml**.

**Per TCM**

1. Torna in Tableau Cloud Manager, nella pagina Autenticazione, sotto 2\. Carica i metadati in Tableau, fai clic sul pulsante Scegli un file e seleziona il file di metadati SAML che hai scaricato dal tuo account PingOne.
2. Procedi alla Fase 3. Corrispondenza delle asserzioni, e completa le restanti fasi come descritto.
3. Fai clic sul pulsante Salva e continua.
4. In 4\. Ottieni i metadati di Tableau Cloud, fai clic sul pulsante Esporta metadati e salva il file di metadati di Tableau sul computer.
    
    Per impostazione predefinita, il nome file è **saml\_sp\_metadata.xml**.

## Fase 3. Configurare l’”applicazione Tableau Cloud“ nel tuo IdP

**Nota:** per TCM, si utilizza l'"applicazione Tableau Cloud" nell'IdP per configurare l'autenticazione TCM.

1. Torna al tuo account PingOne, nell’applicazione Tableau Cloud, passa a Configurazione.
2. Nella pagina 1\. Istruzioni SSO, fai clic su Continua al passaggio successivo.
3. Nella pagina 2\. Configurazione connessione, per Carica metadati, fai clic su Seleziona file e carica il file di metadati di Tableau Cloud o TCM salvato da Tableau Cloud o TCM.
4. Fai clic su Continua al passaggio successivo.

Quando importi i metadati di Tableau Cloud o TCM come parte della configurazione SAML PingOne, il certificato incorporato nei metadati non viene applicato alla definizione dell’applicazione IdP. Ciò può causare il seguente errore quando gli utenti si disconnettono dal sito SAML:

_Sembra che il certificato di firma non sia stato configurato._

### Configurare il certificato PingOne

Per risolvere l’errore di disconnessione puoi scaricare il certificato da Tableau Cloud o TCM, convertirlo dalla codifica DER in codifica Base 64 e quindi caricarlo in PingOne.

I passaggi per la conversione del certificato sono specifici di Windows.

In Tableau Cloud esegui queste operazioni:

1. Torna a Tableau Cloud, verifica che SAML sia selezionato e che sia visualizzata la pagina Nuova configurazione.
2. In 5\. Ottieni i metadati di Tableau Cloud, per Metodo 2: copia i metadati e scarica il certificato, fai clic sul pulsante Scarica il certificato e salva il file .cer sul computer.
    
    ![](/tableau/current/it-it/online/it-it/Img/saml_config_pingone5.png)

In alternativa, in TCM, esegui queste operazioni:

1. Torna a TCM, verifica che SAML sia selezionato e che sia visualizzata la pagina Autenticazione.
2. In 4\. Ottieni i metadati di Tableau Cloud, per Metodo 2: copia i metadati e scarica il certificato, fai clic sul pulsante Scarica il certificato e salva il file .cer sul computer.
    
    ![](/tableau/current/it-it/online/it-it/Img/saml_config_pingone5.png)

Sul tuo computer esegui le operazioni indicate di seguito:

1. Fai doppio clic sul file .cer scaricato, quindi fai clic su Apri.
2. Nella finestra di dialogo Certificato, seleziona la scheda Dettagli e fai clic su Copia su file.
3. Nella procedura guidata per l’esportazione dei certificati, esegui le operazioni indicate di seguito:
    
    1. Fai clic su Avanti nella schermata di apertura, quindi seleziona Codifica Base 64 X.590 (.CER).
    2. Fai clic su Avanti e specifica il nome e il percorso del file da esportare.
    3. Fai clic su Avanti, controlla le informazioni di riepilogo, quindi fai clic su Fine.

In PingOne, esegui le seguenti operazioni:

1. Nell’account PingOne, torna alle pagine di configurazione dell’applicazione per Tableau Cloud o TCM.
2. Nella fase 2. Configurazione della connessione, per Certificato di verifica, fai clic su Scegli file e carica il nuovo file con estensione .cer creato.
    
    ![](/tableau/current/it-it/online/it-it/Img/saml_config_pingone6.png)

## Fase 4. Verificare la configurazione SAML

In PingOne, esegui le seguenti operazioni:

- Aggiungi un utente di esempio a PingOne e assegnalo all’applicazione Tableau Cloud o TCM.

In Tableau Cloud, esegui le seguenti operazioni:

1. Aggiungi l’utente PingOne a Tableau Cloud per verificare la configurazione SAML.
    
    - Per aggiungere utenti in Tableau Cloud, consulta l’argomento [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
    - Per aggiungere utenti in TCM, consulta l’argomento [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).
2. Esegui _una_ di queste operazioni:
    
    - In Tableau Cloud, sotto 7\. Verifica configurazione fai clic sul pulsante Verifica configurazione.
    - In TCM, nella pagina Autenticazione, sotto 6\. Verifica configurazione fai clic sul pulsante Verifica configurazione.

È consigliabile testare la configurazione SAML per evitare eventuali scenari di blocco. La verifica della configurazione ti consente di assicurarti di aver configurato SAML correttamente prima di modificare il tipo di autenticazione degli utenti in SAML. Per testare correttamente la configurazione, assicurati che sia presente almeno un utente che puoi utilizzare per l’accesso, di cui è stato eseguito il provisioning nell’IdP e che è stato aggiunto a Tableau Cloud o TCM con il tipo di autenticazione SAML configurato.

## Fase 5. Aggiungere altri utenti al sito Tableau Cloud abilitato per SAML o a TCM

Per aggiungere altri utenti al tuo sito, segui i passaggi indicati di seguito. La procedura descritta in questa sezione viene eseguita nella pagina Utenti di Tableau Cloud o TCM.

1. Dopo aver completato la procedura sopra descritta, dal riquadro di sinistra, vai alla pagina Utenti.
2. Segui la procedura descritta nell’argomento:
    
    - [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm) per Tableau Cloud
    - [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm) per TCM