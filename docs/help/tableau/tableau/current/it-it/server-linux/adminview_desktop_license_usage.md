---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6523fff6819d8d0e672aa7e324fc29f16ef1c95410160fd0bd1b0930b05ff1ca
title: Utilizzo della licenza di Tableau Desktop
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_desktop_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_desktop_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b0188df8454f9b31dc6042b5b44f0364fe7e80d2352b348d7216b8ee7519335
description: Use the Desktop License Usage view to see who used Tableau Desktop licenses and which are idle.
---
[Passa al contenuto principale](#main-content)

# Utilizzo della licenza di Tableau Desktop

**Nota:** questa vista è disponibile solo per gli amministratori del server.Per accedere alle viste del server nelle distribuzioni multi-sito, fai clic sul menu del sito e seleziona **Gestisci tutti i siti**.Per informazioni su come passare alle viste amministrative, consulta [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) .

La vista Utilizzo della licenza di Tableau Desktop consente agli amministratori del server di visualizzare i dati relativi all’utilizzo delle licenze di Tableau Desktop nell’organizzazione.In questo modo puoi gestire le licenze in modo efficiente e determinare il numero necessario di licenze.Questa vista può aiutarti a rispondere alle seguenti domande:

- Chi utilizza una licenza di Tableau Desktop dell’azienda?
- Sono state condivise o trasferite licenze?
- Qualche licenza è in uso su un computer estraneo?
- Un utente specifico utilizza la sua licenza?
- Quali tipi di licenze vengono utilizzate nell’azienda?

**Nota:** per ottenere dati sulle licenze, ogni copia di Tableau Desktop deve essere configurata per l’invio di dati a Tableau Server.Questa configurazione può essere eseguita al momento dell’installazione, utilizzando script o software di terze parti per installare e configurare Tableau, oppure dopo l’installazione, modificando il registro o il file dell’elenco delle proprietà.Per maggiori informazioni, consulta [Gestire l’utilizzo delle licenze di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_reporting_admin.htm).  
  
Per visualizzare i dati sulle licenze, è necessario che la funzionalità di reporting per le licenze di Tableau Desktop sia abilitata su Tableau Server.Consulta [Attivare e configurare il reporting per le licenze di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_reporting_admin.htm#enable).

Filtri

- **Codici prodotto**.Digita una stringa per filtrare la dashboard e visualizzare solo le licenze che contengono la stringa nel codice prodotto.Ad esempio, per visualizzare solo le licenze che iniziano con TDTD, digita TDTD e premi Invio per filtrare la vista.Fai clic sulla X dopo la stringa per reimpostare il filtro.
- **Azione**.Utilizza questo filtro per controllare il contenuto visualizzato dalla dashboard in base all’azione intrapresa.Le azioni sono **Attiva**, Utilizzoe Invio (disattiva).Se l’azione Utilizzo non è selezionata, non verrà visualizzato nulla nel grafico a barre in alto.
- **Dipartimento**.Utilizza questo filtro per controllare i dipartimenti per i quali vengono visualizzate le licenze dalla dashboard.Il filtro viene riempito in base ai valori del Dipartimento specificati quando Tableau Desktop è registrato.
- **Seleziona la durata temporale in giorni**.Utilizza questo cursore per specificare la lunghezza temporale in giorni per i quali vengono visualizzate le informazioni dalla dashboard.Il valore predefinito è 183 giorni.

Quando passi il puntatore sulla scheda del filtro nei primi tre filtri, appare un’icona a discesa.Fai clic sull’icona per specificare se la vista deve includere dati corrispondenti al filtro (impostazione predefinita) o escludere i dati corrispondenti al filtro:

![Menu a discesa con due opzioni: Includi valori ed Escludi valori.](/tableau/current/it-it/server-linux/it-it/Img/filter_include_exclude.png)

## **Chi ha utilizzato Tableau negli ultimi <nn> giorni?**

Quest’area della dashboard mostra un grafico a barre dei tipi di licenze di Tableau Desktop (perpetua e in abbonamento) e il numero di utenti che hanno utilizzato ogni tipo di licenza durante il periodo di tempo specificato.Passa il puntatore su un segmento del tipo di licenza per visualizzare la spiegazione del tipo di licenza.Fai clic su un segmento per filtrare il resto della dashboard solo per quel tipo di licenza.Questa azione filtra entrambe le tabelle che mostrano le licenze utilizzate e non utilizzate.Ad esempio, per visualizzare un elenco delle licenze a termine utilizzate durante un periodo di tempo, fai clic sulla barra A termine.Gli elenchi “utilizzate” e “non utilizzate” sono filtrati in modo da visualizzare solo le licenze a termine.

Una tabella di informazioni dettagliate viene mostrata sotto il grafico a barre.Per ogni riga della tabella, le icone d’azione vengono visualizzate sulla destra, sopra una linea temporale che mostra quando è stata eseguita l’ultima azione.

Per visualizzare un elenco dei dati sottostanti in un formato che consente di selezionare e copiare i valori come l’e-mail o il codice prodotto, fai clic su una riga nell’elenco delle licenze, quindi fai clic sull’icona Visualizza dati:

![Icona Visualizza dati.](/tableau/current/it-it/server-linux/it-it/Img/view_data.png)

I dati vengono visualizzati in forma sintetica.Fai clic su Dati completi per visualizzare tutti i dati.Da questa vista puoi selezionare e copiare singoli valori oppure scaricare i dati come file di testo.

## **Quali licenze non sono state utilizzate negli ultimi <nn> giorni**

Quest’area della dashboard visualizza un elenco di licenze non utilizzate durante il periodo di tempo specificato.Una linea temporale mostra la data dell’ultimo utilizzo.Passando il puntatore sopra l’ultimo indicatore utilizzato, vengono fornite informazioni che comprendono l’utente registrato della copia di Tableau.