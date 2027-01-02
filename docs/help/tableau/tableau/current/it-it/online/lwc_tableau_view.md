---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a0294ab23a348ae994bd7d170d89407746fa8a4ac40372495b2c4efde302ee1
title: Configurare un componente Web Lightning Vista Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/it-it/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ab8e787059c436fb16dc76b8610f82020417407cc4b993ee6b2625c4cf79d39
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Configurare un componente Web Lightning Vista Tableau

Il componente Web Lightning Vista Tableau consente ai clienti Salesforce di trascinare e rilasciare le viste di Tableau incorporate da Tableau Cloud o Tableau Server nelle pagine Lightning di Salesforce. Il componente Web Lightning Vista Tableau supporta l’incorporamento nelle pagine App, Home e Record, nonché nelle pagine di Experience Cloud.

Per istruzioni su come attivare un componente Web Lightning Tableau, aggiungere un URL attendibile, configurare l’autenticazione senza soluzione di continuità e il mapping degli host e aggiungere un componente a una pagina Lightning, consulta [Configurazione dei componenti Web Lightning di Tableau](https://help.tableau.com/current/online/it-it/lwc_seamless_auth.htm).

Dopo aver aggiunto un componente Web Lightning Vista Tableau alla pagina Lightning, configura i campi del componente.

Campo del componenteDescrizione<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descrizione</strong></td></tr><tr><td>URL per la vista Tableau</td><td><p>Questo campo è obbligatorio. Immetti l’URL della vista Tableau che desideri incorporare.</p><p>Per individuare l’URL, apri una nuova scheda e trova la vista di Tableau che desideri incorporare. Seleziona <span class="uicontrol">Condividi</span>, quindi <span class="uicontrol">Copia collegamento</span>.</p><p><strong>Nota:</strong> l’URL deve essere di una vista, non di una cartella di lavoro.</p></td></tr><tr><td>Abilita Single Sign-On</td><td>La selezione di questa casella è obbligatoria se utilizzi l’autenticazione basta su token.</td></tr><tr><td>ID sito</td><td>Questo campo è obbligatorio per l’autenticazione senza soluzione di continuità se non è specificato un mapping host per l’URL utilizzato nel campo <span class="uicontrol">Vista Tableau</span>. Se esiste un mapping host per il sito Tableau, il contenuto di questo campo viene ignorato.</td></tr><tr><td>Mostra le schede</td><td>Seleziona la casella se vuoi mostrare le schede.</td></tr><tr><td>Mostra la barra degli strumenti</td><td>Seleziona la casella se vuoi mostrare la barra degli strumenti.</td></tr><tr><td>Altezza</td><td>Altezza in pixel.</td></tr><tr><td>Parametri di query personalizzati</td><td>Utilizzato per aggiungere parametri personalizzati e per il filtro statico della vista. Immetti NomeCampo=ValoreCampo (ad esempio, Produttore=3M o Regione=Nord).</td></tr><tr><td>Nomi di definizione UAF</td><td><strong>Pagine App, Home e Record</strong><p>Seleziona dalle definizioni di richiesta UAF configurate nelle impostazioni Definizioni richieste UAF Tableau.</p><p>Per aggiungere una definizione:</p><ol><li value="1"><p>Seleziona <span class="uicontrol">Seleziona…</span>.</p></li><li value="2"><p>Utilizza le frecce per spostare le definizioni disponibili nel campo <span class="uicontrol">Selezionate</span>.</p></li><li value="3"><p>Seleziona <span class="uicontrol">OK</span>.</p></li></ol><p><strong>Pagine di Experience Cloud</strong></p><p>Immetti un elenco separato da virgole di nomi di definizioni di attestazioni UAF. Per copiare i nomi delle definizioni, dall'app Salesforce, vai alla pagina di configurazione <span class="uicontrol">Definizioni richieste UAF Tableau</span> e seleziona <span class="uicontrol">Copia</span>.</p></td></tr><tr><td>Modalità di debug</td><td>Seleziona la casella per attivare la modalità di debug.</td></tr><tr><td>Forza aggiornamento</td><td>Durante la risoluzione dei problemi, puoi attivare o disattivare questa casella di controllo per aggiornare solo questo componente invece di aggiornare l’intera pagina Generatore di app Lightning o tutti i componenti nella pagina Lightning.</td></tr><tr><td>Imposta la visibilità del componente: filtri</td><td><p>Crea filtri per determinare quando visualizzare il componente. Ad esempio, puoi filtrare in base a un utente specifico, alle autorizzazioni o al fattore di forma del dispositivo.</p><p>Per aggiungere un filtro:</p><ol><li value="1">Seleziona <span class="uicontrol">Aggiungi filtro</span>.</li><li value="2">Scegli <span class="uicontrol">Seleziona</span> per scegliere un campo in base al quale applicare il filtro.</li><li value="3">Completa la selezione, quindi seleziona <span class="uicontrol">Fine</span>.</li><li value="4">Seleziona <span class="uicontrol">Fine</span> per salvare il filtro.</li></ol><p><strong>Importante</strong>: è necessario immettere i nomi dei campi così come sono definiti nell’origine dati. Ad esempio, se l’origine dati è in inglese, ma i campi dell’origine dati sono tradotti in giapponese per un utente, l’utente deve immettere il nome del campo originale in inglese.</p></td></tr></tbody></table>

### Campi disponibili solo nelle pagine Record

I seguenti campi consentono di applicare dinamicamente un filtro in base a un massimo di due campi. Ad esempio, puoi filtrare in base a “ID account” utilizzando la casella di controllo e in base a “Stato/Regione” utilizzando i filtri avanzati.

Campo del componenteDescrizione

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descrizione</strong></td></tr><tr><td>Filtra in base a ID record</td><td>Utilizzato per il filtro dinamico della vista con l’ID record. Il nome del campo nell’origine dati per la vista deve corrispondere al formato “ID tipo di record” e viene applicata la distinzione tra maiuscole e minuscole. Ad esempio, se la pagina Lightning riguarda record di account, il campo nella vista deve essere denominato “ID account”.</td></tr><tr><td>Nome filtro dinamico di Tableau</td><td>Utilizzato per il filtro dinamico tramite un campo specifico del record corrente. Immetti il nome del campo nell’origine dati per la vista.</td></tr><tr><td>Valore filtro dinamico di Salesforce</td><td>Utilizzato per il filtro dinamico tramite un campo specifico del record corrente. Seleziona il campo corrispondente nel record di Salesforce.</td></tr></tbody></table>

## Risoluzione dei problemi del componente Vista Tableau

Dalla pagina che contiene il componente Web Lightning Vista Tableau, seleziona l’icona a forma di ingranaggio, quindi seleziona Modifica pagina.

1. Fai clic sul componente Web Lightning Vista Tableau per aprire l’editor delle proprietà.
2. Verifica che il campo **URL per la vista di Tableau** contenga un URL valido per una vista di Tableau (non una cartella di lavoro). Apri la finestra di dialogo Condividi per una vista di Tableau, quindi scegli Copia collegamento.
3. La casella di controllo Abilita Single Sign-On deve essere selezionata.
4. Verifica il campo ID sito se non è stato salvato alcun mapping host per questo sito. **Nota**: il campo ID sito viene ignorato se per il sito è definito un mapping host.

- Per Tableau Cloud, il campo deve essere compilato con l’ID del sito copiato dalla finestra di dialogo Condividi della vista di Tableau incorporata.
- Per Tableau Server il campo deve essere vuoto.

Per informazioni sull’altro componente Web Lightning di Tableau, sull’autenticazione senza soluzione di continuità e sulla risoluzione dei problemi, consulta [Configurazione dei componenti Web Lightning di Tableau](https://help.tableau.com/current/online/it-it/lwc_seamless_auth.htm).