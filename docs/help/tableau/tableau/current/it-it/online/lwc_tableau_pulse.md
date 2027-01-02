---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbae8ca374feb82c15369001f23b89cfb48967abef24d75276f46b210f9aaca3
title: Configurare un componente Web Lightning Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/it-it/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 978837abef42a4284f3ff4e88f6c625d4454b1171d519d078c4d060d1aaa8857
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare un componente Web Lightning Tableau Pulse

Il componente Web Lightning Tableau Pulse consente ai clienti Salesforce di trascinare e rilasciare le metriche di Tableau Pulse incorporate da Tableau Cloud nelle pagine Lightning di Salesforce. Il componente Web Lightning Tableau Pulse supporta l’incorporamento nelle pagine App, Home e Record, nonché in Experience Cloud e nella barra delle utilità di Salesforce.

Per istruzioni su come attivare un componente Web Lightning Tableau, aggiungere un URL attendibile, configurare l’autenticazione senza soluzione di continuità e il mapping degli host e aggiungere un componente a una pagina Lightning, consulta [Configurazione dei componenti Web Lightning di Tableau](https://help.tableau.com/current/online/it-it/lwc_seamless_auth.htm).

Dopo aver aggiunto un componente Web Lightning Tableau Pulse alla pagina Lightning, configura i campi del componente.

Campo del componenteDescrizione<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descrizione</strong></td></tr><tr><td>URL di Tableau Pulse</td><td>Questo campo è obbligatorio. Immetti l’URL della pagina o della metrica di Tableau Pulse che desideri incorporare.</td></tr><tr><td>ID sito</td><td>Questo campo è obbligatorio per l’autenticazione senza soluzione di continuità se non è specificato un mapping host per l’URL utilizzato nel campo <strong>URL di Tableau Pulse</strong>. Se esiste un mapping host per il sito Tableau, il contenuto di questo campo viene ignorato.</td></tr><tr><td>Altezza</td><td>Altezza in pixel. Se è impostata sul valore predefinito 0, l’altezza si regola automaticamente per adattarsi al meglio al layout selezionato.</td></tr><tr><td>Layout</td><td>Determina la dimensione e il livello di dettaglio visualizzati. Scegli tra il layout completo, compatto o mini.</td></tr><tr><td>Nomi di definizione UAF</td><td><p><strong>Pagine App, Home e Record</strong></p><p>Seleziona dalle definizioni di richiesta UAF configurate nelle impostazioni Definizioni richieste UAF Tableau.</p><p>Per aggiungere una definizione:</p><ol><li value="1"><p>Seleziona <span class="uicontrol">Seleziona…</span>.</p></li><li value="2"><p>Utilizza le frecce per spostare le definizioni disponibili nel campo <span class="uicontrol">Selezionate</span>.</p></li><li value="3"><p>Seleziona <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Pagine di Experience Cloud e barra delle utilità di Salesforce</strong></p><p>Immetti un elenco separato da virgole di nomi di definizioni di attestazioni UAF. Per copiare i nomi delle definizioni, dall'app Salesforce, vai alla pagina di configurazione <span class="uicontrol">Definizioni richieste UAF Tableau</span> e seleziona <span class="uicontrol">Copia</span>.</p></td></tr><tr><td>Modalità di debug</td><td>Seleziona la casella per attivare la modalità di debug.</td></tr><tr><td>Forza aggiornamento</td><td>Durante la risoluzione dei problemi, puoi attivare o disattivare questa casella di controllo per aggiornare solo questo componente invece di aggiornare l’intera pagina Generatore di app Lightning o tutti i componenti nella pagina Lightning.</td></tr><tr><td>Imposta la visibilità del componente: filtri</td><td><p>Crea filtri per determinare quando visualizzare il componente. Ad esempio, puoi filtrare in base a un utente specifico, alle autorizzazioni o al fattore di forma del dispositivo.</p><p>Per aggiungere un filtro:</p><ol><li value="1">Seleziona <span class="uicontrol">Aggiungi filtro</span>.</li><li value="2">Scegli <span class="uicontrol">Seleziona</span> per scegliere un campo in base al quale applicare il filtro.</li><li value="3">Completa la selezione, quindi seleziona <span class="uicontrol">Fine</span>.</li><li value="4">Seleziona <span class="uicontrol">Fine</span> per salvare il filtro.</li></ol><p><strong>Importante</strong>: è necessario immettere i nomi dei campi così come sono definiti nell’origine dati. Ad esempio, se l’origine dati è in inglese, ma i campi dell’origine dati sono tradotti in giapponese per un utente, l’utente deve immettere il nome del campo originale in inglese.</p></td></tr><tr><td>Filtri statici</td><td>Consente di aggiungere filtri statici alla metrica di Tableau Pulse, ad esempio Regione=Nord.</td></tr></tbody></table>

### Campi disponibili solo nelle pagine Record

I seguenti campi consentono di applicare dinamicamente un filtro in base a un massimo di due campi. Ad esempio, puoi filtrare in base a “ID account” utilizzando la casella di controllo e in base a “Stato/Regione” utilizzando i filtri avanzati.

Campo del componenteDescrizione

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descrizione</strong></td></tr><tr><td>Filtra in base a ID record</td><td>Utilizzato per il filtro dinamico della vista con l’ID record. Il nome del campo nell’origine dati per la metrica di Pulse deve corrispondere al formato “ID tipo di record” e viene applicata la distinzione tra maiuscole e minuscole. Ad esempio, se la pagina Lightning riguarda record di account, il campo nella metrica di Pulse deve essere denominato “ID account”.</td></tr><tr><td>Nome filtro dinamico di Tableau</td><td>Utilizzato per il filtro dinamico tramite un campo specifico del record corrente. Immetti il nome del campo nell’origine dati per la metrica di Pulse.</td></tr><tr><td>Valore filtro dinamico di Salesforce</td><td>Utilizzato per il filtro dinamico tramite un campo specifico del record corrente. Seleziona il campo corrispondente nel record di Salesforce.</td></tr></tbody></table>

## Risoluzione dei problemi del componente Tableau Pulse

Dalla pagina che contiene il componente Web Lightning Tableau Pulse seleziona l’icona a forma di ingranaggio, quindi seleziona Modifica pagina.

1. Fai clic sul componente Web Lightning Tableau Pulse per aprire l’editor delle proprietà.
2. Verifica che il campo **URL di Tableau Pulse** contenga un URL valido per una pagina o una metrica di Tableau Pulse.
3. Verifica che il campo **ID sito** venga popolato con l’ID del sito per il sito Tableau. Per trovare l’ID del sito, apri la finestra di dialogo Condividi per la cartella di lavoro o la vista dal sito Tableau.

Per informazioni sull’altro componente Web Lightning di Tableau, sull’autenticazione senza soluzione di continuità e sulla risoluzione dei problemi, consulta [Configurazione dei componenti Web Lightning di Tableau](https://help.tableau.com/current/online/it-it/lwc_seamless_auth.htm).