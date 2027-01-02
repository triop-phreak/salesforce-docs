---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e71073042071b4106141a1322ab3eb829e6b9d19ae8f2aa738c3ef4c16d6f612
title: Risolvere i problemi di autenticazione attendibile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9ab1442abf762dd10ebcdcb520d53d6e1c6bed30cc935ea9558177bcce6444c
description: Troubleshoot common trusted authentication issues.
---
[Passa al contenuto principale](#main-content)

# Risolvere i problemi di autenticazione attendibile

In questa sezione sono inclusi alcuni problemi ed errori comuni che possono verificarsi durante la configurazione dell’autenticazione attendibile.

Una fonte comune di errori dell’autenticazione attendibile è l’errata configurazione di un server proxy o un servizio di bilanciamento del carico. Se Tableau Server opera dietro un server proxy inverso o un servizio di bilanciamento del carico, consulta [Configurare Tableau Server per l’utilizzo con un server proxy inverso e/o un servizio di bilanciamento del carico](https://help.tableau.com/current/server-linux/it-it/proxy.htm#Configur) e [Aggiungere un bilanciamento del carico](https://help.tableau.com/current/server-linux/it-it/distrib_lb.htm).

Le informazioni di autenticazione attendibili sono scritte su `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`.

Per aumentare il livello di registrazione da `info` a `debug`, esegui questi comandi:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Per testare la distribuzione dell’autenticazione attendibile, consulta [Testare l’autenticazione attendibile](https://help.tableau.com/current/server-linux/it-it/trusted_auth_testing.htm).

### Vedi anche

Per maggiori informazioni sulla risoluzione dei problemi per errori specifici, consulta i seguenti argomenti accessibili da **Altri articoli in questa sezione** di seguito:

Richiesta di un ticket tramite server Web

- Tableau Server restituisce un valore del ticket pari a -1
- HTTP 401 - Non autorizzato
- HTTP 404 - File non trovato
- Utente non valido (SharePoint o C#)

**Riscatto del ticket da parte dell’utente**

- Tentativo di riscattare il ticket dall’indirizzo IP errato
- Errore di restrizione dei cookie

Navigazione tra diverse viste incorporate

- Si è verificato un errore nella comunicazione con il server (403)

## Altri articoli in questa sezione