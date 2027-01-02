---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a40912a4e10add05a5ba0c83be9eafe44eaece9cc2cbe364d8dcff7c94c7752b
title: tsm logout
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc9c94330303914582dcc3c31490aa346682d1e132bcd7026b2c8b69b2611bc1
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Skip to main content](#main-content)

# tsm logout

You can use the `tsm logout` command to log out of Tableau Services Manager (TSM).

### Synopsis

`tsm logout [global options]`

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

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/v0.0/server/en-gb/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.