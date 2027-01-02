---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01f232a9d6fb9ec5787d5d6d559a463353e74c5ce3f1c75bf7f04ac566a6b619
title: Origini dati componibili
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37e3ce862d6b6c9213a344edb5fdbd4acbfa160e20ff5e0d63ae52cfde3c784c
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Origini dati componibili

A partire da Tableau 2026.2, è possibile comporre origini dati pubblicate (PDS) ed estendere e pubblicare un’origine dati pubblicata.

- **Comporre origini dati pubblicate**: correla più origini dati pubblicate nel modello di dati e utilizza il risultato combinato come una nuova origine dati pubblicabile, lasciando intatte le origini dati originali.
- **Pubblicare un’origine dati pubblicata estesa**: connettiti a un’origine dati pubblicata, sostituisci le definizioni semantiche (ad esempio, rinomina campi o crea nuovi calcoli), quindi pubblica la versione modificata come nuova origine dati.

## Esempio della libreria

Considera il caso di due origini dati pubblicate esistenti, (1) _Bookshop Sales_ e (2) _Book, Edition, and Publisher_.Immagina che ogni libraio abbia la propria origine dati per le vendite: _Bookshop Sales_ e che l’origine dati _Book, Edition, and Publisher_ sia gestita centralmente dal magazzino.

Se sei un libraio locale, puoi connetterti sia all’origine dati _Bookshop Sales_ del tuo negozio che all’origine dati _Book, Edition, and Publisher_ del magazzino.Nella scheda Origine dati, l’interfaccia utente posiziona contenitori attorno a ogni singola origine dati per maggiore chiarezza.Puoi creare una relazione tra le origini dati per creare la nuova origine dati composta _Detailed Sales_.

![Modello di dati denominato Detailed Sales con due origini dati pubblicate collegate da un noodle di relazione](/tableau/current/it-it/pro/desktop/it-it/Img/pds_detailedsales.png)

Se apri un foglio di lavoro e modifichi la semantica nel riquadro Dati, **estendi** l’origine dati _Detailed Sales_.Ad esempio, puoi creare un campo calcolato per **Sale Price** con la formula `[Price]*(1-[Discount])`.**Price** si trova nella tabella Edition di _Book, Edition, and Publisher_, mentre **Discount** si trova nell’unione Sales di _Bookshop Sales_.

Per condividere la nuova origine dati con altri utenti nel tuo negozio, puoi pubblicare il tuo lavoro come un’origine dati estesa e composta.

## Pubblicare un’origine dati pubblicata estesa

In Tableau 2026.2 e versioni successive, puoi pubblicare le sostituzioni semantiche in un’origine dati pubblicata anziché mantenere tali modifiche in una cartella di lavoro come origine dati locale.

1. Connettiti a un’origine dati pubblicata.
2. Apporta le modifiche, come l’aggiunta di calcoli, la creazione di insiemi o la modifica di nomi e proprietà dei campi.Nel contesto dell’estensione delle origini dati, queste modifiche sono chiamate **sostituzioni**.
3. Pubblica la tua versione dell’origine dati utilizzando un nome univoco e descrittivo.

## Comporre origini dati pubblicate

In Tableau 2026.2 e versioni successive, è possibile correlare tra loro più origini dati pubblicate in una cartella di lavoro o nell’area temporanea di una nuova origine dati pubblicata.Meglio ancora, il modello di dati contenente più origini dati pubblicate può essere pubblicato come una nuova origine dati pubblicata.

1. Connettiti a un’origine dati pubblicata.
2. Dal canvas nella scheda Origine dati, utilizza il pulsante **Aggiungi origine dati pubblicata** per connetterti ad altre origini dati pubblicate.
    
    **Nota**: la componibilità è supportata solo tra origini dati pubblicate.Non puoi comporre un file flat locale direttamente in un’origine dati pubblicata.Pubblica prima il file flat, quindi utilizzalo come origine dati pubblicata.
3. Imposta una relazione tra tabelle nelle origini dati.
4. (Facoltativo) Estendi le origini dati nel modo desiderato, ad esempio modificando i nomi dei campi o creando calcoli.
5. (Facoltativo) Pubblicale specificando un nome univoco e descrittivo.

## Ereditarietà e aggiornamento dei dati

**Tipo di connessione**

Quando utilizzi un’origine dati pubblicata in un’origine dati estesa o composta, valuta attentamente se desideri eseguire la connessione in modalità live o creare un’estrazione.

