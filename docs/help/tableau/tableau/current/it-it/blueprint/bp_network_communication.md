---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1eaa0a11c44e76c77486eaa5b8f04d8c33cb72be1f9e6a3a8e552e156dc1c9d3
title: Comunicazione di rete
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ab8089115e8503c1fa89a42b200bb254cdd1f794dd4a9af4cae44efeb3c3cb6
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[Passa al contenuto principale](#main-content)

# Comunicazione di rete

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

## Tableau Server

In Tableau Server sono disponibili tre interfacce di rete principali:

- Da client a Tableau Server: il client può essere un browser Web, Tableau Mobile, Tableau Desktop, Tableau Prep Builder o le utilità tsm ([Windows](https://help.tableau.com/current/server/it-it/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/tsm.htm)) e tabcmd ([Windows](https://help.tableau.com/current/server/it-it/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/tabcmd.htm)).
- Da Tableau Server ai tuoi database: per aggiornare le estrazioni dati o gestire le connessioni al database live, Tableau Server deve comunicare con i database.
- Comunicazione del componente server: si applica solo alle distribuzioni distribuite.

Dovrai configurare il protocollo SSL per garantire che l’accesso a Tableau Server sia sicuro e che le informazioni riservate trasferite tra il server e i client di Tableau attraverso la rete siano protette. Per ulteriori informazioni, visita Sicurezza di rete ([Windows](https://help.tableau.com/current/server/it-it/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/security_net.htm)) e Porte ([Windows](https://help.tableau.com/current/server/it-it/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/ports.htm)). Per esaminare alcuni esempi di configurazione SSL per l’architettura di riferimento standard di settore, consulta la Parte 6 della Guida alla distribuzione di Tableau Server per le organizzazioni di grandi dimensioni: [Parte 6 - Configurazione post-installazione](https://help.tableau.com/current/guides/enterprise-deployment/it-it/edg_part6.htm).

### Proteggi i server locali

Per impedire agli utenti che hanno solo l’autorizzazione alla pubblicazione/esplorazione di connettersi a risorse di Tableau Server a cui non devono accedere, configura e proteggi i server locali con la seguente procedura.

1. Crea un account utente PostgreSQL.
2. Assegnagli il nome tbladminviews
3. Seleziona i privilegi minimi per le viste amministrazione.
4. Modifica i modelli della cartella di lavoro Viste amministrazione in modo da utilizzare tbladminviews anziché tblwgadmin.
5. Aggiungi i criteri di connessione via IP per escludere gli indirizzi IP privati (non indirizzabili):
    
    1. Modifica la regola predefinita di connessione via IP in Allow
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. Escludi gli indirizzi IP privati (non indirizzabili)
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

Tutte le comunicazioni di Tableau Cloud sono crittografate con protocollo SSL per il trasferimento sicuro dei dati. I client comprendono: un browser Web, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile e l’[utility tabcmd](https://help.tableau.com/current/online/it-it/tabcmd_cmd.htm). Tableau Cloud supporta il protocollo TLS 1.2 e versioni successive. Diverse tecniche di crittografia garantiscono la sicurezza tra browser, server e repository e viceversa. Inoltre, Tableau è dotato di numerosi meccanismi di sicurezza integrati che aiutano a prevenire spoofing, hijacking e attacchi SQL injection, e testa e risponde attivamente a nuove minacce con aggiornamenti mensili.