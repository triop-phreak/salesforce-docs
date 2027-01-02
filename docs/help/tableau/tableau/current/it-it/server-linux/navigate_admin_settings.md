---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 051a2c5d92eb669302304b121abfef7d1fb3313178c26312706e4faaa3f90144
title: Navigare nelle aree amministrative dell’ambiente Web di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31df2d788c1859ebe59ee107082be0f28033c656970c157fc90b9abe18b0f3b9
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Passa al contenuto principale](#main-content)

# Navigare nelle aree amministrative dell’ambiente Web di Tableau

In qualità di amministratore di Tableau Server o Tableau Cloud, puoi accedere alle impostazioni di amministrazione che non sono disponibili per gli altri utenti per configurare siti, utenti, progetti e per eseguire altre attività correlate ai contenuti.

Le impostazioni contenute in questo articolo fanno riferimento all’ambiente Web di Tableau. Gli amministratori di Tableau Server con credenziali appropriate possono inoltre modificare le impostazioni del server, quali il processore, la memorizzazione nella cache, l’autenticazione, la distribuzione distribuita e le configurazioni correlate utilizzando l’ambiente Web TSM. Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).

Se stai cercando le impostazioni per la gestione del contenuto pubblicato, consulta [Usare Tableau sul Web](https://help.tableau.com/current/pro/desktop/it-it/navigating.htm) e [Gestire i contenuti Web](https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm) nella Guida dell’utente Tableau.

## Accesso in base al ruolo del sito e al numero di siti

I menu visualizzati quando si accede a Tableau Server o Tableau Cloud dipendono dalle seguenti condizioni:

- Dalla condizione di amministratore del sito o del server.
    
    L’accesso dell’amministratore del sito è disponibile su Tableau Cloud e Tableau Server. L’accesso dell’amministratore del server è solo in Tableau Server.
- Se si dispone di accesso a un solo sito o a più siti.

### Amministratore del server

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>In un server con <strong>sito singolo</strong>, il selettore dei siti non viene visualizzato e tutti gli altri menu sono uguali.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/it-it/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>In un ambiente <strong>multisito</strong>, i menu a sinistra consentono di modificare un sito specifico o tutti i siti, nonché di configurare utenti, gruppi, pianificazioni, attività e impostazioni del server.</p><p>Per accedere alle impostazioni dell’amministratore del server che interessano tutti i siti, apri il menu del sito facendo clic sulla freccia accanto al nome del sito corrente, quindi seleziona <span class="uicontrol">Gestisci tutti i siti</span>.</p><p>Le schede <span class="uicontrol">Contenuto</span> e <span class="uicontrol">Gruppo</span> scompaiono e il testo del menu del sito cambia in <span class="uicontrol">Tutti i siti</span> per informarti del fatto che stai gestendo le impostazioni a livello di server. Inoltre, opzioni come <span class="uicontrol">Stato del server</span> riflettono la vista a livello di server.</p><p>Per tornare ai menu di amministrazione del sito, seleziona <span class="uicontrol">Tutti i siti</span> e quindi seleziona il sito che desideri gestire.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/it-it/Img/gs_ms_serveradmin_site.png" alt="Menu del server con sito singolo senza selettore del sito."> <img src="https://help.tableau.com/current/server-linux/it-it/Img/gs_ms_srvadmin_manage.png" alt="Menu del sito che mostra l’opzione selezionata per Gestisci tutti i siti."> <img alt="" src="https://help.tableau.com/current/server-linux/it-it/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Amministratore del sito

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Se sei un amministratore del sito per Tableau Cloud o Tableau Server e hai accesso a più siti, visualizzerai menu per selezionare quale sito gestire e per gestire il contenuto, gli utenti, i gruppi, le pianificazioni e le attività di quel sito e per monitorare il suo stato.</p><p>Il selettore del sito mostra il nome del sito corrente. Per accedere a un altro sito, seleziona il menu del sito, quindi seleziona il nome del sito.</p><p>Se hai accesso a un solo sito, il selettore del sito non compare, ma tutti gli altri menu sono uguali.</p></td><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/gs_ms_siteadmin_contentpage.png" alt="Menu per più siti con selettore del sito per i siti accessibili."></td></tr></tbody></table>

## Attività dell’amministratore del server

Gli amministratori del server (disponibile solo su Tableau Server Enterprise) possono eseguire queste operazioni:

- Monitorare lo stato e l’attività del server.
- Generare file di log.
- Aggiungere siti e modificare le impostazioni dei siti. Solo gli amministratori del server possono aggiungere siti al server.
- Aggiungere utenti al server e assegnare gli utenti ai siti.
- Aggiungere e gestire gruppi di siti.
- Aggiungere o rimuovere utenti da [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm).

Per gestire le impostazioni solo per un sito specifico, devi innanzitutto accedere al sito. All’interno di ogni sito, puoi eseguire queste operazioni:

- Amministrare il contenuto: crea progetti, sposta il contenuto da un progetto all’altro, assegna autorizzazioni, cambia la proprietà di una risorsa di contenuto e così via.
- Gestire le pianificazioni per gli aggiornamenti delle estrazioni e le sottoscrizioni.
- Monitorare le attività del sito e registrare le metriche delle prestazioni delle cartelle di lavoro.
- Gestire i limiti dello spazio di archiviazione per il contenuto pubblicato dagli utenti.
- Consentire il Web authoring.
- Attivare la cronologia delle revisioni.
- Consentire agli amministratori del sito di aggiungere e rimuovere utenti.
- Imposta il numero massimo di licenze che il sito può utilizzare per ogni tipo di licenza (Creator, Explorer, Viewer).
- Permettere agli utenti di sottoscrivere cartelle di lavoro e viste e consentire ai proprietari del contenuto di sottoscrivere altre cartelle di lavoro e viste.
- Abilitare gli snapshot offline per i preferiti (solo iOS).

## Attività dell’amministratore del sito

L’amministratore del sito in Tableau Cloud o Tableau Server può eseguire queste attività:

- Amministrare il contenuto: crea progetti, sposta il contenuto da un progetto all’altro, assegna autorizzazioni, cambia la proprietà di una risorsa di contenuto e così via.
- Visualizzare, gestire ed eseguire manualmente le pianificazioni per gli aggiornamenti delle estrazioni e le sottoscrizioni.
- Aggiungere e gestire gli utenti del sito (se consentito dall’amministratore del server; consulta [Informazioni di riferimento su Impostazioni del sito](https://help.tableau.com/current/server-linux/it-it/sites_add.htm)).
- Aggiungere e gestire gruppi di siti.
- Monitorare l’attività del sito.