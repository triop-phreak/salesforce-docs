---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19d07ce345f1f7c06ab12e49701894352839ae11c279948014b3c63d90e4c215
title: Aggiungere una storia basata sui dati a una dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbc3e8474dabd9c2e44e0bca1c1b12f1dbb0247f736d08fb846d73f491e2cb8e
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Aggiungere una storia basata sui dati a una dashboard

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Dopo aver [creato una dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboards_create.htm), puoi aggiungere l’oggetto Storia basata sui dati alla dashboard per visualizzare informazioni dettagliate sulla visualizzazione scritte in linguaggio naturale. Attualmente, le storie basate sui dati di Tableau sono scritte solo in inglese e sono disponibili in Tableau Cloud, Tableau Server (versione 2023.1 e successive) e Tableau Desktop. Non c’è limite alla dimensione dei dati nella creazione di storie basate sui dati. Tuttavia, la generazione della storia scade dopo 45 secondi se sta tentando di analizzare molti dati. È consigliabile utilizzare le storie basate sui dati con visualizzazioni che hanno un massimo di 1.000 punti dati.

**Nota:** Storie basate sui dati di Tableau si apre in una finestra a comparsa, quindi assicurati di consentire tali finestre. Se stai utilizzando la modalità a schermo intero, Storie basate sui dati può aprirsi in una nuova scheda.

1. Trascina l’oggetto Storia basata sui dati nella dashboard di Tableau. Se non l’hai già fatto, aggiungi un foglio alla dashboard per utilizzare Storie basate sui dati di Tableau.  
    ![Oggetto Storia basata sui dati con l’icona del libro aperto che si trova nel riquadro di modifica della dashboard](/tableau/current/it-it/public/desktop/it-it/Img/data_story_object.png)
2. Nella finestra di dialogo Storia basata sui dati, configura la tua storia scegliendo prima il foglio di lavoro di cui scrivere. Quando fai clic su **Avanti**, Tableau invia tutti i dati della cartella di lavoro associata all’istanza di Tableau Cloud o Tableau Server a cui hai effettuato l’accesso.  
    ![Configura il riquadro con le opzioni per scegliere di quale foglio vuoi scrivere](/tableau/current/it-it/public/desktop/it-it/Img/data_story_configure_view.png)
3. Scegli le dimensioni e le misure da includere nella tua storia.  
    ![Riquadro Configura con l’opzione per trascinare e rilasciare le dimensioni e le misure che desideri includere nella tua storia](/tableau/current/it-it/public/desktop/it-it/Img/data_story_configure_field.png)
4. Scegli il tipo di storia che meglio descrive i tuoi dati:  
    ![Riquadro Configura con le opzioni per scegliere il tipo di storia che meglio si adatta ai tuoi dati: Distinto, Continuo, Percentuale dell’intero o Grafico a dispersione](/tableau/current/it-it/public/desktop/it-it/Img/data_story_configure_story.png)  
    Distinto è l’ideale per valori qualitativi come nomi o date, ad esempio nei grafici a barre o a colonne.  
    Continuo è l’ideale per valori quantitativi nel tempo, ad esempio tracciati in un grafico a linee.  
    Percentuale dell’intero è l’ideale per le proporzioni di un intero, come un grafico a torta.  
    Grafico a dispersione è l’ideale per le relazioni tra valori numerici, ad esempio un grafico a dispersione.
5. Fai clic su Fine.

Per filtrare la tua storia basata sui dati facendo clic su diverse sezioni della visualizzazione, apri il menu sulla visualizzazione e fai clic su Usa come filtro .

Dopo la generazione della tua storia, fai clic su Impostazioni nella parte superiore del tuo oggetto Storia basata sui dati per un’esperienza guidata che ti aiuta a personalizzare e contestualizzare la tua storia. Per maggiori informazioni, consulta [Configurare le impostazioni per una Storia basata sui dati di Tableau](https://help.tableau.com/current/public/desktop/it-it/data_stories_configure_edit.htm).  

**Nota:** se riscontri una discrepanza nella tua Storia basata sui dati di Tableau (ad esempio, se i numeri nella tua storia sono diversi da quelli nella tua visualizzazione), potrebbe essere causata dal modo in cui è impostata la tua visualizzazione. Prova a creare una nuova visualizzazione su un foglio diverso, quindi aggiungi una nuova storia basata sui dati con la tecnica [Utilizzare un foglio nascosto](https://help.tableau.com/current/public/desktop/it-it/data_stories_more_data.htm#Use) per scoprire il problema sottostante.