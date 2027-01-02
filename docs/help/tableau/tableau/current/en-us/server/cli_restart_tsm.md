---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b569a7077ef08c49a3e553d4ea480800b61247f2bb98b9591e238c94fc3783c6
title: tsm restart
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server/en-us/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fe2684406dad74865a707d2966fcec00e3e3b7c017cca2c1c4964deb2b9bbcb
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

`--password "my password"`

\-s, --server https://<hostname>:8850

Optional.

Use the specified address for Tableau Services Manager. The URL must start with `https`, include port 8850, and use the server name not the IP address. For example `https://<tsm_hostname>:8850`. If no server is specified, `https://<localhost | dnsname>:8850` is assumed.

\--trust-admin-controller-cert

Optional.

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/current/server/en-us/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.