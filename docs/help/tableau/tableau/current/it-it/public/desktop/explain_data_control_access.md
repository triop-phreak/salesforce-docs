---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daf625bd0462191c00988d6c85b73c2031db464c76890fbcb2228f61dda74a50
title: Controllare l’accesso a Interpreta i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d0dfa2513d739565d3cb246f5bf6f17cb15391185facba638b8f056af6ae713
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Controllare l’accesso a Interpreta i dati

L’accesso a Interpreta i dati varia in base al ruolo del sito e alle autorizzazioni per i contenuti. Interpreta i dati è sempre disponibile per gli autori in Tableau Desktop. Gli autori con le autorizzazioni appropriate possono eseguire Interpreta i dati in modalità di modifica in Tableau Cloud e Tableau Server.

Gli autori possono anche controllare se Interpreta i dati è disponibile in modalità di visualizzazione nelle cartelle di lavoro pubblicate e quali tipi di spiegazioni vengono visualizzati.

Tieni presente che Interpreta i dati può far emergere valori da dimensioni e misure nell’origine dati che non sono rappresentate nella vista. In qualità di autore, devi eseguire Interpreta i dati e testare le spiegazioni risultanti per assicurarti che non vengano esposti dati sensibili nelle cartelle di lavoro pubblicate.

## Chi può accedere a Interpreta i dati

