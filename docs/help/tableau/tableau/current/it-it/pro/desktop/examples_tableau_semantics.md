---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ff25e4119f88789df902f2f6d308ad60008e6fcf6937e6b1c1e8c8e2a1ffcc6
title: Semantica Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b54514b3e1668b26e9d482cab705b696d512830e9d4480323bdd85ede3c99f60
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Semantica Tableau

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Data Cloud e Tableau Next supportano la creazione di modelli semantici utilizzando la piattaforma [Semantica Tableau](https://www.tableau.com/it-it/blog/what-is-tableau-semantics).Per maggiori informazioni, consulta [Creazione di un modello semantico in Semantica Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) e [Informazioni sui modelli semantici](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) (in inglese).

Questi modelli semantici possono essere utilizzati direttamente in Data Cloud e Tableau Next oppure come origine dati in Tableau.

Il connettore Semantica Tableau è stato rilasciato con Tableau Desktop 2025.2.Questo connettore consente di collegare in modo semplice e rapido Tableau ai modelli di Semantica Tableau creati in Data Cloud o Tableau Next ed è disponibile per Tableau Desktop e Tableau Cloud.

## Connettersi in Tableau Cloud o Tableau Desktop

Completa la procedura seguente per connetterti a un modello di Semantica Tableau in Tableau Cloud o Tableau Desktop (2025.2 e versioni successive).I primi passaggi sono uguali a quelli del connettore Data Cloud.

1. Apri il menu **Dati**, quindi scegli **Nuova origine dati**.Se hai appena avviato Tableau Desktop, ignora questa fase.
2. Nel riquadro **Connetti**, sotto la sezione **A un server**, seleziona **Semantica Tableau**.
3. Accedi e consenti l’accesso quando richiesto.
    
    > [!TIP]
    > 
    > L’URL dell’istanza deve essere l’URL denominato, ad esempio `https://mycompany.my.salesforce.com`, non `login.salesforce.com` o un URL contenente “lightning”.L’URL dell’istanza è disponibile nella pagina Dominio personale nella configurazione di Salesforce.Dalla tua organizzazione Salesforce: fai clic **sull’icona a forma di ingranaggio** (Imposta).Nella casella Ricerca veloce, cerca e seleziona **Dominio personale**.Individua il campo **URL dominio personale attuale**.
4. Seleziona lo spazio dati.

## Connettersi in Tableau Server

Segui le fasi pertinenti per [connettere Tableau Server a Salesforce Data Cloud](https://help.tableau.com/current/server/it-it/config_oauth_sfdc_cdp.htm).

## Utilizzare il connettore Semantica Tableau

Per definizione, un modello semantico non contiene solo dati.Anche le informazioni semantiche contenute nel modello vengono recuperate tramite il connettore utilizzando query di metadati semantiche.Le query semantiche utilizzano una sintassi di query che non specifica come ottenere i dati (cosa unire tramite join, come eseguire l’aggregazione e così via), ma richiede invece i dati necessari e lascia il resto al modello semantico di origine.

Le estrazioni non sono disponibili per Semantica Tableau a causa dell’elevata dipendenza della funzionalità dal modello di dati di origine.

I connettori semantici funzionano in modo leggermente diverso rispetto ai connettori standard.L’utilizzo di un’origine dati semantica influisce su alcune funzionalità di Tableau.L’impatto è simile alle limitazioni o alle differenze di funzionalità riscontrate quando [si utilizzano origini dati cubo](https://help.tableau.com/current/pro/desktop/it-it/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) e dipende al controllo mantenuto dalla tecnologia di origine.

La maggior parte delle funzionalità verrà eseguita come previsto, ma in alcuni casi il comportamento è diverso.A volte la funzionalità di Tableau può essere sovrapposta al modello semantico, ma altre volte risulta completamente bloccata.

Molte funzionalità semantiche vengono eseguite normalmente, tra cui, a titolo esemplificativo:

- Contenitori
- Campi calcolati, con alcune limitazioni: ATTR e le funzioni utente non sono disponibili
- Date personalizzate
- Duplicazione di un campo, con alcune limitazioni: la funzionalità di modifica copia non è disponibile per i calcoli del modello semantico
- Proprietà dei campi: conversione tra misura e dimensione o tra continuo e discreto
- Campi geografici
- Gruppi
- Campi nascosti
- Gerarchie
- Ruolo immagini per i campi URL
- Organizzazione del riquadro Dati per tabelle o cartelle
- Re-aliasing dei membri del campo
- Ridenominazione dei campi
- Ordinamento
- Impostazione di colori e forme predefiniti
- Divisione dei campi

Le origini dati che utilizzano il connettore Semantica Tableau possono essere pubblicate su Tableau Cloud o Tableau Server.

### Funzionalità sovrapposte

Le funzionalità di Tableau possono talvolta essere sovrapposte all’origine del modello semantico.Questo comportamento si riscontra in genere con le funzionalità create nel modello semantico, ma può essere modificato in Tableau.

Le funzionalità create in origine nel modello semantico, ma che possono essere estese (create, modificate o modificate) in Tableau, includono:

- Le **descrizioni dei campi** possono essere modificate o create in locale.
- L’**aggregazione predefinita** deriva dal modello semantico, ma può essere modificata in Tableau.Ciò influisce solo sull’aggregazione predefinita quando il campo viene utilizzato in una visualizzazione di Tableau.
- L’**ordinamento predefinito**, come tutti gli ordinamenti in una visualizzazione, viene eseguito da Tableau, non rinviato all’origine.
- Il **formato numero** deriva dal modello semantico, ma può essere modificato in Tableau..
- La **modifica dei tipi di dati** può essere consentita, a seconda della provenienza del campo:
    - Per i campi del modello semantico, gli utenti devono apportare eventuali modifiche ai tipi di dati nell’origine anziché in Tableau.
    - Per i campi creati in Tableau, il tipo di dati può essere modificato in Tableau.
- I **parametri** dell’origine del modello semantico rimangono disponibili e nuovi parametri possono essere aggiunti in locale in Tableau.

Se queste definizioni semantiche vengono modificate nel modello sottostante, gli aggiornamenti non vengono trasmessi a Tableau perché Tableau ha rivendicato il controllo locale.Per ripristinare le definizioni dal modello di origine, cancella o ripristina la definizione, ad esempio cancella l’ordinamento o ripristina il nome del campo.In alcuni casi, ad esempio quando recuperi la descrizione di un campo o un parametro, cancella la descrizione del campo o elimina il parametro, quindi aggiorna o ricarica l’origine dati.

### Funzionalità controllata dal modello semantico

Le definizioni del modello semantico talvolta hanno la precedenza e bloccano le personalizzazioni di Tableau.Questo è valido applica in genere con funzionalità semantiche specifiche, ad esempio la modifica dei tipi di dati.Tableau rispetta le definizioni del modello semantico e non consente modifiche in locale.

Funzionalità non disponibili durante l’utilizzo di un connettore semantico:

- Non è possibile creare **insiemi** in Tableau e quelli creati nel modello semantico non sono disponibili in Tableau.
- Non è possibile creare **campi combinati** in Tableau e quelli creati nel modello semantico non sono disponibili in Tableau.
- La **modifica dei tipi di dati** può essere consentita, a seconda della provenienza del campo:
    - Per i campi del modello semantico, gli utenti devono apportare eventuali modifiche ai tipi di dati nell’origine anziché in Tableau.
    - Per i campi creati in Tableau, il tipo di dati può essere modificato in Tableau.
- I **calendari personalizzati** non sono disponibili.
- Le **misure disaggregate** non sono disponibili perché il connettore semantico passa i dati aggregati in Tableau.
- La **visualizzazione dei dati sottostanti** non è disponibile perché il connettore semantico passa i dati aggregati in Tableau.
- Le funzionalità di **trasformazione dei dati**, come i pivot o l’unione di campi non corrispondenti dopo un’unificazione, non sono disponibili.
- Non è possibile creare **filtri contestuali**, ma è possibile creare altri tipi di filtri.
- I calcoli specifici non sono disponibili, comprese la funzione **ATTR()** e le **funzioni utente**.

Anche alcune funzionalità delle origini dati nel loro complesso non sono disponibili, tra cui:

- Combinazione dei dati
- Estrazione di un’origine dati
- Sostituzione di un’origine dati

L’assenza di insiemi comporta alcune conseguenze che vanno oltre ciò che potrebbe essere considerato semantico o chiaramente legato agli insiemi.Alcune funzionalità native di Tableau si basano su insiemi nascosti.Poiché gli insiemi non sono disponibili per i connettori semantici, alcune funzionalità aggiuntive non sono disponibili in Tableau.Tali funzionalità includono:

- Azioni di filtro
    - Tieni presente che le azioni di filtro possono creare un proprio insieme sottostante, ma questo non sarà valido.
- Opzioni di filtro Mantieni solo/Escludi
- Utilizzo di una visualizzazione come filtro in una dashboard
- Filtri per visualizzazione informazioni