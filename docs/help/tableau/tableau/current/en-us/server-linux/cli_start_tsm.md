---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58a200ce684c16c0dc5bbb3bd0fb701c2085c8618bb618b302dfd846c8ebaa27
title: tsm start
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9185a2b162741affbfec0dcb4d1f05eac15d553db69124113419987b56a31f42
description: Reference for the tsm start command to start Tableau Server.
---
[Skip to main content](#main-content)

# tsm start

You can use the `tsm start` command to start Tableau Server. If the server is already running this command does nothing.

### Synopsis

`tsm start [option][global options]`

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

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/current/server-linux/en-us/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.