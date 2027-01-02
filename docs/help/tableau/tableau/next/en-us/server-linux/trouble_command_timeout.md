---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7668ce3785757f4fa578f80c2d6dfd006735c23d60c58aace4c33835b650fae
title: Tableau Services Manager (TSM) Command Timeout
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/trouble_command_timeout.htm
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