Nell’esempio precedente, se il magazzino aggiunge nuovi titoli all’origine dati _Book, Edition, and Publisher_, il momento in cui tali titoli vengono visualizzati nell’origine dati _Detailed Sales_ dipende dal tipo di connessione.

- Se hai scelto la connessione live, quando il magazzino aggiorna la propria origine dati, _Detailed Sales_ rispecchia i nuovi dati ogni volta che vengono ricaricati o aggiornati.
- Se hai effettuato un’estrazione, _Detailed Sales_ contiene un’estrazione di _Book, Edition, and Publisher_, non una nuova estrazione dell’origine dati sottostante.Quando cerchi i nuovi titoli in _Detailed Sales_, considera i tempi di aggiornamento di _Book, Edition, and Publisher_.

**Sostituzioni**

Quando estendi un’origine dati, stai sovrapponendo le modifiche nell’origine dati pubblicata sottostante, non modificando direttamente l’origine.Se sostituisci gli attributi dell’origine dati sottostante, ad esempio rinominando un campo, un aggiornamento dell’origine dati sottostante non annullerà le modifiche.

In qualsiasi momento puoi aprire il menu dell’origine dati locale ed esaminare le sostituzioni effettuate.

![Menu dell’origine dati con l’opzione Esamina sostituzioni](/tableau/current/it-it/pro/desktop/it-it/Img/pds_reviewoverridesmenu.png)

La finestra di dialogo **Esamina sostituzioni** offre un riepilogo dei dati aggiunti, cambiati o diversamente modificati.Puoi selezionare più sostituzioni da reimpostare con un solo clic.

![Finestra di dialogo Esamina sostituzioni di esempio che mostra le sostituzioni aggiunte, modificate e nascoste](/tableau/current/it-it/pro/desktop/it-it/Img/pds_reviewoverridesdialog.png)

In Tableau 2026.2, la finestra di dialogo Esamina sostituzioni tiene traccia di quanto segue:

- Ridenominazione di campi
- Creazione di calcoli
- Creazione di gruppi
- Creazione di contenitori
- Combinazione di campi
- Campi nascosti

**Nota**: la roadmap include piani per ulteriori sostituzioni, ad esempio la modifica delle descrizioni dei campi, le variazioni tra discreto/continuo e misura/dimensione, il tipo di dati, l’inizio dell’anno fiscale e le impostazioni predefinite per ordinamento, colore e forma.Tuttavia, di questi elementi non viene tenuto traccia nelle sostituzioni a partire da Tableau 2026.2.

## Dettagli sulla terminologia

Un’**origine dati pubblicata** è un’origine dati pubblicata come risorsa autonoma in Tableau Cloud o Tableau Server.Le origini dati pubblicate possono essere create sul Web o pubblicate da Tableau Desktop.Le origini dati pubblicate possono essere sia estese che composte.Il termine estensione si riferisce alla sovrascrittura (ovvero aggiunta o modifica) di definizioni semantiche.La composizione implica la combinazione di più origini dati pubblicate.

Per origine dati locale si intende l’origine dati nello stato in cui si trova in una cartella di lavoro.Un’origine dati locale può essere un file flat, una connessione diretta o virtuale a un database oppure una connessione a un’origine dati pubblicata.L’**estensione** avviene nell’origine dati locale.Il nuovo comportamento di Tableau 2026.2 offre la possibilità di pubblicare l’origine dati estesa anziché mantenere le estensioni localmente nella cartella di lavoro come origine dati locale.

Per **origine dati composta** si intende un’origine dati il cui modello di dati contiene due o più origini dati pubblicate.Prima di Tableau 2026.2, la combinazione delle origini dati pubblicate era possibile solo foglio per foglio con la combinazione dei dati, che poteva essere pubblicata solo come cartella di lavoro e non come origine dati pubblicata.In Tableau 2026.2 e versioni successive, puoi correlare tra loro le origini dati pubblicate e pubblicare il risultato come una nuova origine dati.

## Accedere alle origini dati

Quando utilizzi origini dati estese o composte, devi avere accesso a tutte le origini dati coinvolte.Non è previsto alcun accesso parziale a un’origine dati composta.In altre parole, se un utente non dispone dell’autorizzazione per connettersi all’origine dati _Bookshop Sales_ dell’esempio precedente, non potrà assolutamente accedere all’origine dati composta _Detailed Sales_.

