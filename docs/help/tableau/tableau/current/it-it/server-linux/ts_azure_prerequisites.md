---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91aeb521b061681bdf160bb279e093d1a58583eda2959bcf21888f16d5f31856
title: Cosa ti serve per iniziare
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88e69c470744513ae0d8b1aa97e6a334e1784c17c48bbbb84a27c56690588f38
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Cosa ti serve per iniziare

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Prima di distribuire Tableau Server su Microsoft Azure, devi disporre di quanto segue:

- Un abbonamento a Microsoft Azure. Se non disponi già di un abbonamento, puoi iscriverti gratuitamente sul sito Web [Account gratuito di Microsoft Azure](https://azure.microsoft.com/it-it/pricing/free-trial/).
- Una licenza di Tableau Server.
    
    - Per una distribuzione Tableau Server indipendente, è necessario [contattare il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales) per ottenere un codice prodotto.
    - Per una distribuzione basata su cluster, devi disporre di una licenza basata sugli utenti (che copre tutti gli utenti autorizzati di Tableau Server), di una licenza basata su core (con un minimo di 16 core), o di una licenza in abbonamento per Tableau Server. Per ottenere un codice prodotto, contatta [il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales).
    
    Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm).
- Un client Secure Shell (SSH) o Remote Desktop Protocol (RDP) installato nel computer. Se ti colleghi da un computer con Microsoft Windows, devi installare un client SSH come [PuTTY](http://www.putty.org/) o un client Remote Desktop Protocol (RDP) come [xrdp](http://www.xrdp.org/) per collegarti alla tua macchina virtuale Azure con Linux. Per maggiori informazioni, consulta [Installare e configurare Desktop remoto per connettersi a una VM Linux di Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop) sul sito Web di Microsoft Azure.
- Installatore di Tableau Server. Puoi scaricare il programma di installazione dalla pagina di [download della versione di prova di Tableau Server](http://www.tableau.com/it-it/products/server/download).