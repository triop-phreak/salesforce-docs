---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3760c19169319fd4b95515cbc008e7700ce8b739ccc91f3ef8f1dad0723ca245
title: tsm logout
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea3efd96ce77c13439019a1e1d52101b28952d7bd5947d32a9a493ae3b0cc7e4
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