---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a588a6e08f5c1f4608d6d28a22479160f849cc196185029dd6e524a1ea4cb1c
title: Connettore Esri
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/examples_esri.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/examples_esri.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a40857b39b7bb82e8dcc1d81c82d77df9c554e29be3e24b085555696ae49d0ab
description: Connect Tableau to an Esri ArcGIS Server or ArcGIS Online and set up the data source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Connettore Esri

In Tableau, puoi connetterti a un server Esri (ArcGIS) e a ArcGIS Online.Il connettore richiama l’API REST della directory dei servizi Esri per trovare tutti i servizi MapServer e FeatureServer.Puoi scegliere singoli livelli tra i servizi rilevati, che vengono scaricati e archiviati in un’estrazione.

**Nota:** in Tableau 2022.1, il connettore Esri ha sostituito il connettore Server Esri ArcGIS.Le cartelle di lavoro create con Server Esri ArcGIS (incluse quelle pubblicate) continueranno a funzionare normalmente.Tutte queste cartelle di lavoro sono basate su estrazioni che sono valide a tempo indeterminato.Puoi creare nuove cartelle di lavoro con il connettore Esri.

## Scaricare il driver richiesto

Il connettore Esri richiede l’installazione di un driver.Se il driver non è installato nel computer host, la finestra di dialogo di connessione visualizza un collegamento al [download del driver](https://www.tableau.com/it-it/support/drivers).Per tutti i siti Tableau Cloud il driver è già installato.

## Eseguire la connessione ai servizi Esri

Esistono due modi per connettersi ai servizi Esri con il connettore Esri: a un server ArcGIS non autenticato (pubblico) oppure ad ArcGIS Online tramite autenticazione OAuth.

### Server ArcGIS non autenticato

Puoi utilizzare questo metodo se il server Esri è accessibile pubblicamente.Esistono migliaia di tali endpoint, molti dei quali sono [elencati qui](https://mappingsupport.com/p/surf_gis/list-federal-state-county-city-GIS-servers.pdf).Puoi configurare livelli nel tuo server Esri in modo da renderli accessibili pubblicamente.

Segui questo esempio:

1. Da Tableau Desktop o Tableau Server, installa il driver.
2. Avvia Tableau e, in Connetti, seleziona Esri.
    
    Se stai eseguendo l’authoring in Tableau Cloud o Tableau Server, seleziona Nuova cartella di lavoro > Connettori > Esri.
3. Imposta il valore in `Connect to` su `A public-facing ArcGIS server.`
4. Per l’URL del server ArcGIS in questo esempio, puoi utilizzare `https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/AGOL_Base_2018_Final/FeatureServer`
5. Seleziona Accedi (non preoccuparti: in realtà non stai effettuando l’accesso).
6. Verranno visualizzati livelli che rappresentano i livelli di dettaglio geografici.Fai doppio clic su Contea.
7. Passa a Foglio 1.Tableau creerà un’estrazione dal livello.
8. Trascina (o fai doppio clic) sul campo Forma nel canvas.Verrà visualizzata una mappa delle contee degli Stati Uniti.
9. Trascina il campo Età media su Colore nella scheda Indicatori.Rendering di una mappa coropletica dell’età media relativa al censimento del 2018.

### OAuth (Tableau Desktop e Tableau Cloud)

Utilizza il metodo OAuth se disponi di un account e di dati salvati in ArcGIS Online.Puoi recuperare i livelli dal tuo account immettendo le credenziali nella finestra di dialogo del connettore Esri.

1. Da Tableau Desktop, installa il driver (vedi sopra).
2. Avvia Tableau e, in Connetti, seleziona Esri.
    
    Se stai eseguendo l’authoring in Tableau Cloud o Tableau Server, seleziona Nuova cartella di lavoro > Connettori > Esri.
3. Seleziona Accedi.
4. Specifica le credenziali Esri nel browser e seleziona nuovamente Accedi.
5. Viene visualizzato un elenco di servizi disponibili nel tuo account.

### OAuth (Tableau Server)

Per utilizzare la modalità OAuth per connetterti da Tableau Server ad ArcGIS Online, devi prima configurare sia l’account ArcGIS Online che Tableau Server.

#### Configurare ArcGIS Online

1. Ottieni un account sviluppatore ArcGIS.
2. Registra una nuova applicazione OAuth seguendo le istruzioni presenti sul [sito Web di ArcGIS](https://developers.arcgis.com/documentation/mapping-apis-and-services/security/tutorials/register-your-application/).
3. Specifica l’URL di reindirizzamento `https://<your Tableau Server Host>/auth/add_oauth_token`
4. Prendi nota dell’URL di reindirizzamento, dell’ID client e del segreto client, poiché ti serviranno per configurare Tableau Server.  
      
    ![Casella delle credenziali OAuth 2.0 con i campi ID client, segreto client, token temporaneo e URL di reindirizzamento](/tableau/current/it-it/public/desktop/it-it/Img/esri_oauth_credentials.png)

#### Configurare Tableau Server

1. Da Impostazioni, scorri fino a Registro client OAuth.
2. Seleziona Aggiungi client OAuth.
3. In Tipo di connessione seleziona Esri.
4. Compila l’URL di reindirizzamento, l’ID client e il segreto client dalla fase di configurazione di ArcGIS Online menzionata in precedenza.
5. Salva le modifiche alle impostazioni.  
      
    ![Casella per la creazione del client OAuth con i campi per tipo di connessione, provider, URL istanza, ID client, segreto client e URL di reindirizzamento](/tableau/current/it-it/public/desktop/it-it/Img/esri_oauth_create_client.png)

## Risolvere i problemi relativi alle connessioni Esri

**Nota:** è importante disporre del driver corrente (versione 0.73.0 o successiva).

I livelli dei server ArcGIS con geometrie di grandi dimensioni potrebbero non essere scaricati correttamente o il download potrebbe richiedere molto tempo.

### Limitazioni note

- Quando utilizzi una connessione OAuth, vengono visualizzate solo le voci dell’account utente del proprietario.
- Il connettore Esri non supporta le query di definizione.Pertanto, il livello selezionato viene scaricato completamente.
- Il connettore Esri non supporta le connessioni live e crea sempre un’estrazione.Una cartella di lavoro compressa con una connessione ArcGIS può essere aperta nelle versioni di Tableau precedenti alla 2022.1, ma non è possibile aggiornare l’estrazione.
- Il connettore cerca solo i tipi di servizio MapServer e FeatureServer.
- Il connettore ignora i tipi esriFieldTypeBlob ed esriFieldTypeRaster.
- I tipi di geometria Esri sono limitati a:
    - esriGeometryPoint
    - esriGeometryMultipoint
    - esriGeometryLine
    - esriGeometryPath
    - esriGeometryPolyline
    - esriGeometryPolygon
    - esriGeometryEnvelope

- Se il server ArcGIS contiene più livelli o tabelle con nomi identici all’interno di un servizio, ne viene visualizzato solo uno.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/public/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/public/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.