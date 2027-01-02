---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9587cd1880a5a5d442873208819cd414ca6fdc98d2e8b86e82cd84c743085d4c
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbb03694749ac28197edc2bc1cf5d12a8271899745893692299c4e2fa2a5be38
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Passa al contenuto principale](#main-content)

# SSL (Secure Sockets Layer)

In queste pagine utilizziamo il termine “SSL” per fare riferimento in senso ampio alla tecnologia di sicurezza che stabilisce un collegamento crittografato tra server e client Web.Il termine include TLS (Transport Layer Security), il successore di SSL e la tecnologia utilizzata da Tableau Server.Per utilizzare la tecnologia SSL, devi installare un certificato SSL in Tableau Server.

**Importante:** a partire dalla versione 2025.2 (Tableau Desktop), dalla versione 2025.3 (Tableau Server) e da giugno 2025 (Tableau Cloud), Tableau utilizza OpenSSL 3.4.x e la sicurezza di livello 2.La sicurezza di livello 2 richiede chiavi di 2048 bit o più.Tutte le chiavi di sicurezza di livello 1 esistenti non funzioneranno più e dovrai generare e distribuire una nuova coppia di chiavi.Se hai generato chiavi con lunghezza di almeno 2048 bit come consigliato, non è necessaria alcuna azione.Per maggiori informazioni, consulta [Generare un file chiave](https://help.tableau.com/current/server-linux/it-it/ssl_cert_create.htm#generate-key).

Puoi configurare Tableau Server per i seguenti tipi di utilizzo di SSL:

- Per il traffico HTTP esterno dai client (Tableau Desktop, browser Web, API e tabcmd.exe) a Tableau Server.
- Per l’autenticazione SSL reciproca (bidirezionale) tra client (Tableau Desktop, browser Web, API e tabcmd.exe) e Tableau Server.Se utilizzi l’autenticazione SSL reciproca, ogni client necessita anch’esso di un certificato.
- Per il traffico HTTP tra i componenti interni del server e il repository.SSL può essere configurato come obbligatorio per tutte le connessioni, facoltativo per le connessioni utente o disattivato per tutte le connessioni (non consigliato).
- Per la comunicazione tra i componenti interni del server e i servizi.Questa funzionalità è stata aggiunta nella versione 2026.3.0.

**Nota:** Tableau Server usa SSL per l’autenticazione utente.La tecnologia SSL non viene utilizzata per gestire le autorizzazioni per i contenuti (origini dati e cartelle di lavoro) ospitati in Tableau Server.

## Altri articoli in questa sezione