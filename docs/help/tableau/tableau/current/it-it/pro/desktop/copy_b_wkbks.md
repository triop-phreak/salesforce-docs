---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eb83f470283160388291559e0b36fbdb8260586931b17d2f55977b07d9536e9
title: Copia i fogli e le origini di dati tra cartelle di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/copy_b_wkbks.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/copy_b_wkbks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef94843c891cd4ff147782e3dd6da6e683fc33eaadbef4d0322a367996095832
description: Copy and paste or import sheets and data sources between workbooks in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Copia delle informazioni tra cartelle di lavoro

Singoli fogli, dashboard e storie possono essere copiati e incollati tra cartelle di lavoro in Tableau Desktop (anche se non nel Web authoring). Questa funzionalità consente di copiare facilmente un’analisi o di trasferire un’origine dati in un’altra cartella di lavoro. È anche possibile importare un’intera cartella di lavoro nella cartella di lavoro corrente.

## Cosa viene copiato o salvato con fogli selezionati

Quando copi, salvi o esporti fogli selezionati, vengono copiate anche l’origine dati o le origini utilizzate in tale foglio. Ciò include tutti i calcoli, i parametri, gli insiemi e così via. Sono inclusi anche le forme e i colori personalizzati. Se il foglio da copiare è una dashboard o una storia, vengono copiati anche tutti i fogli utilizzati in tale dashboard, indipendentemente dal fatto che siano nascosti o meno.

I colori e le forme personalizzati saranno disponibili nel foglio copiato o importato, ma non verranno aggiunti al repository di Tableau. Se desideri renderli persistenti per altre cartelle di lavoro, fai riferimento a [Creare tavolozze personalizzate](https://help.tableau.com/current/pro/desktop/it-it/formatting_create_custom_colors.htm) e [Usare le forme personalizzate](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_markproperties.htm#use-custom-shapes).

Se stai tentando di copiare la formattazione tra i fogli, consulta [Copiare e incollare la formattazione del foglio di lavoro](https://help.tableau.com/current/pro/desktop/it-it/formatting_worksheet.htm#copy-and-paste-worksheet-formatting).

## Modalità di gestione degli elementi duplicati da parte di Tableau

Quando incolli o importi i fogli da una cartella di lavoro diversa, alcuni elementi potrebbero già esistere nella cartella di lavoro di destinazione o potrebbero avere lo stesso nome in entrambe le posizioni. Se Tableau rileva un esatto elemento duplicato nel riquadro Dati, ad esempio un calcolo, esso non verrà incollato o importato nella cartella di lavoro di destinazione. Tuttavia, se un elemento nel riquadro Dati ha lo stesso nome ma viene definito diversamente, Tableau lo importa e lo rinomina.

Inoltre, Tableau incolla o importa i fogli e le origini di dati con nomi duplicati solo se il nome è identico o se i loro nomi e contenuti sono identici, rinominando la nuova copia.

## Copia e incolla i fogli tra cartelle di lavoro

Copiare e incollare i fogli è un modo rapido per combinare le informazioni dalle cartelle di lavoro diverse o per creare una nuova cartella di lavoro. È inoltre un’utile soluzione alternativa per [sostituire un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_replace.htm) per un singolo foglio anziché per tutti i fogli che utilizzano l’origine dati. Puoi copiare uno o più fogli dalla vista a schede, a sequenza o fascicolare. Usa MAIUSC + clic o CTRL + clic per selezionare più fogli.

Per copiare e incollare un foglio di lavoro utilizzando la vista a sequenza, esegui le seguenti operazioni:

1. Apri una cartella di lavoro e fai clic sul pulsante Sequenza nella barra di stato.
    
    ![Icona Sequenza sulla barra di stato.](/tableau/current/it-it/pro/desktop/it-it/Img/copy_b_wkbks_paste2_10.0.png)
2. Seleziona le miniature dei fogli da copiare, quindi fai clic con il pulsante destro del mouse (tenendo premuto il tasto Control su Mac) e seleziona Copia.
    
    ![Il menu di scelta rapida per l’anteprima di un foglio visualizza l’opzione Copia.](/tableau/current/it-it/pro/desktop/it-it/Img/copy_b_wkbks_paste1_10.0.png)
    
    Tableau copia le informazioni nel formato di file (.twb o .twbx) della cartella di lavoro.
3. Apri la cartella di lavoro di destinazione o crea una nuova cartella di lavoro. Fai clic con il pulsante destro del mouse (tenendo premuto il tasto Control su Mac) sulla scheda di qualsiasi foglio e seleziona Incolla.
    
    I fogli incollati vengono posizionati dopo i fogli di lavoro, le dashboard e le storie esistenti.  
      
    
    **Nota:** l’opzione Incolla non è disponibile quando il foglio attivo è una storia.
4. Salva le modifiche.

## Esporta e importa i fogli tra cartelle di lavoro

Se desideri estrarre un sottoinsieme di informazioni da una cartella di lavoro più grande da mantenere come file autonomo, puoi esportare o salvare i fogli selezionati in una nuova cartella di lavoro. Puoi quindi importare tale cartella di lavoro in un’altra già esistente per incorporare i fogli e altri oggetti nella cartella di lavoro esistente.

**Nota:** questa procedura descrive come condividere il lavoro tra cartelle di lavoro di Tableau. Inoltre, puoi esportare le viste da utilizzare all’esterno di Tableau. Per maggiori informazioni, vedi [Esportare le viste da Tableau Desktop a un’altra applicazione](https://help.tableau.com/current/pro/desktop/it-it/save_export_image.htm).

1. Apri la cartella di lavoro contenente i fogli che desideri esportare in un nuovo file.
2. Utilizzando il foglio di lavoro a schede, la vista a sequenza o la vista fascicolare, fai clic con il pulsante destro del mouse (clicca tenendo premuto il tasto Control su Mac) sulla scheda del foglio o sulla vista in miniatura, quindi seleziona Esporta per esportare un singolo foglio. Usa MAIUSC + clic o CTRL + clic per selezionare più fogli.
3. Nella finestra di dialogo Salva con nome, specifica il formato di file da salvare (.twb o .twbx), seleziona la posizione del nuovo file della cartella di lavoro, assegna un nome e quindi fai clic su Salva.

![Il menu di scelta rapida di un foglio di lavoro visualizza l’opzione Esporta.](/tableau/current/it-it/pro/desktop/it-it/Img/copy_b_wkbks_export1_10.0.png)

## Importa un’intera cartella di lavoro di Tableau

Dopo aver salvato o esportato i fogli selezionati in un nuovo file della cartella di lavoro (.twb), puoi importare le informazioni in un’altra cartella di lavoro.

1. Con la cartella di lavoro esistente aperta, seleziona File > Importa cartella di lavoro.
2. Seleziona la cartella di lavoro contenente i fogli salvati da un’altra cartella di lavoro e fai clic su Apri.

L’immagine seguente mostra il risultato dell’importazione di una cartella di lavoro contenente un foglio con lo stesso nome del foglio nella cartella di lavoro esistente. Tableau aggiunge un numero dopo il nome del foglio importato.

![Un nome di foglio seguito da un numero indica che è stata importata una cartella di lavoro contenente un foglio con lo stesso nome di un foglio presente nella cartella di lavoro esistente.](/tableau/current/it-it/pro/desktop/it-it/Img/copy_b_wkbks_import1_10.0.png)