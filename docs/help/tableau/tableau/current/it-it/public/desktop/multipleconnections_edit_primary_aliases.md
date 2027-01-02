---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2b9dde6d2bc3e7bad32ce1878bc7572e106d19ba7e9e570ece59577d0cd3237
title: Modificare alias primari
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a5033de7059838a9b3ccaae0dd8182b87da2f76020a5879c5de249bd80bc114
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Valori del campo Alias utilizzando l’unione dei dati

L’unione dei dati è un metodo per combinare i dati. L’unione dei dati funziona integrando i dati dell’origine dati primaria con i dati dell’origine dati secondaria.

L’alias è il nome alternativo che è possibile assegnare a un valore in un campo dimensione. Puoi utilizzare alias per rinominare valori specifici in una dimensione. Può risultare utile quando desideri visualizzare valori di dimensione più pertinenti o descrittivi nella vista rispetto a quanto fornito dai dati originali.

Puoi utilizzare l’unione dei dati come metodo per i valori di re-aliasing in un’origine dati utilizzando i valori campo di un’altra origine dati. A tale scopo, deve esistere un campo nell’origine dati secondaria che contiene alias per un campo nell’origine dati primaria.

Supponiamo, ad esempio, di disporre di un’origine dati primaria contenente informazioni su della frutta, inclusi i nomi della frutta e i valori di codice a cui è associata questa frutta. Un’origine dati secondaria contiene un campo con più valori di codice descrittivo.

<table><colgroup></colgroup><tbody><tr><td><b>Origine dati primaria</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Frutta</b></td><td><b>ID frutta</b></td></tr><tr><td>Mela</td><td>A</td></tr><tr><td>Banana</td><td>B</td></tr></tbody></table></td><td><b>Origine dati secondaria</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>ID alternativo</b></td></tr><tr><td>MEL</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

Quando esegui il re-aliasing di un campo nell’origine dati primaria, puoi creare una vista che sostituisce i valori di codice originali con i valori di codice più descrittivi.

**Nota:** dopo aver utilizzato l’origine dati secondaria per fornire alias per l’origine dati primaria, non è più necessario disporre dell’origine dati secondaria e puoi chiuderla.

### Per assegnare alias ai valori campo

1. Configura le origini dati primaria e secondaria e stabilisci una relazione tra le origini dati. Per maggiori informazioni, consulta [Combinare i dati](https://help.tableau.com/current/public/desktop/it-it/multiple_connections.htm#step4relationships). Le origini dati utilizzate in questo esempio sono Stand di frutta e ID alternativo.
    
    ![Riquadro Dati con il valore Stand di frutta selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/blending_editprimaryalias_ex_main.png)
2. Seleziona l’origine dati primaria nel riquadro Dati e quindi trascina il campo a cui assegnare l’alias nella vista.
    
    Per questo esempio, Stand di frutta è l’origine dati primaria.
3. Seleziona l’origine dati secondaria nel riquadro Dati e trascina il campo contenente le informazioni sull’alias nella vista.
    
    Per questo esempio, l’ID alternativo è l’origine dati secondaria. **Nota:** il campo in uso per assegnare l’alias ai valori campo nell’origine dati primaria non può essere il campo di collegamento utilizzato per collegare le origini dati primaria e secondaria.
    
    In questo esempio, il campo ID alternativo nell’origine dati secondaria contiene le informazioni sull’alias necessarie per il campo Stand di frutta nell’origine dati primaria.
    
    ![Tabella che mostra gli ID dei frutti e i loro ID alternativi.](/tableau/current/it-it/public/desktop/it-it/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sul campo dall’origine dati secondaria e seleziona Modifica alias primari.
    
    I valori nell’origine dati primaria devono avere valori di alias corrispondenti nell’origine dati secondaria. Un asterisco nell’opzione Con alias conferma che le origini dati hanno valori alias corrispondenti.
    
    ![Finestra di dialogo per la modifica degli alias di un ID frutta.](/tableau/current/it-it/public/desktop/it-it/Img/blending_editprimaryalias_ex_dialog.png)

**Nota:** se gli asterischi non vengono visualizzati nell’opzione Con alias, l’origine dati secondaria non ha gli alias corrispondenti ai valori di campo nell’origine dati primaria o esiste più di un valore campo nell’origine dati primaria che ha lo stesso alias nell’origine dati secondaria. In casi come questo, non è possibile l’assegnazione di alias dei valori campo nell’origine dati primaria con i dati dell’origine dati secondaria.

6. Fai clic su OK. I valori di alias nell’origine dati secondaria sostituiscono i valori dei campi nell’origine dati primaria. In questo esempio, i valori di codice più descrittivo provenienti dal campo ID alternativo sostituiscono i valori nel campo ID frutta.
    
    ![Dashboard con righe ID frutta e ID alternativo.](/tableau/current/it-it/public/desktop/it-it/Img/blending_editprimaryalias_ex_aliased.png)
7. (Facoltativo) Seleziona l’origine dati secondaria dal menu Dati e seleziona Chiudi.