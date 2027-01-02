---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bbd10ba6652bb038eeb5d7acbc0416e0327fca22cd653c660c275edb8730ca6
title: "Guida introduttiva: Grafici combinati"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91f91ddaeffacad61c65a4768a057957bb451ea45e87870444a8df5771305675
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un grafico combinato

I grafici combinati sono viste che utilizzano più tipi di indicatori nella stessa visualizzazione. Ad esempio, è possibile mostrare la somma del profitto come barre con una linea sopra di esse che indica la somma delle vendite. È inoltre possibile utilizzare i grafici combinati per visualizzare più livelli di dettaglio nella stessa vista. Ad esempio, è possibile avere un grafico a linee con le singole linee che mostrano le vendite medie nel tempo per ogni segmento di clientela, quindi è possibile avere un’altra riga che mostri la media combinata tra tutti i segmenti di clienti.

Per creare un grafico combinato, esegui la procedura seguente:

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla pagina dei dati di esempio di Tableau Public.
2. Passa a un nuovo foglio di lavoro.
3. Nel riquadro **Dati**, trascina Data ordine nello spazio Colonne.
4. Nello spazio Colonne, fai clic con il tasto destro del mouse su ANNO (data di ordinamento) e seleziona Mese
    
    ![Menu Filtro con l’opzione Mese selezionata ed evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/area_charts1.2.png)
5. Nel riquadro **Dati**, trascina Vendite nello spazio Righe.
6. Nel riquadro **Dati**, trascina Profitto nello spazio Righe e posizionalo a destra di SUM(Vendite).
7. Nello spazio Righe, fai clic con il pulsante destro del mouse su SOMMA(Profitto) e seleziona Doppio asse.
    
    ![Grafico a linee con menu contestuale espanso e l’opzione Doppio asse selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/combo_chart3.png)
    
    La vista verrà aggiornata. Nomi misure viene aggiunto a Colore nella scheda Indicatori per distinguere le linee.
    
    ![Visualizzazione di un grafico a linee che mostra profitto e vendite per mese, con il profitto mostrato in blu e le vendite in arancione.](/tableau/current/it-it/public/desktop/it-it/Img/combo_chart2.png)
    
    **Nota**: alcuni indicatori possono essere nascosti dietro altri. Per spostare gli indicatori avanti o indietro, fai clic con il pulsante destro del mouse su uno degli assi nella visualizzazione e seleziona Sposta indicatori indietro o Sposta indicatori avanti.
8. Sulla scheda SOMMA(Profitto), fai clic sul menu a discesa Tipo di indicatore e seleziona Barra.
    
    ![Scheda Indicatori con l’indicatore Somma dei profitti selezionato e un menu a discesa espanso con l’opzione del grafico a barre selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/combo_chart4.png)
9. Nella visualizzazione, fai con il pulsante destro del mouse sull’asse Profitto e seleziona Sincronizza asse.
    
    ![Grafico a barre con menu contestuale espanso e l’opzione Sincronizza asse selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/combo_chart5.png)
    
    La vista viene aggiornata per apparire in questo modo:
    
    ![Visualizzazione che mostra profitto e vendite per mese, con il profitto mostrato con barre blu e le vendite con una riga arancione.](/tableau/current/it-it/public/desktop/it-it/Img/combo_chart6.png)