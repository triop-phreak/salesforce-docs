---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0924bfa1c0142c0727e9b7f2739f24f17c62f92abb0ac503bc911e1d08bef3d2
title: Configurare l’app Tableau per Microsoft 365
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 482115af4b001c5d28377f3d410b4430e7268a5b23d462e7c7c5e9e89f8afff3
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Configurare l’app Tableau per Microsoft 365

L’app Tableau per Microsoft 365 consente agli utenti di osservare e comprendere i dati senza uscire dal flusso di lavoro.Con l’app Teams, gli utenti possono interagire con le viste (visualizzazioni) e le metriche di Tableau e ricevere riepiloghi e avvisi di Tableau Pulse per le metriche che seguono.Con gli add-on Word e PowerPoint, gli utenti possono aggiungere snapshot di viste e metriche ai propri documenti e diapositive e aggiornare tali snapshot per includere i dati più recenti.Con l’add-on Excel puoi esportare i dati dalle viste e dalle origini dati pubblicate di Tableau in un foglio di lavoro, aggiornarli su richiesta e ripubblicare i dati di Excel in Tableau Cloud.

In qualità di amministratore di Tableau, devi installare e configurare l’app per connettere il sito Tableau esistente alla tua distribuzione di Microsoft 365.Puoi installare l’app per Tableau Cloud direttamente dal marketplace delle app Microsoft.Per installare l’app per Tableau Server, scarica l’app ed eseguine il sideloading.

