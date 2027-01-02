---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1f2adfaad2731fe4798a466a4dede3018a7c7e715f79a5a1d474ea6deabf722
title: Creare un menu di selezione del foglio per una dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a317908c710bf90aeadce73ee2dcdec49ac1fcc49dc47eaf90c825b82ae170c
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un menu di selezione del foglio per una dashboard

Utilizzando una combinazione di un parametro e un campo calcolato, puoi creare un menu a discesa che consente agli utenti di selezionare una singola vista che si espande automaticamente per riempire una dashboard.

**Suggerimento:** per mostrare i fogli utilizzando pulsanti separati anziché un singolo menu, utilizza invece i [pulsanti Mostra/Nascondi](https://help.tableau.com/current/public/desktop/it-it/dashboards_create.htm#Show). Si tratta di un approccio molto più semplice, anche se ogni pulsante rivelerà un oggetto distinto. Per uscire da una dashboard e aprire un foglio completamente diverso, utilizza gli [oggetti Navigazione](https://help.tableau.com/current/public/desktop/it-it/dashboards_create.htm#Add).

![Menu a discesa Seleziona una vista che mostra le opzioni per Tutto, Mappa, Grafico a barre e Grafico a linee.](/tableau/current/it-it/public/desktop/it-it/Img/CreatingSheetSelector_Main.png)

1. In un singolo foglio di lavoro, fai clic con il pulsante destro del mouse su un’area vuota del riquadro Dati a sinistra e seleziona **Crea parametro**.
    
    ![Crea un parametro in un foglio di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/sheet_selector_parameter.png)
2. Nella finestra di dialogo Crea parametro, procedi come segue:
    
    - Immetti un nome che apparirà sopra il menu, come **Seleziona una vista**.
    - Per Tipo di dati, seleziona **Stringa**.
    - Per Valori consentiti, seleziona Elenco.
    - In Elenco valori, digita **Tutti** per il primo valore e quindi aggiungi valori con il nome di ogni vista nella dashboard.
        
        ![Finestra di dialogo Modifica parametro che visualizza il campo Nome.](/tableau/current/it-it/public/desktop/it-it/Img/CreatingSheetSelector_Parameter.png)
3. Fai clic su **OK**.
4. In qualsiasi foglio, fai clic con il pulsante destro del mouse su un’area vuota del riquadro Dati a sinistra e seleziona **Crea campo calcolato**.
5. Assegna al calcolo un nome descrittivo come Visualizza foglio. Nella casella di testo della formula immetti il nome del parametro creato in precedenza. Quindi fai clic su OK.
    
    ![Finestra di dialogo per confermare la validità di un calcolo.](/tableau/current/it-it/public/desktop/it-it/Img/CreatingSheetSelector_CalcParameter.png)
6. Apri un foglio che prevedi di aggiungere alla dashboard e trascina il nuovo calcolo nello spazio Filtri. Nella finestra di dialogo Filtro procedi come segue:
    
    - Seleziona **Elenco valori personalizzati**.
    - Digita **Tutti** nella casella di testo e fai clic sul pulsante **Aggiungi elemento**.
    - Digita il nome della vista corrente (come “Mappa”) nella casella di testo e fai clic sul pulsante **Aggiungi elemento**.
    
    Al termine, fai clic su OK.
    
    ![Finestra di dialogo Filtro che visualizza l'icona Aggiungi elemento per creare un elenco di valori personalizzati.](/tableau/current/it-it/public/desktop/it-it/Img/CreatingSheetSelector_FilterBarChart.png)
7. Ripeti il passaggio 6 per ogni foglio che intendi aggiungere alla dashboard.
8. Seleziona **Dashboard** > **Nuova dashboard**.
9. Nella sezione Oggetti in basso a sinistra, trascina un contenitore di layout **Verticale** o Orizzontale sulla dashboard.
    
    ![Trascina gli oggetti su una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/sheet_selector_layout_container.png)
10. A questo punto, trascina ogni foglio nel contenitore di layout, identificato dal contorno blu scuro.
    
    ![Trascina un foglio di lavoro nella dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/sheet_selector_layout_container_addto.png)
11. Per visualizzare il selettore del foglio, dal menu a discesa nella parte superiore di una vista, scegli Parametri > \[nome nuovo parametro\].
    
    ![Applica un parametro a una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/sheet_selector_parameter_apply.png)
12. Per assicurarti che le viste selezionate riempiano la dashboard, esegui queste operazioni:
    
    - Dal menu a discesa nella parte superiore di ogni vista verifica che l’opzione Fissa larghezza _non_ sia selezionata.
    - Fai clic con il pulsante destro del mouse sull’area del titolo di ogni vista nella dashboard e scegli Nascondi titolo.

Il selettore del foglio è pronto! Per esempi simili, consulta [Utilizza i parametri per rendere le viste più interattive](https://help.tableau.com/current/public/desktop/it-it/changing-views-using-parameters.htm).