## Limiti relativi alle dipendenze

Le origini dati composte o estese si basano su altre origini dati pubblicate, formando una catena di dipendenze.Per salvaguardare prestazioni e affidabilità, Tableau limita il numero di origini dati pubblicate da cui può dipendere un’origine dati composta o estesa nonché il livello di nidificazione delle stesse.

- **Dipendenze totali**: numero di origini dati pubblicate nella derivazione a monte di un’origine dati (più ogni PDS su cui si basa).
    
    - Se la stessa origine dati pubblicata appare più volte nella catena di dipendenze di PDS, Tableau la conteggia una sola volta per ciascun utilizzo.Un’origine dati che riutilizza la stessa PDS a monte in più posizioni può raggiungere il limite totale di dipendenze anche quando il numero di PDS distinte è inferiore.
- **Profondità di nidificazione**: lunghezza della catena più lunga di origini nidificate.Un’origine dati che si basa direttamente su un’origine dati pubblicata ha una profondità di 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Limite</td><td>Valore predefinito</td><td>Messaggio di errore</td><td>Verificato quando</td></tr><tr><td>Origini dati per origine dati composta</td><td>500</td><td>Troppe origini dati in questa origine dati composta.</td><td>Apri o utilizzi un’origine dati composta, incluso il caricamento di una cartella di lavoro tramite l’origine dati.</td></tr><tr><td>Dipendenze totali</td><td>100</td><td>La pubblicazione di un’origine dati con più di 100 dipendenze di PDS non è supportata.</td><td>Pubblichi un’origine dati composta.</td></tr><tr><td>Profondità di nidificazione</td><td>20</td><td>La pubblicazione di un’origine dati con più di 20 livelli nidificati non è supportata.</td><td>Pubblichi un’origine dati composta.</td></tr></tbody></table>

È importante notare che questi limiti relativi alle dipendenze sono misure di sicurezza tecniche e che la maggior parte delle origini dati non li raggiungerà mai.

### Perché i limiti di pubblicazione sono inferiori ai limiti complessivi

Mantenendo i limiti di pubblicazione (100/20) inferiori al limite complessivo (500) si evitano errori se un’origine a monte aggiunge le proprie dipendenze in un secondo momento.Questo buffer è utile per garantire il funzionamento ininterrotto delle tue origini a valle anche quando si verificano problemi a monte.

### Limitazioni relative alle origini dati pubblicate composte

**Estrazioni**

In Tableau 2026.2, solo le origini dati composte live possono essere pubblicate come risorsa origine dati autonoma.Tuttavia, puoi pubblicare una cartella di lavoro contenente un’origine dati estratta e composta.L’estrazione deve essere effettuata in Tableau Desktop, perché l’estrazione di origini dati composte sul Web non è disponibile in questa versione.Queste limitazioni delle estrazioni sono incluse nella roadmap per essere rimosse in versioni future.

**Connessioni dati**

Non tutti i connettori dati supportano le origini dati composte.Le origini dati composte non sono disponibili nei cubi o nelle connessioni che utilizzano le stored procedure.Inoltre, come prerequisito per supportare le origini dati componibili, un connettore deve supportare join tra database, join sinistro ed espressioni Level of Detail.

Connettori dati incompatibili specifici includono:

- Firebird 3
- Google Analytics
- JSON (perché JSON è supportato solo come tabella singola)
- Microsoft SQL Server Analysis Services
- OData
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP Connector

**Join tra database in origini dati composte**

In Tableau 2026.2, i join tra database vengono utilizzati in tutte le origini dati composte in tutti i casi, anche se le origini dati pubblicate utilizzano le stesse connessioni e credenziali del database.Le ottimizzazioni delle prestazioni per evitare questo comportamento in connessioni identiche sono nella roadmap di versioni future.

**Credenziali incorporate**

Nella prima versione delle origini dati componibili (giugno e luglio 2026), le credenziali incorporate non vengono mantenute per le origini dati pubblicate nelle origini dati composte.Agli utenti vengono invece richiesti il nome utente e la password del database nonostante le credenziali incorporate dell’origine dati sottostante.Questo problema è stato risolto in Tableau Cloud versione 2026.2.5 e successive e nella versione di manutenzione 2026.2.1 e successive di Tableau Server e Tableau Desktop.