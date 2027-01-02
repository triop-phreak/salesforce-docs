---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14296e0331c6868cb037c001dc13af3484f0b469fc7a2ac9675f7575615e96c7
title: Opzioni dello script di inizializzazione dell’agente RMT
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 361845c80693100f1b4c7f17f661214522f6878178c2b529185910656c1961c5
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Opzioni dello script di inizializzazione dell’agente RMT

Dopo aver installato l’agente RMT, devi inizializzarlo. Per impostazione predefinita, l’unico flag richiesto da includere durante l’esecuzione dello script di inizializzazione è `--accepteula`. Altre opzioni ti permettono di personalizzare l’installazione in base al tuo ambiente e ai requisiti di sicurezza della tua azienda.

## Opzioni di inizializzazione dell’agente RMT

\--accepteula

Obbligatorio.

Indica che hai letto e accettato i termini del Contratto di licenza con l’utente finale (EULA).

\-a <username>

Facoltativo.

Aggiunge il nome utente specificato ai gruppi appropriati, invece dell’utente che esegue lo script di inizializzazione. In questo modo l’utente può accedere alle risorse di proprietà dei gruppi. Questo account non corrisponde all’account utente Esegui come.

Impostazione predefinita: l’utente che esegue lo script di inizializzazione

\-f

Facoltativo.

Ignora i messaggi di avviso o il controllo della versione della distribuzione.

\-h | -?

Facoltativo.

Visualizza il testo della guida dello script.

\-q

Facoltativo.

Abbreviazione di quiet. Disattiva l’output ad eccezione di errori e avvisi.

\--debug

Facoltativo.

Stampa ogni comando mentre viene eseguito a scopo di debug. Produce un output esteso.

\--default-group=<value>

**Versione:** aggiunto nella versione 2023.1.0.

Facoltativo.

Nome del gruppo che consente l’autorizzazione ad accedere all’agente RMT di Tableau. Se viene specificato, è necessario specificare anche `--unprivileged-user`.

\---disable-account-creation

**Versione:** aggiunto nella versione 2023.1.0.

Facoltativo.

Gli account o i gruppi che non esistono non verranno creati. Se viene specificato, è necessario specificare anche il parametro `--unprivileged-user` e una combinazione di `--default-group` e/o altri parametri `--rmt-<...>-group`. L’ID utente e i gruppi a cui fanno riferimento tali parametri devono essere già esistenti.

\--rmt-authorized-group=<value>

**Versione:** aggiunto nella versione 2023.1.0.

Facoltativo.

Nome del gruppo che è proprietario della directory di installazione di base dell’installazione e della cartella `install_dir/prerequisites`. Se viene specificato, è necessario specificare anche `--unprivileged-user`.

Impostazione predefinita: "`rmtagentapp`" o valore `--default-group`

\--rmt-config-group=<value>

**Versione:** aggiunto nella versione 2023.1.0.

Facoltativo.

Nome del gruppo che è proprietario della directory `install_dir/agent/config`. Se viene specificato, è necessario specificare anche `--unprivileged-user`.

Impostazione predefinita: "`rmtagentconfig`" o valore `--default-group`

\--rmt-logs-group=<value>

**Versione:** aggiunto nella versione 2023.1.0.

Facoltativo.

Nome del gruppo che è proprietario della directory `install_dir/agent/logs`. Se viene specificato, è necessario specificare anche `--unprivileged-user`.

Impostazione predefinita: "`rmtagentlogs`" o valore `--default-group`

\--unprivileged-user=<value>

**Versione:** aggiunto nella versione 2023.1.0.

Facoltativo.

Nome dell’account utente senza privilegi utilizzato per eseguire l’agente RMT di Tableau. Non puoi modificare l’account dopo l’inizializzazione di RMT.

Impostazione predefinita: `tabrmt-agent`.