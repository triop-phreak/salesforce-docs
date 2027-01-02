---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c4be4a2b0118a3abd2a4962d89d3f526a317eddaefee750c3a9e3c3350cedde8
title: CLI for Local Servers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-cli/3.x/servers.md
canonical_url: https://docs.mulesoft.com/anypoint-cli/3.x/servers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9f192dbc95f116cf1a13aa257188c85005b88c80101679922b6946eb823f496
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
---
product: Anypoint CLI
version: 3.x
---

# CLI for Local Servers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><thead><tr><th>Command</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><a href="#runtime-mgr-server-describe">runtime-mgr server describe</a></p></div></div></td><td><div><div><p>Describes server</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-server-modify">runtime-mgr server modify</a></p></div></div></td><td><div><div><p>Modifies server</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-server-token">runtime-mgr server token</a></p></div></div></td><td><div><div><p>Gets server registration token. This token needs to be used to register a new server</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-server-delete">runtime-mgr server delete</a></p></div></div></td><td><div><div><p>Deletes server</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-server-list">runtime-mgr server list</a></p></div></div></td><td><div><div><p>Changes an standalone application artifact</p></div></div></td></tr></tbody></table>

## runtime-mgr server describe

\> runtime-mgr server describe \[options\] <serverId>

This command describes the server passed in `serverId`.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.

## runtime-mgr server modify

\> runtime-mgr server modify \[options\] <serverId>

This command modifies the server passed in `serverId`.

In order to update the id for the cluster, you need to pass the `--name` option.

Besides the `--name` option, this command also takes the default `--help`, `-f`/`--fields` and
`-o`/`--output` options.

## runtime-mgr server token

\> runtime-mgr server token \[options\]

This command gets server registration token. This token needs to be used to register a new server.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.

## runtime-mgr server delete

\> runtime-mgr server delete \[options\] <serverId>

This command deletes the server passed in `serverId`.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.

> [!WARNING] This command does not prompt twice before deleting. If you send a delete instruction,
> it does not ask for confirmation.

## runtime-mgr server list

\> runtime-mgr server list \[options\]

This server lists all servers in your environment.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.
