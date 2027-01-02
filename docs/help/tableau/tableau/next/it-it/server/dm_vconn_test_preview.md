---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4932f4eeb29cf96f9d3440dcc83496b50b2d9852f0cb145012e3f681d6ce1e0
title: Testare la sicurezza a livello di riga con Anteprima come utente
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4b60fc158de6bc393cab2121ec23e9115c743936b9aab6e3c94db54aaa58cf4
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Testare la sicurezza a livello di riga con Anteprima come utente

Utilizza Anteprima come utente per testare il tuo criterio dati. Puoi vedere i dati come verranno visualizzati dall’utente e assicurarti che la sicurezza a livello di riga funzioni come previsto. Questa funzionalità è utile quando il criterio dati ti impedisce di visualizzare le righe nella tabella (ad esempio, se solo i venditori possono vedere le righe e tu non sei un venditore).

Per visualizzare in anteprima i dati quando è applicato un criterio dati:

1. Seleziona una tabella.
2. Nella sezione Dettagli tabella seleziona la casella di controllo Con criterio applicato.
3. Fai clic su Anteprima come utente, quindi seleziona un gruppo (facoltativo) e un utente.
4. Verifica che il criterio mostri i dati corretti per l’utente nei dettagli della tabella.
5. Ripeti l’operazione per altri utenti in base alle esigenze.

> [!TIP]
> 
> **Suggerimento:** in Dettagli tabella fai clic su ![Icona del riquadro che mostra l’intervallo di valori in una colonna per un criterio dati.](/tableau/next/it-it/server/it-it/Img/ipa_Panes_show_16px_medium.png) per mostrare l’intervallo di valori per una colonna, inclusi i valori visualizzati e quelli filtrati dal criterio dati. Seleziona una o due colonne che siano buoni indicatori del corretto filtro dei dati da parte del criterio.

## Chi può farlo

Per testare una connessione virtuale, devi

- avere le credenziali per il database a cui si connette la connessione virtuale e
- essere un amministratore del server o del sito oppure un utente Creator.

## Fase successiva

Dopo aver testato il criterio dati, quando sei pronto per condividere la connessione virtuale con altri utenti, consulta [Pubblicare una connessione virtuale e impostare le autorizzazioni](https://help.tableau.com/v0.0/server/it-it/dm_vconn_publish_save.htm).