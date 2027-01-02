---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db1fc17aff2ef9ffdf1791cf94ba6e350670a651fc0940888655291e5f1ab7f3
title: Sostituire le origini dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0763ecee853830a2101255b8dcc7b6b54add958de911dc9e30b0d497acf02f3a
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Sostituire le origini dati

**Nota:** la sostituzione di un’origine dati non è supportata da Tableau Cloud o Tableau Server e deve essere eseguita in Tableau Desktop.

Gli utenti possono aggiornare una cartella o un foglio di lavoro con un’origine dati differente. La sostituzione di un’origine dati non comporta l’unione o la modifica delle origini dati. Reindirizza i campi utilizzati nel foglio di lavoro per mapparli ai campi corrispondenti della nuova origine dati. Qualsiasi campo creato dall’utente nell’origine dati _originale_ viene ricopiato sull’origine dati nuova. I campi che non sono inclusi nell’origine dati originale devono essere copiati e incollati manualmente nella _nuova_ origine dati prima di sostituire quella vecchia. Quando sostituisci un’origine dati, le strutture delle cartelle non vengono ricopiate.

Le due origini dati non devono necessariamente essere identiche. Le eventuali differenze tra le origini dati influiranno sui fogli nella cartella di lavoro e sui campi nella vista. Qualsiasi campo, gruppo, insieme e campo calcolato che non esiste nella nuova origine dati (o che esiste con un nome diverso) verrà rimosso dal riquadro Dati. Per maggiori informazioni su come sostituire i riferimenti ai campi per correggere i campi non validi, consulta [Modificare le origini dati](https://help.tableau.com/current/public/desktop/it-it/howto_connect.htm).

### Sostituire una origine dati

Per sostituire una origine dati completa le seguenti fasi.

1. Apri una cartella di lavoro che si connette all’origine dati _originale_.
2. Seleziona Dati > Nuova origine dati, quindi connettiti alla _nuova_ origine dati.
3. Nella pagina Origine Dati, trascina una tabella nel canvas per configurare l’origine dati (questa operazione non viene eseguita in modo automatico).
4. Passa alla scheda del foglio e seleziona Dati > Sostituisci origine dati.
    
    **Nota:** per rendere disponibile l’opzione Sostituisci origine dati è necessaria la presenza di almeno un campo nella vista.
    
    ![Menu a discesa di opzioni per la gestione delle origini dati.](/tableau/current/it-it/public/desktop/it-it/Img/connect_basic_replace1.png)
5. Nella finestra di dialogo Sostituisci origine dati, seleziona l’origine dati Corrente e l’origine dati Sostitutiva.
6. (facoltativo) Nel campo **Corrente** seleziona la casella di controllo per sostituire solo il foglio di lavoro corrente.
7. Al termine, seleziona OK.

Tutti i fogli di lavoro, le dashboard e le storie che utilizzavano l’origine dati _originale_ vengono aggiornati per utilizzare la _nuova_ origine dati. Per ripristinare le modifiche e tornare all’origine dati originale, fai clic su Annulla dalla barra degli strumenti.

**Nota:** puoi sostituire un’origine dati con un’altra origine dati solo quando entrambe sono origini dati relazionali o multidimensionali (cubi). In Tableau, le origini dati cubo sono supportate solo per Windows.

### Sostituire l’origine dati per un singolo foglio

Se vuoi sostituire l’origine dati per un singolo foglio, seleziona la casella di controllo per Sostituisci solo il foglio di lavoro corrente.

![](/tableau/current/it-it/public/desktop/it-it/Img/replace_datasource.png "Finestra di dialogo Sostituisci origine dati con la casella di controllo selezionata per sostituire solo il foglio di lavoro corrente")

## Origini dati pubblicate

Quando pubblichi un’origine dati da una cartella di lavoro, la cartella di lavoro corrente in Tableau Desktop si connetterà automaticamente all’origine dati pubblicata e chiuderà l’origine dati locale.