---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 767dd3d6092cabdc5c53f3b5867f456f4da71496c15565e52db0e92a33197f33
title: Spostare gli indicatori
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b838090b257381cdebcd27ec8a92aeaae9f68934bdb3819207ba01d22e4548cb
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Spostare gli indicatori

In una vista a doppio asse che contiene molti indicatori, alcuni tra questi ultimi possono essere nascosti dietro ad altri, rendendo difficile visualizzare i dettagli nella vista. Tableau fornisce un’opzione per **Spostare gli indicatori** per spostare gli indicatori selezionati avanti o indietro, a seconda dell’asse selezionato.

Per spostare gli indicatori avanti o indietro, fai clic con il pulsante destro del mouse su uno degli assi e seleziona una delle seguenti opzioni:

- Sposta indicatori avanti
- Sposta indicatori indietro

### Esempio: sposta indicatori avanti

In questo esempio supponiamo di avere una vista che utilizza il tipo di indicatore Cerchio su un doppio asse e che mostri le Vendite e il Profitto del reparto per ogni Categoria.

La forma di ogni indicatore rappresenta Vendite e Profitti, mentre Categoria viene codificato come Colore. L’asse a destra rappresenta l’indicatore delle Vendite, mentre quello a sinistra rappresenta l’indicatore di Profitto.

Poiché gli indicatori di profitto sono in primo piano, è difficile vedere gli indicatori delle Vendite nella categoria di Forniture da ufficio.

Per spostare gli indicatori delle Vendite davanti a quelli di Profitto, esegui le operazioni seguenti:

1. Fai clic con il pulsante destro del mouse sull’asse Vendite.
2. Seleziona Sposta indicatori avanti dal menu contestuale.
    
    ![Menu contestuale dell'asse con l’opzione per spostare gli indicatori in primo piano selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/movemarks_front.png)
    
    Spostando l’indicatore delle Vendite nella parte anteriore, puoi ora osservare che le elastici in gomma sono inferiori a 100,000 $ nelle vendite, mentre prima erano praticamente invisibili.
    
    ![Un grafico a dispersione e un grafico a bolle che mostrano i dati sui profitti e sulle vendite, suddivisi per linee di prodotto e sottoprodotti. Una casella di callout richiama l'attenzione sui dati specifici relativi alle forniture per ufficio.](/tableau/current/it-it/public/desktop/it-it/Img/movemarks_front2.png)