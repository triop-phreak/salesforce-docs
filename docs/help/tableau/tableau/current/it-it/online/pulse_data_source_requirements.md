---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f11695a1e2daeb42afe8065c99cd10b33fb93dee73fbd8d57d9d2c1229e7c87
title: Configurare i dati per Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d52d002bab49aebc802aae01de76e01f7e33b31ace29a38f9708b3192943410
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare i dati per Tableau Pulse

Per creare una definizione di metrica in Tableau Pulse, puoi connetterti a un’origine dati pubblicata in Tableau Cloud. Questa origine dati deve contenere dati di serie temporali completi, ben strutturati e con etichette chiare. Per strutturare l’origine dati, segui le linee guida presenti in questo articolo. Per informazioni sulla creazione di definizioni di metrica in base a un’origine dati, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).

## Requisiti generali per l’origine dati

Assicurati che l’origine dati con cui stai lavorando soddisfi i seguenti criteri.

- È una singola origine dati pubblicata. Non è possibile connettersi a un’origine dati incorporata in una cartella di lavoro e non è possibile connettersi a più origini dati o utilizzare la combinazione dei dati, a meno che non si combinino i dati prima di pubblicare l’origine dati. L’origine dati può essere un’estrazione o una connessione live e può utilizzare una connessione virtuale o connettersi direttamente ai dati.
- Disponi delle autorizzazioni Connetti, Visualizza e Crea definizioni di metrica per l’origine dati.
- L’origine dati contiene:
    - Una misura da aggregare come somma, media, mediana, massimo o minimo oppure una dimensione da aggregare come conteggio o conteggio (valori univoci).
    - Una dimensione temporale per la serie temporale della metrica. Tableau Pulse monitora i dati nel tempo, quindi i valori relativi a un singolo punto nel tempo non produrranno una metrica valida. Le granularità supportate per le serie temporali sono giorno, settimana, mese, trimestre e anno. I dati che richiedono un livello di granularità inferiore (ora o minuto) non sono adatti per Tableau Pulse.
    - Almeno una dimensione che può essere utilizzata per filtrare i dati e le informazioni dettagliate.

Tableau Pulse visualizza i nomi e i valori delle dimensioni che aggiungi come filtri delle metriche e nel testo delle informazioni dettagliate. Questi nomi e i valori nella tua origine dati dovrebbero essere facili da comprendere per gli altri. Per creare la migliore esperienza possibile per i Viewer e far sì che i nomi e i valori siano adatti al linguaggio colloquiale di Tableau Pulse, segui questi suggerimenti.

- Utilizza le maiuscole seguendo lo stile dei titoli, anziché scrivere tutto in lettere maiuscole.
- Per separare le parole, utilizza spazi anziché trattini o caratteri di sottolineatura.
- Non utilizzare caratteri speciali.
- Non utilizzare campi booleani visualizzati come `true` o `false`.
- Non utilizzare campi costituiti da ID o altre stringhe indecifrabili.

