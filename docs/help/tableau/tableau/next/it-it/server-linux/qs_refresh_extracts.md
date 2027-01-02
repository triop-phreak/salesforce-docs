---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2232528986a2ce50a5396fca806f0b84e33ea26a3bfcd18416f20ac7206b0765
title: "Guida introduttiva: Aggiornare le estrazioni in una pianificazione"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e79857c0e3040af1563cf5b9f38dd5f017d250c7041d2f3eb423bf5a1c31b63
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Passa al contenuto principale](#main-content)

# Guida introduttiva: Aggiornare le estrazioni in una pianificazione

Per le cartelle di lavoro pubblicate che si connettono alle estrazioni dei dati, è possibile impostare il server per l’aggiornamento delle estrazioni in una pianificazione ricorrente, in modo che tutte le cartelle di lavoro connesse ad esse visualizzino sempre i dati più aggiornati.

Per pianificare gli aggiornamenti è necessario disporre delle autorizzazioni di amministratore o proprietario dei dati.

**Nota:** questo argomento si applica alle estrazioni pubblicate su Tableau Server. Per Tableau Cloud, il modo in cui aggiorni le estrazioni varia a seconda dei dati sottostanti a cui esse si connettono. Per maggiori informazioni, consulta [Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm).

## 1 Impostare una pianificazione nel server

Accedi al server, vai alla pagina Pianificazioni e fai clic **su Nuova pianificazione**.

![Elenco di aggiornamenti delle estrazioni pianificati.](/tableau/next/it-it/server-linux/it-it/Img/refresh_extracts1.png)

Tableau offre alcune pianificazioni di aggiornamento. Puoi creare le altre pianificazioni che ti occorrono.

## 2 Abilitare gli aggiornamenti delle estrazioni e le e-mail relative agli errori

In qualità di server o amministratore del sito, puoi abilitare le pianificazioni, nonché inviare una notifica tramite e-mail quando gli aggiornamenti delle estrazioni hanno esito negativo.

Seleziona Impostazioni, quindi passa alla pagina Generale.

- In Notifica e-mail, seleziona Invia un’e-mail ai proprietari dell’origine dati e della cartella di lavoro quando gli aggiornamenti pianificati hanno esito negativo.
- In Credenziali incorporate, seleziona entrambe le caselle di controllo per consentire ai publisher di incorporare le credenziali e pianificare gli aggiornamenti delle estrazioni.
    
    ![Impostazioni generali con caselle di controllo per le notifiche e-mail e credenziali incorporate.](/tableau/next/it-it/server-linux/it-it/Img/refresh_extracts2.png)

## 3 Pubblicare una cartella di lavoro con un’estrazione

In Tableau Desktop, seleziona **Server** > **Pubblica cartella di lavoro**. Accedi al server se non l’hai ancora fatto. Nella finestra di dialogo **Pubblica cartella di lavoro su Tableau Server**, fai clic su **Pianificazioni e autenticazione**. In **Pianificazione di estrazione**, seleziona la pianificazione dall’elenco.

![Un modulo per pubblicare una cartella di lavoro su Tableau Server con opzioni per impostare una pianificazione aggiornamento.](/tableau/next/it-it/server-linux/it-it/Img/refresh_extracts3.png)

Se i dati originali richiedono l’autenticazione, sarà inoltre necessario selezionare la modalità di accesso degli utenti.

## 4 Monitorare le prestazioni dell’aggiornamento

È possibile monitorare le attività pianificate visualizzando **Attività in background per estrazioni** nella pagina **Stato**.

![Un elenco di elementi sullo stato del server, comprese le attività in background per le estrazioni.](/tableau/next/it-it/server-linux/it-it/Img/refresh_extracts4.png)