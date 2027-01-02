---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc7f64a996413ff44e71aa83b8ca911dd24e97af7359b5252de41ec62ceb99e8
title: tsm start
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/cli_start_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7ab9841ef1b8984794b626bb6ac6f46f1b5a52aa23e9e008dda5c043f1a851f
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

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/v0.0/server-linux/en-us/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.