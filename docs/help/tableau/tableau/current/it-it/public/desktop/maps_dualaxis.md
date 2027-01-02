---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f6bc9de02aec2416b2026f6cb0b61279bf62a80fe008f9379f4501c7e45ff8a
title: Creare mappe a doppio asse (a strati) in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_dualaxis.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_dualaxis.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9dd35afeac2735ba55a5d50e890af6275baa9056a7792d353eee2afddf0d176
description: Create dual-axis (layered) maps that overlay two sets of geographic data.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare mappe a doppio asse (a strati) in Tableau

In questo articolo viene illustrato come creare mappe a doppio asse (a strati) in Tableau utilizzando diversi esempi. Una mappa a doppio asse è una mappa con due set di dati geografici sovrapposti l’uno sull’altro. Ad esempio, una mappa colorata degli stati degli Stati Uniti con punti dati per ogni città stratificati in alto.

Esistono tre modi per creare una mappa a doppio asse in Tableau:

- [Utilizzando i campi Latitudine (generata) e longitudine (generata)](#generated)
- [Utilizzando campi di latitudine e longitudine personalizzati](#customonly)
- [Utilizzando una combinazione di latitudine (generata) e di longitudine (generata) di Tableau e campi di latitudine e longitudine personalizzati](#custom)

Segui la procedura seguente per informazioni sulla creazione di una mappa a doppio asse utilizzando ognuno di questi metodi.

## Crea una mappa a doppio asse da campi di latitudine (generata) e longitudine (generata) di Tableau

1. Apri Tableau Desktop.
2. Nel riquadro Connetti, in Origini dati salvate, connettiti all’origine dati **Sample-Superstore** .
3. Nel riquadro **Dati**, in Dimensioni, fai doppio clic su Stato.
    
    Si genera una vista mappa.
    
    ![Semplice mappa a punti degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis1.png)
4. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Mappa.
    
    ![Elenco a discesa dei tipi di indicatori con Tipo di mappa selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis2.png)
5. Dal riquadro **Dati**, in Misure, trascina Vendite su Colore nella scheda Indicatori.
    
    La mappa viene aggiornata per mostrare la somma delle vendite per stato. Gli stati con una vendita superiore sono blu scuro e gli stati con meno vendite sono più blu chiaro.
    
    ![Semplice mappa colorata degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis3.png)
6. Nello spazio **Colonne** , trascina tenendo premuto (command+trascina su Mac), il campo Longitudine (generata) per copiarlo e inserirlo a destra del primo campo Longitudine.
    
    ![Crea una mappa a doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis4.gif)
7. Sulla scheda Indicatori, seleziona la scheda **Longitudine (generata)** in alto.
    
    ![Mappa a doppio asse con due schede Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis5.gif)
8. Dal riquadro **Dati**, in Dimensioni, trascina Regione su Colore nella scheda Indicatori.
    
    Si aggiorna la vista mappa sulla sinistra.
    
    ![Due mappe degli Stati Uniti affiancate con diverse tavolozze applicate.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis6.png)
9. Sullo spazio Colonne, fai clic con il pulsante destro del mouse sul campo **Longitudine** (generato) a destra e seleziona Doppio asse.
    
    Le viste delle mappe ora si sovrappongono tra loro. Potrebbe non essere possibile visualizzare la mappa sul livello inferiore.
    
    ![Una mappa che mostra le vendite per regione negli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis7.png)
10. Nella scheda Indicatori, assicurati che la scheda Longitudine (generata) inferiore sia selezionata, quindi fai clic su Colore \> Modifica colori.
11. Nella finestra di dialogo Modifica colori che si apre, fai clic sul menu a discesa Tavolozza, seleziona Grigio, quindi fai clic su OK.
    
    Nota che i colori della mappa sono stati aggiornati.
    
    ![Una mappa a doppio asse degli Stati Uniti che mostra le vendite per regione.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis8.png)
12. Sulla scheda Indicatori, fai clic su Colore.
13. Nella finestra di dialogo a comparsa Colore, in Opacità, sposta il cursore fino al 75% circa.
    
    ![Colori del formato su una mappa a doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis9.gif)

La mappa a doppio asse (a strati) è completa. Per ogni regione è ora possibile vedere quali stati detengono la maggior parte delle vendite.

**Suggerimento**: per modificare il mapping in primo piano, riordinare i campi Longitudine (generata) nello spazio Colonne.

![Una mappa con un doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis10.gif)

## Creare una mappa a doppio asse dai campi di latitudine e longitudine personalizzati

Se l’origine dati contiene campi di latitudine e longitudine personalizzati, è possibile utilizzarli al posto dei campi latitudine (generata) e longitudine (generata) di Tableau per creare una mappa a doppio asse. Segui la procedura indicata di seguito per sapere come fare.

1. Apri Tableau e connettiti a un’origine dati con valori di latitudine e longitudine personalizzati.
2. Passa a un nuovo foglio di lavoro.
3. Nel riquadro **Dati**, fai clic con il pulsante destro del mouse sul campo Latitudine personalizzato e seleziona Ruolo geografico > Latitudine.
    
    ![Menu contestuale del campo Misura con il ruolo geografico Latitudine applicato.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis27.png)
    
    Nota che il ruolo geografico di Latitudine potrebbe essere già assegnato al campo.
4. Nel riquadro **Dati**, fai clic con il pulsante destro del mouse sul campo Longitudine personalizzato e seleziona Ruolo geografico > Longitudine.
    
    Nota che il ruolo geografico Longitudine potrebbe essere già assegnato al campo.
5. Dal riquadro **Dati**, trascina il campo Latitudine personalizzato nello spazio Righe.
6. Dal riquadro **Dati**, trascina il campo Longitudine personalizzato nello spazio Colonne.
7. Dal riquadro **Dati**, in Dimensioni, trascina un campo geografico in Dettaglio sulla scheda Indicatori.
    
    In questo esempio viene utilizzato il campo geografico Paese (Nome).
    
    ![Una mappa del Giappone con un punto blu al centro.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis29.png)
8. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Mappa.
    
    ![Elenco a discesa dei tipi di indicatori con Tipo di mappa selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis2.png)
    
    La mappa viene aggiornata in una mappa colorata.
9. Nello spazio Righe, fai clic tenendo premuto CTRL (Comando-clic su Mac) e trascina il campo Latitudine personalizzato a destra. In questo modo viene copiato il campo.
    
    Viene creata una seconda mappa identica e la scheda Indicatori si aggiorna per includere tre schede. La scheda intermedia è per la mappa superiore, mentre la scheda inferiore è per la mappa inferiore.
    
    ![Una mappa del Giappone a due assi, con una mappa sopra l'altra.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis30.png)
10. Nella scheda Indicatori, fai clic sulla scheda inferiore e rimuovi il campo geografico trascinandolo via.
11. Dal riquadro **Dati**, trascina un nuovo campo geografico in Dettaglio sulla scheda Indicatori.
    
    In questo esempio viene utilizzato Aeroporto (Città).
    
    ![Una mappa del Giappone a due assi, con una mappa sopra l'altra. Una mappa è una mappa colorata, l'altra è una mappa a punti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis31.png)
12. Nella scheda Indicatori, fai clic su Colore e seleziona un colore per gli indicatori. In questo esempio, viene utilizzato il colore arancione.
13. Nello spazio Righe, fai clic con il pulsante destro del mouse sul campo Latitudine personalizzato a destra e seleziona Doppio asse.
    
    Le due mappe sono ora combinate.
    
    ![Una mappa a doppio asse che mostra le posizioni di 41 punti dati in Giappone.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis32.png)

## Creare una mappa a doppio asse da una combinazione di campi di latitudine e longitudine generati e personalizzati

Segui i passaggi in ogni scenario per imparare a creare una mappa a doppio asse da campi di latitudine e longitudine generati e personalizzati.

* * *

### Migliori pratiche per la creazione di mappe a doppio asse con due serie di campi di latitudine e longitudine:

- I campi Latitudine (generata) e Longitudine (generata) devono essere inseriti negli spazi Colonne e Righe.
- I campi di latitudine e longitudine personalizzati devono essere posizionati in Dettaglio sulla scheda Indicatori e quindi convertiti in dimensioni. Per maggiori informazioni, consulta i [passaggi 11 e 12](#dimension) nello Scenario 1.
- I campi di latitudine e longitudine personalizzati devono essere assegnati ai ruoli geografici Latitudine e Longitudine. Per maggiori informazioni, consulta [Assegnare ruoli geografici](https://help.tableau.com/current/public/desktop/it-it/maps_geographicroles.htm).
- Quando vengono unite origini dati, utilizzare un join esterno completo. Per maggiori informazioni, consulta [Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm).

* * *

### Scenario 1: utilizzo dei campi di latitudine e longitudine generati e personalizzati da una singola origine dati

1. Apri Tableau Desktop e connettiti a un’origine dati.
    
    In questo esempio viene utilizzato un foglio di calcolo di Excel contenente nomi di paese e di città, nonché colonne di latitudine e longitudine personalizzate per le posizioni degli aeroporti in tutto il mondo.
    
    ![Una tabella che mostra i dati dell'aeroporto, inclusi codice IATA, nome, città, paese e coordinate geografiche.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis12.png)
2. Passa a un nuovo foglio di lavoro.
    
    Nota che nel riquadro Dati, in Misure, esistono due serie di campi di latitudine e longitudine: i campi di latitudine e longitudine personalizzati dall’origine dati e i campi di latitudine e di longitudine generati creati dai campi geografici.
    
    ![Misure nel riquadro Dati, che mostra quattro misure con campi geografici applicati.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis13.png)
3. Dal riquadro **Dati**, in Misure, trascina Longitudine (generata) nello spazio Colonne.
4. Dal riquadro **Dati**, in Misure, trascina Latitudine (generata) nello spazio Righe.
5. Dal riquadro **Dati**, in Dimensioni, trascina posizione geografica in Dettaglio sulla scheda Indicatori.
    
    In questo esempio viene utilizzato **Paese (Nome)**. Viene creata una vista mappa con punti dati per ogni paese nell’origine dati.
    
    ![Semplice mappa a punti del mondo.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis11.png)
6. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Mappa.
    
    ![Elenco a discesa dei tipi di indicatori con Tipo di mappa selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis14.png)
7. Nello spazio Righe, fai clic tenendo premuto CTRL (Comando-clic su Mac) e trascina il campo Latitudine (generata) personalizzato a destra. In questo modo viene copiato il campo.
    
    Viene creata una seconda mappa identica e la scheda Indicatori si aggiorna per includere due schede etichettate Latitudine (generata). La scheda superiore è per la mappa superiore, mentre la scheda inferiore è per la mappa inferiore.
    
    ![Aggiungi un doppio asse a una mappa.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis15.gif)
8. Nella scheda Indicatori, fai clic **sulla scheda Latitudine** (generata) in basso e rimuovi Paese(nome).
    
    ![Una mappa con un doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis16.gif)
9. Dal riquadro Dati, in Misure, trascina il campo **Latitudine** personalizzato su Dettaglio nella scheda Indicatori.
10. Dal riquadro Dati, in Misure, trascina il campo **Longitudine** personalizzato su Dettaglio nella scheda Indicatori.
11. Nella scheda Indicatori, fai clic con il pulsante destro del mouse sul campo **Latitudine** personalizzato e seleziona Dimensione.
12. Ripeti il passaggio 11 per il campo **Longitudine** personalizzato.
    
    ![Converti una misura in una dimensione.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis17.gif)
13. Sulla scheda Indicatori, fai clic su Colore, quindi seleziona un nuovo colore.
    
    In questo esempio, viene utilizzato il colore arancione.
14. Nello spazio Righe, fai clic con il pulsante destro del mouse sul campo Latitudine (generata) a destra e seleziona Doppio asse.
    
    ![Menu a discesa del campo Latitudine con l’opzione Doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis18.png)
    
    Le due mappe sono ora combinate. È possibile filtrare la vista in base alle necessità o ingrandire un’area particolare.
    
    ![Mappa a punti degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis19.png)

#### Controlla il tuo lavoro! Osserva i passaggi 2 - 14 di seguito:

![Crea una mappa a doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis20.gif)

* * *

### Scenario 2: unire dati spaziali con un’origine dati indipendente e tracciare i dati da entrambi sulla stessa mappa

1. Apri Tableau Desktop e connettiti ai dati spaziali. Per maggiori informazioni, consulta [Connettersi a file spaziali](https://help.tableau.com/current/public/desktop/it-it/maps_shapefiles.htm#Connect).
    
    In questo esempio viene utilizzato un file di forma con dati poligono per gli stati degli Stati Uniti.
2. Nella pagina Origine dati, nel riquadro Connessioni, fai clic su Aggiungi.
3. Connettiti a un’altra origine dati.
    
    In questo esempio viene utilizzato un foglio di calcolo di Excel con colonne di latitudine e longitudine personalizzate.
4. Aggiungi la nuova origine dati ai dati spaziali utilizzando un join esterno completo. Per maggiori informazioni su come creare un join di dati, consulta [Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm).
    
    In questo esempio il foglio di calcolo di Excel viene unito tramite join al file di forma utilizzando colonne contenenti nomi di stato di ogni origine dati.
    
    ![Join esterno completo di due origini dati.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis21.png)
5. Passa a un nuovo foglio di lavoro.
    
    Nota che nel riquadro Dati sono presenti due insiemi di Dimensioni e due insiemi di Misure: una per ognuna delle origini dati.
6. Dal riquadro **Dati**, in Misure, trascina Latitudine (generata) nello spazio Righe.
7. Dal riquadro **Dati**, in Misure, trascina Longitudine (generata) nello spazio Colonne.
    
    Viene creata una mappa vuota.
8. Dal riquadro **Dati** , trascina il campo Geometria dall’origine dati spaziale o un campo geografico dall’origine dati di Excel a Dettaglio sulla scheda Indicatori.
    
    Il campo scelto è per il livello inferiore dei dati. Ad esempio, se nel file spaziale sono presenti dati poligono, usa il campo Geometria in modo che il livello inferiore venga riempito di poligoni. Se nel file spaziale sono presenti geometrie lineari, usa un campo geografico dall’origine dati di Excel e formatta la mappa come mappa colorata o a punti.
    
    In questo esempio viene utilizzato il campo **Geometria** del file di forma. La mappa viene aggiornata in una mappa colorata degli Stati Uniti.
    
    ![Mappa colorata degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis22.png)
9. Nello spazio Righe, fai clic tenendo premuto CTRL (Comando-clic su Mac) e trascina il campo Latitudine (generata) a destra. In questo modo viene copiato il campo.
    
    Viene creata una seconda mappa identica e la scheda Indicatori si aggiorna per includere due schede etichettate Latitudine (generata). La scheda superiore è per la mappa superiore, mentre la scheda inferiore è per la mappa inferiore.
10. Nella scheda Indicatori, fai clic **sulla scheda Latitudine (generata)** inferiore e rimuovi il campo geografico.
    
    In questo esempio, COLLECT(Geometria) viene rimosso.
    
    ![Una mappa con un doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis23.gif)
11. Nel riquadro **Dati**, in Misure, fai clic con il pulsante destro del mouse sul campo Latitudine personalizzato e seleziona Ruolo geografico > Latitudine. Per maggiori informazioni, consulta [Assegnare ruoli geografici](https://help.tableau.com/current/public/desktop/it-it/maps_geographicroles.htm).
12. Nel riquadro **Dati**, in Misure, fai clic con il pulsante destro del mouse sul campo Longitudine personalizzato e seleziona Ruolo geografico > Longitudine.
13. Dal riquadro **Dati**, in Misure, trascina il campo Latitudine personalizzato su Dettaglio nella scheda Indicatori.
    
    In questo esempio, il campo Latitudine personalizzato è denominato Y.
14. Dal riquadro **Dati**, in Misure, trascina il campo Longitudine personalizzato su Dettaglio nella scheda Indicatori.
    
    In questo esempio, il campo Longitudine personalizzato è denominato X.
    
    ![Una scheda Indicatori con opzioni per due assi.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis25.png)
15. Nella scheda Indicatori, fai clic con il pulsante destro del mouse sul campo Latitudine personalizzato e seleziona Dimensione.
16. Ripeti il passaggio 13 per il campo Longitudine personalizzato.
    
    ![Converti una misura in una dimensione.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis24.gif)
17. Sulla scheda Indicatori, fai clic su Colore, quindi seleziona un nuovo colore.
    
    In questo esempio, viene utilizzato il colore arancione.
18. Nello spazio Righe, fai clic con il pulsante destro del mouse sul campo Latitudine (generata) a destra e seleziona Doppio asse.
    
    Le due mappe sono ora combinate. È possibile filtrare la vista in base alle necessità o ingrandire un’area particolare.
    
    ![Mappa a doppio asse degli Stati Uniti. Uno con il tipo di indicatore Mappa e l'altro con il tipo di indicatore automatico.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis26.png)

#### Controlla il tuo lavoro! Osserva i passaggi 1 - 18 di seguito:

![Crea una mappa a doppio asse.](/tableau/current/it-it/public/desktop/it-it/Img/maps_dualaxis27.gif)

## Vedi anche

[Creare una mappa a doppio asse da dati spaziali](https://help.tableau.com/current/public/desktop/it-it/maps_shapefiles.htm#dual)

[Creare un join dei dati](https://help.tableau.com/current/public/desktop/it-it/joining_tables.htm)

[File spaziale](https://help.tableau.com/current/public/desktop/it-it/examples_spatial_files.htm)

[Assegnare ruoli geografici](https://help.tableau.com/current/public/desktop/it-it/maps_geographicroles.htm)