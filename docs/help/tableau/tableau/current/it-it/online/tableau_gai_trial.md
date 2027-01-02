---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8b1f99ce58663f0a3d009f58ed37668a1a014b11d2d13e5e859d4969019b7b1
title: Provare Tableau Agent in Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/it-it/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45b16e2d24087abd70cde89ee275d00ad4c8dd660a0c9af7eb58fa48009c7071
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Provare Tableau Agent in Pulse

**Nota:** Domande e risposte avanzate (Scopri) è stato rinominato in Tableau Agent in Pulse.La funzionalità rimane la stessa.È cambiato solo il nome.Vedrai la modifica del nome nelle prossime versioni.

Prova l’IA è una versione di prova di 60 giorni di funzionalità selezionate di Tableau Agent per siti Tableau Cloud esistenti.Questa versione di prova include Tableau Agent in Pulse.Con Tableau Agent in Pulse, gli utenti hanno a disposizione un metodo colloquiale per esplorare gruppi di metriche e ottenere informazioni dettagliate.Durante la versione di prova, non c’è limite al numero di domande che gli utenti possono fare.Per maggiori informazioni su Tableau Agent in Pulse, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm).

Al di fuori del periodo di validità della versione di prova, Tableau Agent in Pulse richiede un’edizione in licenza di Tableau+.Alla scadenza della versione di prova, contatta il tuo addetto alle vendite per acquistare un’edizione in licenza di Tableau+ e offrire ai tuoi utenti un accesso continuo.

