---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae27ba48b1ed5965b2761653db35ea943b98f1e1802f0ac724db2db985626801
title: Usare la Visibilità dinamica delle zone
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 310c129eb6b5202d26c356a970bda8cbc85c6aee306b7f74e3c8a04abb29dd94
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Usare la Visibilità dinamica delle zone

Lo spazio nella dashboard è prezioso, soprattutto se vuoi rivelare progressivamente gli approfondimenti sui dati. Con la Visibilità dinamica delle zone puoi nascondere o rivelare le zone (elementi della dashboard affiancati o mobili) in base al valore di un campo o parametro. Quando interagisci, le zone sulla dashboard appaiono o scompaiono. Il risultato è una dashboard dinamica che non compromette il layout desiderato.

Sebbene tu possa [mostrare o nascondere oggetti facendo clic su un pulsante in una dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboards_create.htm#Show), la Visibilità dinamica delle zone ti consente di mostrare e nascondere automaticamente gli oggetti. Questo è l’ideale per le dashboard utilizzate da gruppi di utenti differenti. Ad esempio, potresti voler mostrare a diversi gruppi di utenti zone diverse quando visitano la tua dashboard.

Puoi utilizzare la Visibilità dinamica delle zone anche con le [Azioni dei parametri](https://help.tableau.com/current/pro/desktop/it-it/actions_parameters.htm). Ad esempio, quando un utente fa clic su un segno in una vista, viene visualizzata una zona precedentemente nascosta. Questo è l’ideale per le dashboard complesse perché ti consente di scegliere quando vengono rivelati livelli di dati più profondi.

## Tipi di campi supportati

Per essere utilizzato per la Visibilità dinamica delle zone, un campo o un parametro deve essere:

- Booleano.
- Valore singolo.
- Indipendente dalla vista, il che significa che il campo restituisce un valore costante indipendente dalla struttura della vista, ad esempio un calcolo del livello di dettaglio (LOD) fisso.

## Configurare una zona dinamica nella dashboard

L’esempio seguente ha due fogli che utilizzano i [dati di un supermercato](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-connect.htm): il primo foglio ha un grafico a barre con Vendite per categoria e il secondo ha un grafico a barre con Vendite per sottocategoria. Utilizzando la Visibilità dinamica delle zone, il secondo foglio è visibile solo dopo aver fatto clic su un indicatore nell’area Vendite per categoria. Questo esempio si basa su un campo calcolato booleano, utilizzato come campo di origine per un’azione del parametro. Affinché il calcolo possa essere utilizzato come campo sorgente per l’azione del parametro, il calcolo deve essere aggiunto alla scheda degli indicatori.

1. Nel foglio Vendite per categoria, [crea un parametro](https://help.tableau.com/current/pro/desktop/it-it/parameters_create.htm). In questo esempio, il parametro Tipo di dati deve essere impostato su Booleano.
2. Nel foglio Vendite per categoria, [crea un campo calcolato](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_formulas.htm). Questo esempio utilizza il seguente calcolo: `True`
3. Nel foglio Vendite per categoria, trascina il calcolo che hai creato su Dettagli nella scheda degli indicatori.
4. Creare una dashboard.
5. Trascina il foglio che vuoi sempre visibile nella tua dashboard. Nel nostro esempio, vogliamo che siano visibili le Vendite per categoria.
6. Nella tua dashboard fai clic sulla zona Vendite per categoria (oggetto nella dashboard). Quindi, nel menù Foglio di lavoro nella dashboard [crea un’azione parametro](https://help.tableau.com/current/pro/desktop/it-it/actions_parameters.htm). Questo esempio utilizza la seguente azione Modifica parametro:  
    Il foglio di origine è impostato per utilizzare la dashboard che hai creato e il foglio Vendita per categoria.  
    Il Parametro di destinazione è il parametro che hai creato.  
    Il Campo origine è il calcolo che hai creato.  
    ![Un’azione parametro configurata come descritto nel testo che precede questa immagine](/tableau/current/it-it/public/desktop/it-it/Img/dynamic_zone_action.png)
7. Trascina il foglio di lavoro Vendite per sottocategoria nella dashboard.
8. Fai clic sulla zona Vendite per categoria. Nell’angolo in alto a destra, fai clic sulla freccia a discesa e seleziona Usa come filtro.
9. Fai clic sull’area Vendite per sottocategoria e poi sulla scheda Layout.
10. Spunta la casella per Controlla la visibilità utilizzando il valore.
11. Nel menù a discesa scegli il parametro che hai creato per controllare la visibilità della zona.

**Nota:** se l’opzione per controllare la visibilità utilizzando il valore non contiene il campo che desideri utilizzare, assicurati che il campo sia un tipo di campo supportato.

![La casella "Controlla visibilità utilizzando il valore" è spuntata e viene selezionato il parametro denominato "Nascondi zona con parametro".](/tableau/current/it-it/public/desktop/it-it/Img/dynamic_zone_visibility.png)

Ora, quando fai clic su un indicatore di categoria nell’area Vendite per categoria, nella dashboard viene visualizzata la zona Vendite per sottocategoria.

![Un’animazione in cui si fa clic su un indicatore in una dashboard che fa apparire un altro grafico utilizzando la Visibilità dinamica delle zone](/tableau/current/it-it/public/desktop/it-it/Img/dynamic_zone_demo.gif)

## Comprendere le limitazioni e i casi limite

La funzionalità di visibilità zone dinamiche non funziona quando si utilizza il foglio di lavoro in [storie](https://help.tableau.com/current/pro/desktop/it-it/stories.htm) (una sequenza di visualizzazioni che vengono combinate per comunicare informazioni).