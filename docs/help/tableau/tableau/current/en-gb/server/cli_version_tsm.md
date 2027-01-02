---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d7cbd1fffaadb80ddf3c0cdd4482d4a35e0c19c59e444feb4d5b526e38f15e4
title: tsm version
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server/en-gb/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ed91a9d1790d7ff74778d4e550aad3460b10d9908d4111ec92fe0fbe04f30aa
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Skip to main content](#main-content)

# tsm version

You can use the `tsm version` command to get the versions of TSM and Tableau Server.

### Synopsis

`tsm version [global options]`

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