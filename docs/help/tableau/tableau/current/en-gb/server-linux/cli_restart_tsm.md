---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 751f43776f8869c4578a83049c37dcc34d5181a2e60bb96fa42f9b352615ba4a
title: tsm restart
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 353a66ab618f43f8c9a86169d059a320f29c3b5f5c4a47755a59b80f00f819b0
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Skip to main content](#main-content)

# tsm restart

You can use the `tsm restart` command to restart Tableau Server. The command stops the server if necessary, and then starts it.

### Synopsis

`tsm restart [global options]`

### Option

\--request-timeout <timeout in seconds>

Optional.

Wait the specified amount of time for the command to finish. Default value is 1800 (30 minutes).

## Global options

\-h, --help

Optional.

Show the command help.

\-p, --password <password>

Required, along with `-u` or `--username` if no session is active.

Specify the password for the user specified in `-u` or `--username`.

If the password includes spaces or special characters, enclose it in quotes:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optional.

Use the specified address for Tableau Services Manager. The URL must start with `https`, include port 8850, and use the server name not the IP address. For example `https://<tsm_hostname>:8850`. If no server is specified, `https://<localhost | dnsname>:8850` is assumed.

\--trust-admin-controller-cert

Optional.

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/current/server-linux/en-gb/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.