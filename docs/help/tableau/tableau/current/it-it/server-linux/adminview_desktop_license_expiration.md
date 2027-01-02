---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea0f78276791ee5173e87ccca3299f9543e50ddd9a22761d9312b85701c86ba7
title: Scadenza della licenza di Tableau Desktop
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d41641f4489fb76e709b69351a359f6db80445ad3375233729e0f8b883839a9e
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Passa al contenuto principale](#main-content)

# Scadenza della licenza di Tableau Desktop

**Nota:** questa vista è disponibile solo per gli amministratori del server.Per accedere alle viste del server nelle distribuzioni multi-sito, fai clic sul menu del sito e seleziona **Gestisci tutti i siti**.Per informazioni su come passare alle viste amministrative, consulta [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) .

La vista Scadenza della licenza diTableau Desktop fornisce agli amministratori dei server informazioni su quali licenze di Tableau Desktop della propria organizzazione sono scadute o necessitano di rinnovo di manutenzione.Ciò consente di gestire le licenze in modo efficiente.Questa vista può aiutarti a rispondere alle seguenti domande:

- Quali licenze in abbonamento sono scadute?
- Per quali licenze perpetue è scaduta la manutenzione?
- Quali licenze perpetue sono dotate di rinnovi di manutenzione?

Per rinnovare una licenza o ricevere ulteriori informazioni sul rinnovo, consulta [Come rinnovare le licenze di Tableau](https://www.tableau.com/it-it/support/renew).

**Nota:** per ottenere dati sulle licenze, ogni copia di Tableau Desktop deve essere configurata per l’invio di dati a Tableau Server.Puoi eseguire questa configurazione al momento dell’installazione, utilizzando script o software di terze parti per installare e configurare Tableau.Per maggiori informazioni, consulta [Gestire l’utilizzo delle licenze di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_reporting_admin.htm).  
  
Per visualizzare i dati sulle licenze, è necessario che la funzionalità di reporting per le licenze di Tableau Desktop sia abilitata su Tableau Server.Consulta [Attivare e configurare il reporting per le licenze di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_reporting_admin.htm#enable).

Filtri:

- **Codici del prodotto**: digita una stringa per filtrare la dashboard solo per quelle licenze che includono la stringa.Ad esempio, per visualizzare le licenze che iniziano con TDTD, digita TDTD e premi ritorna per filtrare la vista.Fai clic su "x" dopo la stringa per reimpostare il filtro.
- **Dipartimento**: utilizza questo filtro per controllare per quali reparti della dashboard vengono visualizzate le licenze.Il filtro viene compilato in base ai valori di reparto utilizzati per la registrazione delle copie di Tableau Desktop.
- **Periodo di tempo**: usa questo filtro per controllare il periodo di tempo per il quale la dashboard visualizza le informazioni.

La vista include le tabelle seguenti, interessate dai filtri impostati nella parte superiore della vista:

- Per quali codici è scaduta la manutenzione. Questa tabella mostra i codici prodotto per i quali la manutenzione è scaduta, con una linea verticale che indica il punto in cui si chiude la finestra di sei mesi per il rinnovo della manutenzione.Se la manutenzione di un codice è scaduta per più di sei mesi, devi acquistare un nuovo codice per qualificarti per l’assistenza o gli aggiornamenti.
- **Quali licenze in abbonamento sono scadute**: visualizza i codici di prodotti in abbonamento scaduti.
- Qual è il programma di manutenzione dei miei codici: mostra i codici e il loro stato di manutenzione.