---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c8c70e920bc0b48ab77fb576f9fceeb9e1af69c14a0fb764cf46696b5fcc82e
title: Formattare campi e relative etichette
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc558ab1f4ad26c21c9f2649586f1daa5da229b9d4619c61e5d600c6b54aa49d
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Formattare campi e relative etichette

Puoi formattare un campo specifico in una vista, nonché singole etichette di campo. Formattando in questo modo, le modifiche si applicano solo dove appare il campo nella vista oppure solo a una singola etichetta.

## Formattare un campo

Nella vista seguente, il campo Mese (Data ordine) è stato formattato in modo che le intestazioni utilizzino il carattere Tableau Semibold, in blu. Nota che i valori di intestazione lungo l’asse Profitto non sono influenzati.

![Menu di selezione del colore con l'opzione del colore blu selezionata per un campo.](/tableau/current/it-it/public/desktop/it-it/Img/field1.png)

**Per formattare un campo specifico:**

1. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) sul campo e seleziona Formato.
    
    ![Un menu a discesa con opzioni per formattare un campo nello spazio Righe.](/tableau/current/it-it/public/desktop/it-it/Img/field2.png)
    
    Si apre il riquadro Formato con le impostazioni per il campo selezionato.
2. Apporta le modifiche nel riquadro Formato.
    
    Per i campi distinti, ad esempio Regione o Nome cliente, puoi specificare le proprietà relative a carattere e allineamento sia per le aree di intestazione che per quelle del riquadro. Per i campi continui, ad esempio Profitto o Vendite, puoi definire le proprietà relative al carattere per il riquadro e l’asse, oltre al numero e ai colori dei segni di graduazione. Per maggiori informazioni sulle opzioni dell’asse, consulta [Modificare gli assi](https://help.tableau.com/current/public/desktop/it-it/formatting_editaxes.htm). La vista si aggiorna in base alle modifiche apportate in modo che tu possa vedere rapidamente i colori e i formati più adatti per la vista.

## Formattare un’etichetta di campo

Le etichette di campo sono intestazioni di riga e colonna che indicano i campi dati utilizzati per creare una vista. Per impostazione predefinita, Tableau mostra le etichette di campo, ma puoi scegliere di nasconderle. Quando vengono visualizzate si trovano in tre parti diverse della vista: nelle righe, nelle colonne e nell’angolo. La vista seguente mostra un esempio di ciascuno di questi tipi di etichette di campo.

![Etichette dei campi Categoria e Data regione/ordine evidenziate in una visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/field_label1.png)

Puoi formattare il carattere, l’ombreggiatura, l’allineamento e i separatori per ognuno di questi tipi di etichette di campo.

**Per formattare un’etichetta di campo specifica:**

1. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’etichetta di campo nella vista e seleziona Formato.
2. Nel riquadro Formato , specifica le impostazioni del carattere e dell’ombreggiatura delle etichette di campo.

**Nota:** quando negli spazi righe o colonne sono presenti dimensioni multiple, le etichette di campo appaiono adiacenti tra loro nella tabella. Ogni etichetta di campo è separata dalle altre mediante una barra. Specifica un separatore diverso nel riquadro Formato.