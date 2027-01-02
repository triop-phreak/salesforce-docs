---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99ea39ae35a176a0cf2431f7f9504b15ddfbdfc08993d935e2fb267072fced22
title: tsm logout
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/cli_logout.md
canonical_url: https://help.tableau.com/current/server/en-gb/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42c39b1f51978cd0962d187be0fde106de1a5bbe2323b9438ce601a64f3f4351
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

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/current/server/en-gb/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.