Prova l’IA è l’unico modo per testare Tableau Agent in Pulse in un sito Tableau esistente.Prova l’IA non fornisce l’accesso ad altre funzionalità di IA in Tableau, come Tableau Agent nel Web authoring o Tableau Agent nelle dashboard.L’unico modo per testare queste funzionalità di IA in Tableau consiste nell’utilizzare una versione di prova di un nuovo sito Tableau Cloud.Non c’è modo di testare queste funzionalità su un sito Tableau esistente.Per maggiori informazioni, consulta [Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#GenAI_trial).

Le due funzionalità aggiuntive di IA in Tableau per Tableau Pulse sono i riepiloghi delle informazioni dettagliate e la corrispondenza semantica quando si fanno domande.Queste funzionalità sono disponibili senza un’edizione in licenza di Tableau+, quindi non hai bisogno di attivarle con Prova l’IA.

## In che modo IA in Tableau protegge i tuoi dati

Tableau Agent in Pulse si basa su Salesforce Einstein Trust Layer, che mantiene i tuoi dati al sicuro.Inoltre, Tableau Agent in Pulse utilizza Azure OpenAI per garantire la residenza e la geoscalabilità dei dati.Einstein Trust Layer rileva dati sensibili come le informazioni di identificazione personale (PII) e maschera automaticamente tali informazioni prima di inviare i prompt al modello linguistico di grandi dimensioni (LLM).I tuoi dati non vengono conservati dal provider del modello LLM né utilizzati per addestrare questo modello.Per maggiori informazioni sul modo in cui IA in Tableau protegge i tuoi dati, consulta [IA in Tableau e utilizzo dei dati](https://help.tableau.com/current/tableau/it-it/tableau_gai_data.htm), [IA in Tableau e fiducia](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm) e [IA in Tableau e Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm).

Einstein Trust Layer raccoglie i dati di prompt e risposte, oltre ai dati di feedback.Queste informazioni vengono archiviate in modo sicuro in Salesforce Data 360 a scopo di audit, ma non vengono condivise con il provider del modello LLM.Per informazioni sui dati raccolti da Einstein Trust Layer, consulta [Informazioni sui dati di audit e di feedback dell’IA generativa](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5).

## Avviare la versione di prova di Tableau Agent in Pulse

Prima di avviare la versione di prova, assicurati che Tableau Pulse sia già configurato sul tuo sito.Per informazioni su come attivare Tableau Pulse, consulta [Configurare il sito per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_set_up.htm).

Non è possibile sospendere la versione di prova dopo l’avvio.Anche se disattivi Tableau Agent in Pulse o Tableau Pulse, l’esecuzione della versione di prova continua.

1. Nel riquadro di navigazione di Tableau Cloud seleziona Impostazioni.
2. In IA in Tableau > Prova l’IA seleziona Avvia la versione di prova gratuita.L’avvio della versione di prova attiva Tableau Agent in Pulse e Tableau Agent in Tableau Prep per il tuo sito.Per ulteriori informazioni su Tableau Agent in Tableau Prep, consulta [Mettiti all’opera con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm#launch-tableau-agent).
3. Nella parte superiore della pagina delle impostazioni, seleziona Salva.

Non è necessaria alcuna ulteriore configurazione per la versione di prova.IA in Tableau si basa sull’intelligenza artificiale generativa di Einstein in Salesforce, ma non hai bisogno di connettere il sito Tableau a Salesforce per la durata della prova.La versione di prova si connette automaticamente a un’organizzazione Salesforce condivisa, che è lo stesso metodo utilizzato per i riepiloghi delle informazioni dettagliate di Tableau Pulse.

### Fasi successive alla scadenza della versione di prova

Alla scadenza della versione di prova gli utenti perdono l’accesso a Tableau Agent in Pulse.Se gli utenti interagiscono con riepiloghi e-mail precedenti che contengono collegamenti a Tableau Agent in Pulse, tali collegamenti non avvieranno più l’esperienza di Tableau Agent in Pulse.Nella versione di prova, quando Tableau Agent in Pulse risponde a una domanda, crea automaticamente delle metriche e consiglia agli utenti di seguirle.Gli utenti mantengono l’accesso a tutte le metriche create con la versione di prova.

Puoi acquistare un’edizione in licenza di Tableau+ per offrire ai tuoi utenti l’accesso continuo a Tableau Agent in Pulse.Se acquisti un’edizione in licenza di Tableau+, ti verrà fornita un’organizzazione Salesforce dedicata a Tableau Agent in Pulse.A quel punto, potrai connettere il sito Tableau all’organizzazione Salesforce dedicata.Per informazioni sulla configurazione dell’organizzazione Salesforce e sulla connessione di questa a Tableau dopo la versione di prova, consulta [Configurare i siti Tableau Cloud per l'intelligenza artificiale](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Limitare la versione di prova a gruppi di utenti specifici (facoltativo)

Per impostazione predefinita, Tableau Agent in Pulse è disponibile per tutti gli utenti del sito.Se desideri che solo un sottoinsieme degli utenti sia in grado di testare Tableau Agent in Pulse, limita l’accesso a gruppi di utenti specifici.

1. Nel riquadro di navigazione di Tableau Cloud seleziona Impostazioni.
2. In IA in Tableau > Impostazioni IA per funzionalità, seleziona il menu Azioni (...) per Tableau Agent in Pulse: scopri informazioni dettagliate più approfondite grazie all’analisi conversazionale.
3. Seleziona Accesso utente.
4. Seleziona i gruppi di utenti di cui limitare l’accesso, quindi seleziona Applica.
5. Nella parte superiore della pagina delle impostazioni, seleziona Salva.

## Eseguire l’onboarding degli utenti

Affinché gli utenti ottengano il massimo da Tableau Agent in Pulse, assicurati che seguano le metriche che possono esplorare e aiutali a comprendere i tipi di domande che possono fare.

- Per informazioni sulla creazione definizioni di metrica e sulle metriche, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).
- Per informazioni sull’aggiunta di follower alle metriche, consulta [Gestire i follower](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#Manage).
- Per informazioni su come accedere a Tableau Agent in Pulse, consulta [Esplorare gruppi di metriche con Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#Explore).
- Per informazioni sui tipi di domande a cui Tableau Agent in Pulse può rispondere, consulta [Domande di esempio per Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm#example-questions).