---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28bf58ba7cb3e44e40180409961ca890055bfd8c780cdd3912c82e0016934387
title: Dimensioni di utilità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a172b5e16722d80b27bfbcedec44dabd9fbec12ecc23ff1ad399099a54e017fa
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Dimensioni di utilità

**Nota:** le seguenti informazioni si applicano solo a determinate origini dati multidimensionali.

I database Oracle Essbase hanno a volte dimensioni speciali utilizzate per modellare valori comparativi, quali i valori attuali vs. i valori preventivati oppure anno corrente vs. anno precedente. Queste dimensioni sono le dimensioni di utilità e vengono spesso configurate come scenari o anni. Per esempio, i membri di una dimensione dello scenario sono riportati di seguito.

![Grafico a barre orizzontali che illustra le vendite dello scenario Gen2 per valori effettivi, budget, varianza e percentuale di varianza.](/tableau/current/it-it/pro/desktop/it-it/Img/utility_dimension1.png)

Nella vista sopra, puoi visualizzare le vendite effettive, le vendite preventivate e così via. Tuttavia, cosa succede se desiderassi confrontare le vendite effettive alle vendite preventivate in un grafico bullet? In tal caso,dovrai impostare la dimensione dello scenario da utilizzare come dimensione di utilità. Quando imposti una dimensione come dimensione di utilità, è possibile specificare quale membro della dimensione di utilità utilizzare per ogni misurazione della vista. Ad esempio, di seguito è riportato un grafico bullet che mostra le vendite effettive rispetto alle vendite preventivate per regione.

![Grafico a barre orizzontali che confronta le vendite per regione.](/tableau/current/it-it/pro/desktop/it-it/Img/utility_dimension2.png)

Puoi osservare che la misurazione di vendita è utilizzata due volte nella vista: una per mostrare il valore effettivo e una volta per visualizzare il valore preventivato.

**Per utilizzare una dimensione come dimensione di utilità:**

1. Fai clic con il pulsante destro del mouse sulla dimensione nel riquadro Dati e seleziona **Imposta come dimensione di utilità**.
    
    ![Menu a discesa con l’opzione “Imposta come dimensione di utilità” selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/utility_dimension3.png)
    
    La dimensione nel riquadro Dati (in questo esempio, scenario) non può più essere utilizzata come campo dimensione nella vista. L’area Misurazioni del riquadro Dati indica che è presente una dimensione di utilità (in questo esempio, in base allo scenario, indica la dimensione di utilità).
    
    ![Riquadro Dati con una tabella dello scenario e misure per scenario.](/tableau/current/it-it/pro/desktop/it-it/Img/utility_dimension4.png)
2. Trascina una misurazione nella vista.
3. Apri il menu campo per la misurazione nella vista e seleziona il membro della dimensione di utilità a cui desideri ancorare la misurazione.
    
    ![Menu di opzioni per il campo “Vendite”, con il cursore che passa sopra l’opzione “Budget”.](/tableau/current/it-it/pro/desktop/it-it/Img/utility_dimension5.png)

**Per rimuovere una dimensione di utilità:**

Apri il menu a discesa nella parte superiore del riquadro Dati e seleziona **Cancella dimensione di utilità**.

![Menu contestuale delle dimensioni con l’opzione per cancellare la dimensione di utilità (scenario).](/tableau/current/it-it/pro/desktop/it-it/Img/utility_dimension6.png)

Quando rimuovi la dimensione di utilità, le misurazioni che fanno riferimento alla stessa nella vista non sono più valide.