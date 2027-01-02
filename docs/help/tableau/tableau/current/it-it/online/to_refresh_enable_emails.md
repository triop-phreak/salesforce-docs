---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a657aff01646c45b0633f5b0314d01a463125d2d485267a178e3114aae57b178
title: Abilitare la notifica degli errori relativi agli aggiornamenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_refresh_enable_emails.md
canonical_url: https://help.tableau.com/current/online/it-it/to_refresh_enable_emails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50b9981f53e5dbdd07b15fcf2ce52c3eaccc16912e559da7a8a4b57484531945
description: Enable refresh failure notification emails for content owners.
---
[Passa al contenuto principale](#main-content)

# Avvisare quando l’aggiornamento dell’estrazione non va a buon fine

Un aggiornamento dell’estrazione pianificato può non essere completato per diversi motivi, ad esempio credenziali incorporate o percorsi di file non aggiornati. Per gli aggiornamenti pianificati eseguiti direttamente da Tableau Cloud, dopo che un aggiornamento non è riuscito per cinque volte consecutive, Tableau Cloud sospende la pianificazione finché un amministratore del sito o un proprietario dell’origine dati non esegue un’azione per risolvere il problema.

Un amministratore del sito può abilitare Tableau Cloud affinché invii e-mail al proprietario di un’origine dati quando l’aggiornamento dell’estrazione pianificato non viene completato correttamente. Il proprietario dell’origine dati può quindi disattivare singolarmente le e-mail nelle impostazioni del proprio account.

L’e-mail contiene le seguenti informazioni:

- Il nome dell’estrazione o della cartella di lavoro.
- Data e ora dell’ultimo aggiornamento riuscito. In alternativa, se l’ultimo aggiornamento risale a 14 giorni fa, l’e-mail mostra "non negli ultimi _N_ giorni".
- Il numero di aggiornamenti consecutivi non riusciti.
- Un’azione consigliata da intraprendere per risolvere la causa dell’errore, ad esempio l’aggiornamento di credenziali incorporate o un percorso di file, e un collegamento a Tableau Cloud per eseguire l’azione.

Quando si ricevono e-mail sulle origini dati aggiornate da Tableau Bridge, ci saranno alcune differenze. Per ulteriori informazioni, consulta [Differenze per gli aggiornamenti di Tableau Bridge](#sync)più avanti in questo argomento.

## Abilitare la notifica degli errori relativi agli aggiornamenti

In qualità di amministratore di un sito, hai la possibilità di abilitare (o disabilitare) le e-mail di notifica relative a errori di aggiornamento per il tuo sito utilizzando la procedura seguente.

1. Accedi a Tableau Cloud come amministratore del sito e fai clic su Impostazioni.
2. In Gestisci notifiche seleziona o deseleziona la caselle di controllo per consentire o disabilitare le notifiche per tutti gli utenti del sito.

Se abiliti le e-mail relative agli errori di aggiornamento, i singoli utenti possono scegliere di non ricevere tali e-mail nelle impostazioni del proprio account.

## E-mail sugli errori di aggiornamento per contenuti di proprietà di altri

**Nota:** questa opzione non è disponibile per le origini dati pubblicate create o aggiornate da Bridge.

Per impostazione predefinita, solo i proprietari dei contenuti ricevono notifiche in caso di problemi durante l’aggiornamento di un’estrazione. Tuttavia, anche altri utenti possono scegliere facoltativamente di ricevere notifiche quando l’aggiornamento dell’estrazione non riesce.

Se un altro utente desidera abilitare le notifiche e-mail quando un’estrazione non ha esito positivo, può aprire il menu contestuale (**...**) nella dashboard delle estrazioni, selezionare Notifica degli errori di estrazione e selezionare **Sì** per ricevere notifiche, oppure **No** per interrompere le notifiche.

![Menu contenente la notifica degli errori delle estrazioni](/tableau/current/it-it/online/it-it/Img/extract_failure_notify_menu.png "menu di scelta rapida")

**Nota**: se l’utente corrente è il proprietario dell’estrazione, non è possibile attivare o disattivare le notifiche di errore utilizzando il menu di scelta rapida.

## Differenze per gli aggiornamenti di Tableau Bridge

Per le origini dati aggiornate tramite Tableau Bridge, le notifiche possono variare. Per maggiori informazioni, consulta [Gestire gli avvisi per Tableau Bridge](https://help.tableau.com/current/online/it-it/to_bridge_alerts.htm).