L’aggiunta di calendari, obiettivi e soglie personalizzati richiede l’aggiunta di dati supplementari all’origine dati. Per informazioni sulla configurazione dell’origine dati per tali funzionalità, consulta [Requisiti per i calendari personalizzati](#ds-requirement-calendar) e [Requisiti per gli obiettivi e le soglie origine dati](#ds-requirement-goals).

## Requisiti per i calendari personalizzati

Imposta un calendario personalizzato in Tableau Pulse se la tua organizzazione non utilizza un calendario gregoriano standard. Ad esempio, puoi definire un calendario allineato al [Calendario 4-5-4 della Federazione nazionale vendita al dettaglio](https://nrf.com/resources/4-5-4-calendar).

Nella tua origine dati deve essere definito un calendario personalizzato e tutti i campi del calendario devono appartenere alla stessa tabella. Non è necessario che il calendario personalizzato appartenga alla stessa tabella dei dati delle metriche. Se il calendario personalizzato si trova in una tabella separata, crea una relazione tra tale tabella e la tabella dei dati delle metriche.

Non aggiungere filtri di sicurezza a livello di riga o dell'origine dati che rimuovono le date dalla tabella del calendario. Se aggiungi un filtro alla tabella delle transazioni nell'origine dati, assicurati che l'ambito del filtro sia impostato solo su quella tabella e non su quella tabella e sulle tabelle correlate. Per informazioni sull'impostazione dell'ambito dei filtri dell'origine dati, consulta [Creare un filtro dell'origine dati](https://help.tableau.com/current/pro/desktop/it-it/filtering_datasource.htm#create-filter).

Ogni riga del calendario personalizzato rappresenta una data e contiene questi campi.

- Data di riferimento

- La data gregoriana standard di cui stai eseguendo il mapping al calendario personalizzato
- Tipo di dati: data
- Esempio: 1 gennaio 2025

- Giorno dell’anno

- Tipo di dati: numero (dimensione continua)
- Esempio: 333

- Settimana dell’anno

- Tipo di dati: numero (dimensione continua)
- Esempio: 48

- Mese dell’anno

- Tipo di dati: numero (dimensione continua)
- Esempio: 11

- Nome del mese

- Tipo di dati: stringa
- Esempio: dicembre

- Trimestre

- Tipo di dati: numero (dimensione continua)
- Esempio: 4

- Anno

- Tipo di dati: numero (dimensione continua)
- Esempio: 2024

Il formato delle date in Tableau varia in base alle impostazioni locali impostate dall’utente e alcuni campi non vengono utilizzati in tutte le impostazioni locali. Ad esempio, le impostazioni locali impostate su giapponese o cinese mostrano il “mese dell’anno” invece del “nome del mese”.

Dopo aver aggiunto il calendario personalizzato alla tua origine dati, configura il calendario come parte della definizione della metrica. Per maggiori informazioni, consulta [Impostare un calendario personalizzato](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#custom-calendar).

### Convalida del calendario personalizzato

Assicurati che il calendario personalizzato sia completo, coerente e non salti date o numeri. Segui queste linee guida per assicurarti che il tuo calendario personalizzato sia valido.

- Tutti i campi sono presenti per ciascuna data di riferimento.
- I campi sono del tipo di dati corretto.
- La prima voce nella tabella è la prima data di riferimento.
- Le date di riferimento sono in ordine cronologico.
- La data di riferimento include ogni giorno dell’anno, compresi i giorni per cui non sono presenti dati aziendali.
- Il giorno dell’anno, la settimana dell’anno, il mese dell’anno e il trimestre dell’anno iniziano con 1 e aumentano di 1 senza saltare numeri.
- Una settimana include 7 giorni. Se un anno termina con una settimana parziale, l'anno successivo deve cominciare con una settimana parziale in modo che le 2 settimane includano complessivamente 7 giorni. Ad esempio, se la settimana 53 di un anno ha solo 2 giorni, la settimana 1 dell’anno successivo deve contenere 5 giorni per formare una settimana di 7 giorni e la settimana 2 conterrà i giorni da 6 a 12.
- Il nome del mese è lo stesso per ciascun numero del mese in tutti gli anni del calendario.
- Un anno include 4 trimestri.
- Ogni trimestre inizia e finisce con un mese completo. I mesi non possono essere suddivisi tra vari trimestri.
- I dati contengono i 2 anni di calendario precedenti. Le metriche con un confronto con l’anno precedente utilizzano tali date per stabilire il confronto corretto.
- I dati sono completi fino alla fine di un anno personalizzato. Se i dati futuri rientrano in un nuovo anno personalizzato, includi l’insieme completo di date per quell’anno, ma non includere più di 4 anni dopo la fine dell’anno personalizzato corrente.

Tableau Pulse convalida i campi nel calendario personalizzato. Se si verifica un problema con il calendario personalizzato, viene visualizzato un errore che consente di risolvere i problemi relativi al calendario.

| Problema | Esempio di messaggio di errore |
| --- | --- |
| Data di riferimento saltata | Data di riferimento saltata per la data precedente a 1° febbraio 2026. Il calendario personalizzato deve includere tutte le date in un anno. |
| Data di riferimento duplicata | Voce duplicata per 1° febbraio 2026. Ogni data di riferimento deve essere presente una sola volta. |
| Giorno dell’anno saltato | Giorno dell’anno saltato in 1° febbraio 2026. Il giorno dell’anno deve aumentare di 1 senza numeri saltati. |
| Settimana dell’anno saltata | Settimana dell’anno saltata in 1° febbraio 2026. La settimana deve aumentare di 1 senza numeri saltati. |
| Settimana dell’anno incompleta | Settimana dell’anno incompleta per la settimana precedente a 1° febbraio 2026. Una settimana deve includere 7 giorni. |
| Non abbastanza giorni nell’anno perché la settimana dell’anno sia possibile | La settimana dell’anno in 1° febbraio 2026 non è valida. Una settimana deve includere 7 giorni. |
| Mese dell’anno saltato | Mese dell’anno saltato in 1° febbraio 2026. Il mese dell’anno deve aumentare di 1 senza numeri saltati. |
| Nome del mese incoerente | Nome del mese incoerente in 1° febbraio 2026. Il nome del mese deve essere uguale per ogni mese dell’anno corrispondente. |
| Nome del mese mancante | Non è presente alcun nome di mese in 1° febbraio 2026. Tutti i campi sono obbligatori per ogni data di riferimento. |
| Nome del mese duplicato | Il nome del mese in 1° febbraio 2026 è già utilizzato per un altro numero di mese. Il nome del mese deve corrispondere a un unico numero di mese. |
| Trimestre saltato | Trimestre saltato in 1° febbraio 2026. Il trimestre deve aumentare di 1 senza numeri saltati. |
| Trimestri insufficienti | Sono stati indicati meno di quattro trimestri per l’anno che termina il giorno 31 gennaio 2026. Un anno deve includere 4 trimestri. |
| Trimestre in eccesso | Sono stati indicati più di quattro trimestri in un anno che inizia il giorno 31 gennaio 2026. Un anno deve includere 4 trimestri. |
| Il numero di mesi all’anno non è sufficiente per il trimestre | Il trimestre che inizia il giorno 1° febbraio 2026 non è valido. Il trimestre non può essere maggiore del mese dell’anno. |
| Anno saltato | Anno saltato in 1° febbraio 2026. L’anno deve aumentare di 1 senza numeri saltati. |
| Il campo non inizia da 1 | Il valore relativo al primo giorno dell’anno, alla prima settimana dell’anno, al primo mese dell’anno o al trimestre è diverso da 1 per l’anno che inizia il giorno 1° febbraio 2026. Questi campi devono iniziare con 1 all’inizio di un anno. |
| Il valore è minore di 1 | Il valore relativo al giorno dell’anno, alla settimana dell’anno, al mese dell’anno o al trimestre è 0 o negativo il 1 febbraio 2026. Questo campo deve iniziare con 1. |
| Il calendario termina prima della data corrente | Il calendario personalizzato termina il giorno 30 novembre 2025 e non copre il periodo corrente. Includi date di riferimento fino alla fine dell’anno di calendario personalizzato corrente. |

### Esempio di calendario personalizzato

Per capire come strutturare il calendario personalizzato, [scarica un esempio di calendario personalizzato](http://help.tableau.com/samples/it-it/pulse/pulse_custom_calendar.csv). La tabella sottostante mostra dieci righe dell'esempio di calendario personalizzato.

| Data di riferimento | Giorno dell’anno | Settimana dell’anno | Mese dell’anno | Nome del mese | Trimestre | Anno |
| --- | --- | --- | --- | --- | --- | --- |
| 01/01/2025 | 333 | 48 | 11 | Dicembre | 4 | 2024 |
| 02/01/2025 | 334 | 48 | 11 | Dicembre | 4 | 2024 |
| 03/01/2025 | 335 | 48 | 11 | Dicembre | 4 | 2024 |
| 04/01/2025 | 336 | 48 | 11 | Dicembre | 4 | 2024 |
| 05/01/2025 | 337 | 49 | 12 | Gennaio | 4 | 2024 |
| 06/01/2025 | 338 | 49 | 12 | Gennaio | 4 | 2024 |
| 07/01/2025 | 339 | 49 | 12 | Gennaio | 4 | 2024 |
| 08/01/2025 | 340 | 49 | 12 | Gennaio | 4 | 2024 |
| 09/01/2025 | 341 | 49 | 12 | Gennaio | 4 | 2024 |
| 10/01/2025 | 342 | 49 | 12 | Gennaio | 4 | 2024 |

## Requisiti per gli obiettivi e le soglie origine dati

Esistono due modi per impostare obiettivi e soglie: manualmente o come parte dell'origine dati. Un obiettivo o una soglia manuale è semplicemente un numero statico immesso per una singola metrica, pertanto non esistono requisiti per l'origine dati. Un obiettivo o una soglia per l'origine dati viene impostato a livello di definizione. Questi obiettivi o soglie utilizzano un campo dell'origine dati per visualizzare il valore dinamico per le metriche in base a tale definizione. Per maggiori informazioni, consulta [Configurare gli obiettivi e le soglie origine dati](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#ds-goal) e [Impostare obiettivi e soglie manuali con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_goals.htm).

Se desideri includere un obiettivo o una soglia origine dati all’interno di una definizione di metrica, devi tenere presenti ulteriori considerazioni sull'origine dati.

- Includi il campo che specifica i valori dell'obiettivo o della soglia all’interno dell'origine dati a cui si connette la definizione. Le definizioni di metrica si connettono a una sola origine dati, quindi non puoi connetterti a un'origine dati separata per questi dati.
- Se i dati dell'obiettivo o della soglia si trovano in una tabella separata dai dati della definizione principale, crea una relazione tra le due tabelle. Se crei un join tra le tabelle anziché metterle in relazione, l'origine dati potrebbe finire per avere valori di obiettivo o soglia duplicati. Per informazioni sulla creazione di correlazioni tra dati, consulta [Utilizzare le relazioni per l’analisi dei dati multi-tabella](https://help.tableau.com/current/online/it-it/datasource_multitable_normalized.htm).
- Se desideri che siano visualizzati un obiettivo o una soglia più dettagliati quando gli utenti applicano filtri dimensionali alle metriche, includi il livello di granularità desiderato nei dati dell'obiettivo. In caso contrario, Tableau Pulse visualizzerà il valore totale dell’obiettivo per una dimensione, anche se i dati vengono filtrati in base a un sottoinsieme di valori.

Queste due tabelle mostrano origini dati di esempio con obiettivi di granularità diversa. Se non sono presenti dati di obiettivo o di soglia per ogni riga, ad esempio nel caso in cui sia presente solo un obiettivo mensile, includi tale valore una sola volta. Non duplicare il valore in ogni riga.

Obiettivi giornalieri per ciascun valore in una dimensione
| Data | Account Executive | Vendite | Obiettivo di vendita (giornaliero) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 600 |
| 01/06/2025 | Jane Johnson | 505 | 700 |
| 01/06/2025 | Laura Rodriguez | 623 | 650 |
| 02/06/2025 | Fred Suzuki | 678 | 600 |
| 02/06/2025 | Jane Johnson | 527 | 700 |
| 02/06/2025 | Laura Rodriguez | 656 | 650 |
| 03/06/2025 | Fred Suzuki | 607 | 600 |
| 03/06/2025 | Jane Johnson | 753 | 700 |
| 03/06/2025 | Laura Rodriguez | 558 | 650 |

 Obiettivi mensili per ciascun valore in una dimensione
| Data | Account Executive | Vendite | Obiettivo di vendita (mensile) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 15000 |
| 01/06/2025 | Jane Johnson | 505 | 17000 |
| 01/06/2025 | Laura Rodriguez | 623 | 16000 |
| 02/06/2025 | Fred Suzuki | 678 |  |
| 02/06/2025 | Jane Johnson | 527 |  |
| 02/06/2025 | Laura Rodriguez | 656 |  |
| 03/06/2025 | Fred Suzuki | 607 |  |
| 03/06/2025 | Jane Johnson | 753 |  |
| 03/06/2025 | Laura Rodriguez | 558 |  |