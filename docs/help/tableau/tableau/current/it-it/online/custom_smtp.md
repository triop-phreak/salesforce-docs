---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4928c43427baec08e7a773b93205133a9746efb51b615feaf9315d092ecfead
title: Utilizzare un server SMTP personalizzato per le notifiche e-mail
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/it-it/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 794b1566b22a701da4fa34a2f45050812b05db96cf603cbe687b0d4eb689f242
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[Passa al contenuto principale](#main-content)

# Utilizzare un server SMTP personalizzato per le notifiche e-mail

Tableau Cloud invia notifiche e-mail quando gli utenti sottoscrivono cartelle di lavoro e viste o ricevono avvisi basati sui dati. Per impostazione predefinita, queste e-mail provengono da un server e-mail integrato in Tableau (`@cloudmail.tableau.com`).

Puoi aggiornare questa impostazione per instradare le e-mail tramite il tuo server SMTP (Simple Mail Transfer Protocol). Con un server personalizzato, le notifiche provengono dal tuo dominio e gli allegati delle sottoscrizioni possono avere una dimensione massima di 10 MB anziché dei 2 MB predefiniti. Tableau Cloud supporta l’autenticazione di base e OAuth 2.0 per Microsoft SMTP.

## Prerequisiti

Prima di utilizzare un server di posta personalizzato, verifica di disporre dell’accesso come amministratore del sito. Il gateway e-mail e i filtri antispam della tua organizzazione devono consentire l’invio di e-mail dai valori di dominio e mittente specifici configurati nelle impostazioni del sito.

La tua rete deve inoltre consentire il traffico in entrata proveniente da questi indirizzi IP Tableau Cloud dedicati:

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

Raccogli le informazioni richieste a seconda del metodo di autenticazione:

### Requisiti per l’autenticazione di base

- **Indirizzo del server SMTP.** Ad esempio, `mail.example.com`.
- **Numero porta.** Usa la porta `587` per una consegna sicura.
- **Nome utente e password.** Questa è l’identità per l’account della cassetta postale mittente.

### Requisiti per OAuth 2.0 per Microsoft SMTP

- **Indirizzo del server SMTP.** In genere `smtp.office365.com`.
- **Numero porta.** Usa la porta `587` per una consegna sicura.
- **Credenziali e autorizzazioni API dell’app Microsoft Entra.** È necessario un `Tenant ID`, un `Client ID` e un `Client Secret`. L’amministratore Microsoft deve registrare l’applicazione nell’interfaccia di amministrazione di Microsoft Entra e assegnare le autorizzazioni e-mail specifiche necessarie per l’accesso SMTP. Se il team non ha ancora configurato queste impostazioni, consulta [Autenticare un’applicazione IMAP, POP o SMTP utilizzando OAuth](https://help.tableau.com/current/online/it-it/%3Chttps://learn.microsoft.com/it-it/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the- pop-imap-or-smtp-permissions-to-your-microsoft-entra-application>) (in inglese) in Microsoft Learn per la procedura esatta di assegnazione delle autorizzazioni.

**Nota:** questi requisiti si riferiscono a un’applicazione di terze parti e possono variare a nostra insaputa. Se i nomi dei campi o le etichette non corrispondono a quelli nell’interfaccia di amministrazione di Microsoft Entra, fai riferimento alla documentazione Microsoft.

## Configurare impostazioni SMTP personalizzate in Tableau Cloud

Per utilizzare un server SMTP personalizzato per il sito:

1. Accedi al sito Tableau Cloud come amministratore del sito.
2. Nel riquadro di navigazione seleziona Impostazioni.
3. Nella scheda Generale scorri fino alla sezione Personalizza le notifiche e-mail.
4. Seleziona l’opzione Utilizza il tuo server SMTP (i collegamenti rimandano al dominio impostato).
5. Immetti l’indirizzo del server di posta nel campo Indirizzo server SMTP.
6. Immetti la porta di rete nel campo Numero porta.
7. Seleziona una delle scelte per Metodo di autenticazione SMTP:
    
    - **Autenticazione di base:** immetti Nome utente e Password per l’account e-mail.
    - **OAuth 2.0 per Microsoft SMTP:** immetti i valori relativi a tenant Microsoft, ID client e Segreto client esattamente come appaiono nell’interfaccia di amministrazione di Microsoft Entra.
8. Immetti il nome di dominio che vuoi far utilizzare da Tableau Cloud per i collegamenti ipertestuali di navigazione nel campo Dominio utilizzato per i collegamenti.
9. Immetti un Nome del mittente dell’e-mail e un Nome locale dell’e-mail o indirizzo e-mail per personalizzare la riga Da delle notifiche.
10. Seleziona la casella di controllo Include i collegamenti nelle e-mail di notifica. se desideri includere i collegamenti a Tableau Cloud. È sempre incluso un collegamento per l’annullamento della sottoscrizione.
11. Seleziona Salva.

## Informazioni di riferimento per SMTP

Utilizza questa tabella per mappare le impostazioni della posta ai campi in Tableau Cloud:

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 70%;"><col></colgroup><tbody><tr><th>Nome del campo</th><th>Descrizione</th></tr><tr><td>Indirizzo server SMTP</td><td>L’indirizzo del server di posta in uscita. Ad esempio, <code>smtp.office365.com</code>.</td></tr><tr><td>Numero porta</td><td>La porta di rete utilizzata dal server per la posta sicura.</td></tr><tr><td>Metodo di autenticazione SMTP</td><td>Il tipo di sicurezza per la tua cassetta postale. Seleziona <span class="uicontrol">Autenticazione di base</span> o <span class="uicontrol">OAuth 2.0 per Microsoft SMTP</span>.</td></tr><tr><td>Tenant</td><td>L’ID tenant per la registrazione dell’app Microsoft. Questo campo viene visualizzato solo per OAuth 2.0.</td></tr><tr><td>ID client</td><td>L’ID applicazione per la registrazione dell’app Microsoft. Questo campo viene visualizzato solo per OAuth 2.0.</td></tr><tr><td>Segreto client</td><td>Il valore del segreto, noto anche come password dell’applicazione, generato per la registrazione dell’app Microsoft. Questo campo viene visualizzato solo per OAuth 2.0.</td></tr><tr><td>Dominio utilizzato per i collegamenti</td><td>Il nome di dominio che <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> aggiunge ai collegamenti di navigazione all’interno delle tue e-mail.</td></tr><tr><td>Nome del mittente dell’e-mail</td><td>Il nome visualizzato dagli utenti nella riga Da della loro Posta in arrivo. Ad esempio, <code>Internal Analytics Alerts</code>.</td></tr><tr><td>Nome locale dell’e-mail o indirizzo e-mail</td><td>L’indirizzo e-mail che invia i messaggi, ad esempio <code>no-reply@yourdomain.com</code>.</td></tr><tr><td>Include i collegamenti nelle e-mail di notifica</td><td>L’opzione per aggiungere nuovamente i collegamenti alla vista all’interno del testo dell’e-mail. È sempre incluso un collegamento per l’annullamento della sottoscrizione.</td></tr></tbody></table>

## Ripristinare il server e-mail predefinito di Tableau

Per interrompere l’utilizzo della configurazione SMTP personalizzata, seleziona l’opzione relativa al server e-mail predefinito di Tableau nelle impostazioni del sito.

Verifica che i criteri di sicurezza della tua organizzazione consentano il traffico proveniente da questi indirizzi per evitare il blocco degli account utente ed errori di recapito:

- **Dominio predefinito:** `@cloudmail.tableau.com`
- **Indirizzi IP predefiniti:** `54.240.86.205`, `54.240.86.204`, `54.240.119.142`, e `54.240.119.141`

## Risoluzione dei problemi delle connessioni SMTP personalizzate

### Allegati e-mail mancanti o parziali

I server SMTP personalizzati supportano allegati delle sottoscrizioni fino a 10 MB. Se una cartella di lavoro supera queste dimensioni, Tableau Cloud tenta di inviare un allegato parziale. Se l’allegato è ancora troppo grande per essere recapitato, il sottoscrittore riceve una notifica di errore.

### Invio delle e-mail interrotto

Se la password dell’account SMTP personalizzato viene modificata o il segreto client Microsoft scade, l’handshake di autenticazione non riesce e Tableau Cloud smette di inviare notifiche. Per evitare interruzioni del servizio, esamina regolarmente il ciclo di vita delle credenziali.