Interpreta i dati è abilitato per impostazione predefinita a livello di sito. Gli amministratori del server (Tableau Server) e gli amministratori del sito (Tableau Cloud) possono controllare se Interpreta i dati è disponibile per un sito. Per maggiori informazioni, consulta [Disabilitare o abilitare Interpreta i dati per un sito](https://help.tableau.com/current/public/desktop/it-it/explain_data_enable.htm).

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Modalità</th><th class="table--plain" style="text-align: left;">Chi può accedere</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Modalità di visualizzazione</b></p></td><td class="table--plain"><p>Gli utenti <b>Viewer</b>, <b>Explorer</b> e <b>Creator</b> di Tableau che dispongono dell’autorizzazione Esegui Interpreta i dati possono eseguire ed esplorare le spiegazioni di Interpreta i dati in modalità di visualizzazione.</p></td></tr><tr><td class="table--plain"><p><b>Modalità di modifica</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Gli utenti <b>Creator </b>di Tableau possono eseguire Interpreta i dati durante la modifica di una vista in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud o Tableau Server. Gli utenti <b>Explorer</b> che dispongono dell’autorizzazione Esegui Interpreta i dati e delle autorizzazioni di modifica possono eseguire Interpreta i dati durante la modifica di una cartella di lavoro in Tableau Cloud o Tableau Server.</p><p>Gli utenti Creator ed Explorer che dispongono delle autorizzazioni di modifica possono aprire nuovi fogli di lavoro per ulteriori analisi.</p><p>Possono anche utilizzare le impostazioni di Interpreta i dati per controllare chi può usare Interpreta i dati e quali elementi è in grado di visualizzare.</p></td></tr></tbody></table>

## Controllare chi può utilizzare Interpreta i dati e quali elementi può visualizzare

È necessario abilitare una combinazione di impostazioni per rendere disponibile Interpreta i dati in modalità di modifica e in modalità di visualizzazione in Tableau Cloud e Tableau Server.

### Modalità di modifica

Requisiti per gli autori per eseguire Interpreta i dati o modificare le impostazioni di Interpreta i dati in modalità di modifica:

- Impostazione del sito: Disponibilità di Interpreta i dati impostato su Abilita. Abilitato per impostazione predefinita.
- Ruolo del sito: Creator, Explorer (autorizzato a pubblicare).
- Autorizzazioni: funzionalità Esegui Interpreta i dati impostata su Consentito. Non specificato per impostazione predefinita. Se apri una cartella di lavoro (Tableau 2022.1 o versione precedente) che utilizzava questa autorizzazione in Tableau 2022.2 o versione successiva, dovrai reimpostare la funzionalità Esegui Interpreta i dati su Consentito.

**Nota:** la funzionalità Scarica dati completi per un utente Creator o Explorer (autorizzato a pubblicare) determina se per l’utente è visibile l’opzione Visualizza dati completi nelle spiegazioni dei valori estremi. Per gli utenti Viewer la funzionalità Scarica dati completi viene sempre negata. Tuttavia, tutti gli utenti possono visualizzare i dettagli a livello di record quando il tipo di spiegazione Valori estremi è abilitato nelle impostazioni di Interpreta i dati.

Gli utenti Creator ed Explorer con autorizzazioni di modifica e la funzionalità di autorizzazione Esegui Interpreta i dati possono accedere a **Impostazioni di Interpreta i dati**, che fornisce opzioni per controllare:

- I [tipi di spiegazioni visualizzati](#ControlExpTypes) nel riquadro Guida ai dati.
- I [campi inclusi o esclusi](#ControlFields) dall’analisi statistica.

Queste opzioni sono impostate per l’intera cartella di lavoro e possono essere configurate solo nella finestra di dialogo Impostazioni di Interpreta i dati.

### Modalità di visualizzazione

Requisiti per tutti gli utenti per eseguire Interpreta i dati in modalità di visualizzazione:

- Impostazione del sito: Disponibilità di Interpreta i dati impostato su Abilita. Abilitato per impostazione predefinita.
- Ruolo del sito: Creator, Explorer o Viewer
- Autorizzazioni: funzionalità Esegui Interpreta i dati impostata su Consentito. Non specificato per impostazione predefinita. Se apri una cartella di lavoro (Tableau 2022.1 o versione precedente) che utilizzava questa autorizzazione in Tableau 2022.2 o versione successiva, dovrai reimpostare la funzionalità Esegui Interpreta i dati su Consentito.

**Nota**: per visualizzare le spiegazioni degli Outlier rilevati nella Guida ai dati, gli utenti di una vista devono disporre dell’autorizzazione Interpreta i dati consentita per la cartella di lavoro o la visualizzazione. Il proprietario della cartella di lavoro dovrà aprire le impostazioni delle autorizzazioni per questa cartella di lavoro in Tableau Server o Tableau Cloud e concedere l’autorizzazione Interpreta i dati a tali utenti.

### Aprire la finestra di dialogo Impostazioni di Interpreta i dati

1. Dal menu Analisi scegli Impostazioni di Interpreta i dati. In alternativa, nel riquadro Guida ai dati, fai clic sull’icona delle impostazioni (in basso a destra).  
      
    ![Icona delle impostazioni di Interpreta i dati, raffigurata sotto forma di ingranaggio.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_settingsbutton.png)

### Includere o escludere i tipi di spiegazione visualizzati da Interpreta i dati

Gli utenti Creator ed Explorer che dispongono delle autorizzazioni di modifica possono scegliere di escludere (o includere) i tipi di spiegazione visualizzati per tutti gli utenti della cartella di lavoro.

1. Nella finestra di dialogo **[Impostazioni di Interpreta i dati](#OpenEXDsettings)** fai clic sulla scheda Tipi di spiegazione.  
      
    ![Elenco di tipi di spiegazione di Interpreta i dati con caselle di controllo per selezionare o deselezionare ciascun tipo.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_explanationtypes.png)
2. Nell’elenco dei tipi di spiegazione seleziona o deseleziona un tipo di spiegazione.
3. Fai clic su OK.

Testa l’impostazione salvando e chiudendo la cartella di lavoro pubblicata, quindi aprendo una vista dalla cartella di lavoro in modalità di visualizzazione. Seleziona un indicatore che in genere ha spiegazioni dei valori estremi, quindi esegui Interpreta i dati per controllare i risultati della spiegazione.

### Includere o escludere i campi utilizzati per l’analisi statistica

Gli utenti Creator o Explorer che dispongono delle autorizzazioni di modifica possono scegliere di escludere (o includere) i campi idonei per l’analisi.

1. Nel riquadro Guida ai dati (in basso a destra) scegli l’icona delle impostazioni. In alternativa, scegli il pulsante Modifica nella [vista Campi analizzati](https://help.tableau.com/current/public/desktop/it-it/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Pulsante Modifica nel riquadro Campi analizzati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_editfields.png)
2. Nella finestra di dialogo **[Impostazioni di Interpreta i dati](#OpenEXDsettings)** fai clic sulla scheda Campi.
3. Nell’elenco dei campi in Includi fai clic sulla freccia a discesa, quindi seleziona Automatico per includere un campo idoneo ogni volta che viene eseguito Interpreta i dati per la cartella di lavoro.  
      
    Tieni presente che i campi devono contenere meno di 500 valori univoci per essere inclusi nell’analisi.  
      
    ![Finestra Impostazioni di Interpreta i dati con una misura selezionata e il menu a discesa espanso per visualizzare le opzioni per includere o escludere il campo.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_excludefield.png)  
      
    Seleziona Non includere mai per escludere esplicitamente il campo.  
    Seleziona Non includere nessuno per eseguire un’analisi statistica sui dati senza considerare i campi.  
    Seleziona Ripristina per tornare alle impostazioni predefinite.
4. Fai clic su OK.

Testa l’impostazione salvando la cartella di lavoro pubblicata. Seleziona un indicatore, quindi esegui Interpreta i dati per controllare i risultati della spiegazione.

## Configura Tableau per consentire agli utenti di condividere spiegazioni tramite e-mail e Slack

Gli amministratori di Tableau possono controllare se le spiegazioni possono essere condivise in modalità di visualizzazione tramite e-mail o Slack con altri utenti di Tableau.

Segui questi passaggi per consentire le notifiche e la condivisione tramite e-mail e Slack in Tableau Cloud o Tableau Server:

1. Fai clic su Impostazioni.
2. Nella scheda Generale scorri fino alla sezione Gestisci notifiche.
3. Per Collaborazione, seleziona Condividi per Su Tableau, E-mail e Slack.

Per condividere spiegazioni tramite Slack, l’app Tableau deve essere configurata per la tua area di lavoro Slack. In Tableau Cloud la condivisione delle spiegazioni con Slack è abilitata per impostazione predefinita.

In Tableau Server, un amministratore dovrà configurare l’app Tableau per Slack. Per maggiori informazioni, consulta [Integrare Tableau con un’area di lavoro Slack](https://help.tableau.com/current/server/it-it/slack_admin.htm).