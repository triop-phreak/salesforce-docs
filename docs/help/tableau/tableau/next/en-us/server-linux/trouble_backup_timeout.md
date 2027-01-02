---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b9216bcd9e7670b0baa7d8d4d4e46417e403e2fc49bbc2fe1b04ab68ba869ed
title: Troubleshooting Tableau Services Manager (TSM) Backup
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1af663a24debdb889011efa6ae4c5bc552d52bf47f406cb2e3396fdd4f67fb58
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Skip to main content](#main-content)

# Troubleshooting Tableau Services Manager (TSM) Backup

## Backup fails to start because services do not start

When you back up Tableau Server, one of the first steps taken is to confirm that key services are running, and, if they are not, to start them. If these services cannot be started:

- Active Repository
- File Store
- Cluster Controller

any attempt to back up Tableau Server will fail with one of the following errors:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

To successfully back Tableau Server up, make sure these processes can start.