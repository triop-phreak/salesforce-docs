---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0ebffd27751800584ad34affb42147f2d1cf9ebbbfcfe55dedc9cf3a1e2581d
title: Portali personalizzati basati su dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df2dd5b1337749a547ddd9f63ae98cc0b94f6cccdfe19c04db63c81351b359ca
description: Build a dashboard-based custom portal to create a branded content experience.
---
[Passa al contenuto principale](#main-content)

# Portali personalizzati basati su dashboard

**Nota:** questa panoramica è stata ispirata dal lavoro di Mark Jackson, Tableau Visionary. Per maggiori informazioni sul processo, [consulta il blog di Mark](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html).

L’[interfaccia standard di Tableau Cloud o Tableau Server](https://help.tableau.com/current/pro/desktop/it-it/navigating.htm) funziona in modo ottimale per molte organizzazioni, ma se vuoi sviluppare contenuti con un marchio aziendale e non disponi di competenze sullo sviluppo di API, considera la possibilità di creare un portale personalizzato basato su una dashboard Tableau. Un portale personalizzato consente di organizzare i contenuti in relazione a reparti o ruoli professionali specifici, nonché di incorporare la formazione necessaria agli utenti per interagire con i dati in modo più completo. Con l’aumento del volume di contenuti di Tableau, un portale personalizzato guida gli utenti direttamente ai dati necessari, fornendo loro l’accesso immediato alle viste correlate e alla ricerca Tableau Server per approfondire ulteriormente l’esplorazione.

## Definire uno schema di base per la progettazione del portale

Inizia fuori da Tableau, su carta o in un’applicazione per wireframe. Considera la struttura della tua organizzazione e il numero di viste di Tableau applicabili a ogni gruppo di utenti. È sufficiente un livello di navigazione che punti immediatamente al contenuto? Oppure è necessario iniziare con una pagina principale che fornisca collegamenti di navigazione per gruppi di utenti o tipi di report distinti, seguita da un secondo livello con dashboard e viste correlate?

![Diagramma che illustra l’interconnessione tra personale medico, strutture e dati associati.](/tableau/current/it-it/server-linux/it-it/Img/portal_sketch.png)

Dopo aver ottenuto l’approvazione sulla progettazione dai principali soggetti interessati e dagli utenti dei dati, sei pronto per passare alla fase successiva.

## Raccogliere immagini per loghi ed elementi di navigazione

Inizia a pensare alle immagini durante la fase di perfezionamento del mockup iniziale, quindi acquisiscile da librerie di clip-art o di elementi grafici con marchio approvati, oppure crearle da zero in un’applicazione come Photoshop o SnagIt. Anche PowerPoint può essere una buona soluzione se prevedi di creare anteprime di navigazione di tipi di grafici comuni.

![Logo del portale Health Group.](/tableau/current/it-it/server-linux/it-it/Img/portal_logo.png)

## Disporre testo, immagini e fogli selezionati in una dashboard

Crea una cartella di lavoro con una dashboard per il portale, utilizzando un [layout affiancato](https://help.tableau.com/current/pro/desktop/it-it/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts) per posizionare e ridimensionare in modo più prevedibile gli elementi in dispositivi diversi. Quindi inizia ad aggiungere oggetti di testo e immagine, nonché eventuali fogli per le viste dati che desideri evidenziare immediatamente nel portale. Per perfezionare la spaziatura tra questi elementi della dashboard, inserisci oggetti vuoti e regola le loro dimensioni. Per maggiori informazioni, consulta [Creare una dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboards_create.htm#Add_objects).

**Suggerimento:** per gli elementi dinamici che mostrano contenuti comuni o creati di recente, includi fogli basati su [viste amministrative personalizzate](https://help.tableau.com/current/server/it-it/adminview_postgres.htm).

## Collegare elementi della dashboard ai contenuti

Se nel portale è presente un secondo livello di navigazione, utilizza le [azioni di filtro](https://help.tableau.com/current/pro/desktop/it-it/actions_filter.htm) per passare a una dashboard secondaria da quella principale. Per creare collegamenti che aprono direttamente viste dati, fai clic con il pulsante destro del mouse sugli oggetti immagine e scegli Imposta URL Nell’esempio seguente, ogni freccia colorata e il testo associato costituiscono un’immagine che indirizza all’URL di una vista. Puoi persino puntare a viste vuote con origini dati precaricate, invitando gli utenti a creare nuovi contenuti di Tableau nell’area di lavoro di Web authoring.

**Suggerimento:** per aggiungere collegamenti ipertestuali agli oggetti di testo, includi l’URL completo (ad esempio `http://www.tableau.com`).

![Pagina Web che mostra il portale dati di Health Group e offre la possibilità di esplorare dati geografici e creare viste personalizzate.](/tableau/current/it-it/server-linux/it-it/Img/portal_final.png)

## Pubblicare, testare e perfezionare il portale

Pubblica la cartella di lavoro nel server e fornisci l’URL della dashboard agli utenti. La progettazione di un portale, come la stessa analisi dei dati, è un processo ciclico. Ora che il portale è pubblicato inizia a raccogliere il feedback degli utenti per poter ottimizzare costantemente l’esperienza

**Suggerimento:** come tocco finale, nascondi la barra degli strumenti di Tableau per dare al portale un aspetto personalizzato. Dopo il punto interrogativo alla fine dell’URL della dashboard, aggiungi `:embed=y&amp;:toolbar=n`