---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e171830cafba0362998b5c67ac8f57a9ef6b4878cf71d890f0b4aa18e7bb591
title: Installare e configurare Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3e9910e9532a990aea9ba683d891b4bc442427928c19c4f00a7025117ec2eca
description: Install and configure Tableau Server, including the initial node setup.
---
[Passa al contenuto principale](#main-content)

# Installare e configurare Tableau Server

Gli argomenti a cui si fa riferimento nella parte inferiore di questa pagina descrivono i passaggi per installare e configurare Tableau Server. Se installi una distribuzione distribuita (cluster), utilizza i passaggi descritti in questo argomento per installare il nodo iniziale, quindi, per installare nodi aggiuntivi, consulta [Installazioni di Tableau Server distribuite e ad alta disponibilità](https://help.tableau.com/current/server-linux/it-it/distrib_ha.htm).

Dopo aver eseguito l’installazione, prosegui con la configurazione attivando una licenza, registrando Tableau Server e configurando diverse impostazioni tra cui l’autenticazione.

## Altri metodi di installazione

Per installare Tableau Server puoi utilizzare alcuni metodi alternativi.

- Se vuoi eseguire una procedura di avvio veloce per installare Tableau Server in un ambiente non di produzione, consulta [Installazione rapida](https://help.tableau.com/current/server-linux/it-it/jumpstart.htm).
- Per una procedura end-to-end che descriva come distribuire un’architettura di riferimento a quattro nodi in un data center aziendale a più livelli, vedi [Guida alla distribuzione di Tableau Server per le organizzazioni di grandi dimensioni](https://help.tableau.com/current/guides/enterprise-deployment/it-it/edg_intro.htm) .
- Se installi Tableau Server in un ambiente senza connessione a Internet, consulta [Installare Tableau Server in un ambiente disconnesso (air gapped)](https://help.tableau.com/current/server-linux/it-it/install_air_gapped.htm).
- Puoi anche installare Tableau Server su varie piattaforme cloud. Vedi [Self-hosting di Tableau Server in un servizio cloud pubblico](https://help.tableau.com/current/server-linux/it-it/ts_tableau_server_cloud_overview.htm).

## Convalida del piano di distribuzione del server

Prima di iniziare a installare una nuova distribuzione di Tableau Server nella tua organizzazione, assicurati di valutare attentamente le opzioni a tua disposizione. Per la maggior parte delle organizzazioni, Tableau Cloudoffrirà una soluzione analitica più affidabile, funzionale ed economica rispetto a Tableau Server in self-hosting. Per informazioni sulla validità di Tableau Cloud per la tua organizzazione, consulta il post di blog [Should I move my analytics to the cloud?](https://www.tableau.com/it-it/blog/should-i-move-my-analytics-cloud)

Stai già eseguendo Tableau Server e vuoi eseguire la migrazione a Tableau Cloud? Vedi [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm).

## Prima di iniziare

Per installare Tableau Server devi disporre di un computer che soddisfi i requisiti hardware. Riceverai un messaggio informativo se il computer soddisfa i requisiti minimi ma non soddisfa i requisiti minimi consigliati. In questo caso, l’hardware del computer può gestire un’installazione di prova di Tableau ma non è adatto a un ambiente di produzione. Per maggiori informazioni, consulta [Prima dell’installazione...](https://help.tableau.com/current/server-linux/it-it/requ.htm)

## Passaggi di installazione

Nei passaggi seguenti viene descritto come installare Tableau Server in un singolo computer. Utilizza i passaggi per installare Tableau Server in una distribuzione di server singolo. Utilizza i passaggi per installare il nodo iniziale in una distribuzione in più nodi di Tableau Server. Esegui i passaggi in sequenza.

1. [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm)
2. [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm)
3. [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm)
4. [Aggiungere un account Amministratore](https://help.tableau.com/current/server-linux/it-it/startup.htm)
5. [Convalidare l’installazione](https://help.tableau.com/current/server-linux/it-it/validate_install_linux.htm)

## Altri articoli in questa sezione