Per informazioni sull’utilizzo dell’app Tableau per Microsoft 365, consulta [Accedere ai contenuti di Tableau in Microsoft 365](https://help.tableau.com/current/server-linux/it-it/teams_explore.htm).Questo articolo illustra la configurazione dell’app.

Nota: se hai impostato la lingua in Tableau o Microsoft 365 su una lingua supportata da Tableau diversa dall’inglese (Stati Uniti), potresti vedere testo in inglese non localizzato.

## Vedi anche

- [Domande frequenti sull’app Tableau su GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [Note sulla versione su GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Esercitazione introduttiva su YouTube](https://www.youtube.com/watch?v=nsa123RgCO0)

## Prerequisiti

Per configurare l’app Tableau per Microsoft 365, ti servono le app, gli account e le configurazioni seguenti.

- Tableau Cloud oppure Tableau Server 2023.1 o versione successiva
- Un account amministratore del sito per Tableau Cloud o un account amministratore del server per Tableau Server
- Un abbonamento a Microsoft 365 per le aziende
- Microsoft Teams, Word e PowerPoint
- Un account amministratore di Microsoft 365
- Licenze utente sia per Tableau che per Microsoft 365 che siano mappate tra loro in base a uno degli attributi di mapping degli utenti
- Intervalli di indirizzi IP `4.152.0.0/15` e `20.2.0.0/16` aggiunti all’elenco consentiti (solo se il filtro IP è abilitato sul sito Tableau Cloud)

### Attributi di mapping degli utenti

Per consentire l’accesso Single Sign-On con Tableau, devi mappare gli account utente di Microsoft 365 agli account utente di Tableau.Puoi configurare questo mapping utilizzando gli attributi di Microsoft Teams SDK o del profilo Microsoft Entra di un utente.

#### Attributi di Microsoft Teams SDK

| Attributo | Descrizione |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/en-us/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | Indirizzo e-mail dell’utente di Microsoft Teams.In alcuni casi, questo valore è diverso dall’indirizzo e-mail definito in Microsoft Entra. |
| [User Principal Name](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | Modalità principale utilizzata dagli utenti per accedere a Microsoft Entra. |

#### Attributi del profilo di Microsoft Entra

| Attributo | Descrizione |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | Corrisponde all’attributo `user.mail` e rappresenta l’indirizzo e-mail dell’utente. |
| [Mail Nickname](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | Corrisponde all’attributo `user.mailNickname` e rappresenta un alias per l’utente. |
| [Employee ID](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | Corrisponde all’attributo `user.employeeId` e rappresenta un identificatore del dipendente assegnato dall’organizzazione. |
| [On-Premise Distinguished Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | Corrisponde all’attributo `user.onPremiseDistinguishedName` e rappresenta il nome distinto (DN) sincronizzato da un ambiente Active Directory locale. |
| [On-Premise User Principal Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | Corrisponde all’attributo `user.onPremiseUserPrincipalName` e rappresenta l’attributo userPrincipalName sincronizzato da un’istanza di Active Directory locale. |
| [On-premise SAM Account Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | Corrisponde all’attributo `user.onPremiseSamAccountName` e rappresenta l’attributo samAccountName sincronizzato da un’istanza di Active Directory locale. |
| [Extension Attribute X](https://learn.microsoft.com/en-us/graph/extensibility-overview?tabs=http) | Microsoft Entra consente di aggiungere fino a 15 attributi aggiuntivi al profilo Entra di un utente.Se il nome utente Tableau non esiste in Microsoft Entra, utilizza un attributo di estensione per memorizzare il nome utente Tableau per ogni utente Entra. |

### Prerequisiti aggiuntivi per Tableau Server

L’app Tableau utilizza le chiamate API per comunicare con Tableau Server e incorporare contenuto interattivo.Queste chiamate devono essere in grado di raggiungere Tableau Server.

- Se Tableau Server è protetto da un firewall, consenti le richieste HTTP in ingresso provenienti dagli intervalli IP 4.152.0.0/15 e 20.2.0.0/16.
- Assicurati che gli utenti possano accedere a Tableau Server nello stesso modo in cui accedono a Microsoft 365.
    - Se gli utenti devono utilizzare una VPN per accedere a Microsoft 365, Tableau Server deve essere accessibile dalla stessa VPN.
    - Se gli utenti possono accedere a Microsoft 365 dalla rete Internet pubblica, Tableau Server deve essere accessibile dalla rete Internet pubblica.
    - Se gli utenti possono accedere a Microsoft 365 tramite app per dispositivi mobili, Tableau Server deve essere accessibile dai dispositivi mobili.

## Installare l’app per Tableau Server

Per installare l’app per Tableau Server, devi innanzitutto modificare il manifest dell’app per personalizzare il nome host.Quindi puoi scegliere di installare l’app Microsoft Teams, gli add-on Word e PowerPoint o entrambi.Per installare l’app per Tableau Cloud, consulta la [Guida alla configurazione di Tableau Cloud](https://help.tableau.com/current/online/it-it/teams_set_up.htm).

### Scaricare e modificare il manifest dell’app

1. Da GitHub [scarica il manifest dell’app](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip).
2. Estrai i file dal file manifest `tableau-server-app-for-teams.zip`.
3. Apri il file `manifest.json` in un’editor di testo.
4. Cerca `*.online.tableau.com` in `manifest.json` e sostituisci il dominio con il nome host del tuo ambiente Tableau Server.Se l’URL di Tableau Server è `https://analytics.company.com`, il nome host sarà `analytics.company.com`.
5. Salva le modifiche apportate a `manifest.json`.
6. Comprimi i file nella cartella `tableau-app-for-teams-server` per creare un file zip che includa le modifiche.

### Distribuire l’app Teams

#### Caricare il manifest dell’app in Microsoft Teams

I criteri delle app dell’organizzazione determinano se sei autorizzato a installare le app di Microsoft Teams.Per installare le app, potrebbe essere necessario un account amministratore di Microsoft 365.

1. Apri l’[interfaccia di amministrazione di Microsoft Teams](https://admin.teams.microsoft.com).
2. Dal pannello di navigazione seleziona Teams apps > Manage apps.
3. Seleziona Actions > Upload new app.
4. Carica il file `tableau-server-app-for-teams.zip` che hai modificato.Riceverai un messaggio di conferma con un collegamento per gestire l’app.

#### Installare e aggiungere l’app per gli utenti

Puoi installare l’app per renderla disponibile a tutti gli utenti o a un sottoinsieme di essi.Puoi anche aggiungere l’app in modo che venga visualizzata nella barra dell’app per i tuoi utenti.

1. Apri l’[interfaccia di amministrazione di Microsoft Teams](https://admin.teams.microsoft.com).
2. Dal pannello di navigazione seleziona Teams apps > Setup policies.
3. In Installed apps seleziona Add apps, quindi aggiungi l’app Tableau.
4. Facoltativamente, in Pinned apps, seleziona Add apps, quindi aggiungi l’app Tableau.
5. Salva le modifiche.

Dopo aver aggiunto l’app Tableau, potrebbero essere necessarie fino a 24 ore prima che l’app sia disponibile per gli utenti.

### Installare gli add-on Word, Excel e PowerPoint

L’installazione dell’app per Microsoft Teams non comporta l’installazione degli add-on Word, Excel e PowerPoint.Gli add-on vengono installati separatamente nell’interfaccia di amministrazione di Microsoft 365.

1. Apri l’[interfaccia di amministrazione di Microsoft 365](https://admin.cloud.microsoft.com).
2. Dal riquadro di navigazione, seleziona Agents (Agenti) > All agents (Tutti gli agenti).
3. Seleziona Upload custom agent (Carica agente personalizzato).
4. Carica il file `tableau-server-app-for-teams.zip` che hai modificato.
5. Scegli se pubblicare l’app per tutti gli utenti o per utenti specifici e se preinstallare l’app.
6. Accetta le autorizzazioni.
7. Esamina e completa la distribuzione.

Dopo aver terminato la distribuzione, potrebbero essere necessarie fino a 72 ore prima che gli add-on siano disponibili per gli utenti.

## Configurare l’app Tableau

Dopo aver installato l’app Tableau, Microsoft Teams ti chiede di configurare l’app.Puoi configurare le informazioni del sito per connettere l’app al tuo sito Tableau.

### 1.Creare un’app connessa

L’app Tableau per Microsoft 365 utilizza un’app connessa per autenticare gli utenti con l’accesso Single Sign-On.Puoi creare questa app connessa in Tableau Cloud o Tableau Server.

1. In Tableau Cloud o Tableau Server crea un’app connessa con trust diretto.Per maggiori informazioni, consulta [Configurare le app connesse con trust diretto per Tableau Cloud](https://help.tableau.com/current/online/it-it/connected_apps_direct.htm) o [Configurare le app connesse con trust diretto per Tableau Server](https://help.tableau.com/current/server/it-it/connected_apps_direct.htm#create-a-connected-app).
    
    - Se limiti l’elenco consentiti dei domini per l’app connessa solo ai domini specificati, aggiungi i seguenti domini all’elenco consentiti.
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - Se gli utenti accederanno all’app da altre piattaforme Microsoft, aggiungi altri domini dall’elenco di [URL di Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide).
2. Abilita l’app connessa.
3. Genera un segreto dell’app connessa.
4. Copia l’ID client, l’ID segreto e il valore del segreto dell’app connessa.Salva questi valori.Saranno necessari per configurare il sito Tableau in Microsoft 365.

### 2.Aggiungere la configurazione del sito all’app Tableau

Quando apri l’app Tableau in Microsoft Teams, se non l’hai ancora configurata, viene visualizzata una schermata di configurazione.Per accedere alle opzioni di configurazione del sito in Word e PowerPoint, seleziona il pulsante Impostazioni nella parte inferiore del riquadro dell’add-on.

1. Per Etichetta, assegna un nome al sito.Questo nome viene visualizzato dagli utenti dell’app per Microsoft 365.Se non immetti un’etichetta, l’app visualizza il nome del sito.Questo campo è facoltativo.
2. Per Nome del sito Tableau immetti il nome così come appare nell’URL del sito.Ad esempio, per l’URL `https://us-west-2b.online.tableau.com/#/site/mysitename/home`, immetterai `mysitename`.Se connetti l’app a Tableau Server e desideri utilizzare il sito predefinito, lascia vuoto questo campo.
3. Per URL di base, immetti la parte dell’URL del sito che termina con `tableau.com`, ad esempio `https://us-west-2b.online.tableau.com`.
4. Per Attributo di mapping degli utenti, seleziona l’attributo di Microsoft Entra utilizzato per autenticare l’utente con l’accesso Single Sign-On.
5. Per ID app connessa, ID segreto app connessa e Valore segreto app connessa, incolla i valori che hai copiato quando hai creato l’app connessa.
6. Seleziona Aggiungi configurazione sito.

L’app Tableau testa la connessione prima di salvare i dettagli della configurazione.La configurazione del sito non verrà aggiunta se l’app non riesce a connettersi a Tableau.Questo errore potrebbe dipendere dal fatto che l’app connessa non riesce a eseguire l’autenticazione, l’app connessa non è abilitata, le informazioni sul sito non sono corrette o l’account utilizzato non è un account amministratore di Tableau.Potrebbe anche significare che l’app non riesce a raggiungere Tableau Server perché è protetto da un firewall.

## Aggiungere o eliminare configurazioni di siti

Dopo aver aggiunto una configurazione di sito, puoi aggiungere altri siti o eliminarne una esistente.

1. Nell’app Tableau per Microsoft Teams seleziona la scheda Configurazione.In alternativa, nel riquadro dell’add-on Word o PowerPoint, seleziona il pulsante **Settings** (Impostazioni).
2. In Configurazione seleziona la scheda Configurazione del sito Tableau.
3. Per aggiungere un sito, seleziona Aggiungi dettagli sito.In alternativa, per rimuovere un sito, seleziona l’icona di eliminazione per tale sito.Per visualizzare queste opzioni, devi essere un amministratore del sito Tableau a cui sei attualmente connesso.