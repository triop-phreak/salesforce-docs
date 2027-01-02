---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4029f38cf46d4afc4784c728978ccc75654a61b5d632855fae7a1638709fe2dd
title: Tableau Services Manager (TSM) Command Timeout
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69891cf409185e5a33d35c929cc31345ba1e2b4cde5211d6d31ee9d79959fb92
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

If any of these commands is failing, and you have a repository that is not recovering, remove the repository from the server topology, apply pending changes, and re-add it.