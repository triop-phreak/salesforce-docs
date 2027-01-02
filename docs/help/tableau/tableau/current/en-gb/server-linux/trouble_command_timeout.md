---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb207f1b930202645c7e9fd9936b2c06891f7fb74fb3df8083d6ff2c4b5d6ac8
title: Tableau Services Manager (TSM) Command Timeout
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2269bf33e2f6a68a78606e1ef03a6851a117d997bb63f5fd9af638183f9e699
description: Understand TSM command timeouts caused by repository failover.
---
[Skip to main content](#main-content)

# Tableau Services Manager (TSM) Command Timeout

When Tableau Server is configured with two instances of the repository and failover to the backup repository occurs, TSM attempts to restart the original repository so that it is available as a backup. If this cannot be done for any reason, subsequent TSM commands can fail due to timeouts while waiting for the original repository to recover.

Commands that can be impacted include:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

If any of these commands is failing, and you have a repository that is not recovering, remove the repository from the server topology, apply pending changes and re-add it.