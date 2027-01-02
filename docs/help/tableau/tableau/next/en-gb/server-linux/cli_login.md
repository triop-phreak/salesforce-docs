---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1766a2ba4afbf448c310119c2f17f55ee330b765a2fb4ba1edf061f67ebf78a
title: tsm login
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9783781a521d40521ff751b9f22efccbdee26c430b43e936ac27d6695b203b04
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Skip to main content](#main-content)

# tsm login

Use the `tsm login` command to log in to Tableau Services Manager from a remote node.

If the account you are logged in as is a member of the TSM-authorised group, you do not need to provide credentials to run commands when running tsm CLI locally. For more information, see [Authenticating with tsm CLI](https://help.tableau.com/v0.0/server-linux/en-gb/tsm.htm#Authenti).

### Synopsis

`tsm login [global options]`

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

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/v0.0/server-linux/en-gb/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.