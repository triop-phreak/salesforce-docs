---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3d8390079fe6ecbfdaed1483fdeb2c7311f833fcf2883e250a3e3f54e4b5d00
title: Upgrade Tableau Server Overview
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/upgrade.md
canonical_url: https://help.tableau.com/current/server/en-gb/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a65d640a58f25ed6eb8e27a98282c5dc9621d6d54dbd7b7c1014b4c8d83db3b9
description: Overview of upgrading Tableau Server on Windows.
---
[Skip to main content](#main-content)

# Upgrade Tableau Server Overview

The topics in this section help you upgrade an existing installation of Tableau Server on Windows. They describe the recommended steps of planning and testing before actually performing the upgrade. There's information about best practices, and when you're ready to actually perform your upgrade, steps for upgrading a single node server and a multi-node installation. Where possible, we call out possible pitfalls and help you to avoid these.

**Note:** Use [Tableau Release Navigator](https://public.tableau.com/shared/YZ62TW35F?:display_count=n&:origin=viz_share_link) to search for features in Tableau Desktop, Server and Prep, or to see a full list of features when comparing your current version of Tableau to a later one.

Looking for Tableau Server on Linux? See [Upgrade Tableau Server on Linux](https://help.tableau.com/current/server-linux/en-gb/upgrade.htm "Opens topic in a new browser tab").

### Upgrading computer operating systems

**Important:** Any major version operating system or Linux system kernel upgrade (for example: Windows 2019 to Windows 2022) must be done using Blue/Green guidelines. **Do not do a major version upgrade directly on a machine already running Tableau Server.** Even if you follow the steps below, Tableau Server will be in an unstable state if it starts at all.  
  
**Doing a major OS version upgrade directly on a machine that is running Tableau Server will render your Tableau Server installation unsupported.**  
  
For details on Blue/Green upgrades, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server/en-gb/server-upgrade-blue-green.htm).

If you are upgrading the operating system of the Tableau Server computer, or nodes in a cluster, be sure to review and follow the best practices for upgrades. **Major upgrades (for example:** **Windows 2019 to Windows 2022****) must be done using Blue/Green guidelines.** For details, see [Best Practices for Updating Your Tableau Server Computer](https://help.tableau.com/current/server/en-gb/upgrade_best_practices_server.htm) and [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server/en-gb/server-upgrade-blue-green.htm).

**Important:** Beginning with version 2026.3, Tableau Server installs services that require the pgvector extension in the PostgreSQL (repository) database. This is already installed as of Tableau Server version 2026.2, but if you are using an external repository, you may need to install and configure the pgvector extension separately. For details, see [About Tableau Server and the pgvector extension in PostgreSQL](https://help.tableau.com/current/server/en-gb/server_repository_pgvector.htm).

## Choose your upgrade path

### Blue/Green upgrades

Blue/green upgrades are a special type of upgrade approach that provides minimal downtime, but requires a knowledgeable IT team and resources to implement. These are not appropriate for every organisation, but they can be the right upgrade solution for those with the appropriate technical knowledge and staff. For more information, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server/en-gb/server-upgrade-blue-green.htm).

### Upgrading in place

For instructions on upgrading Tableau Server on Windows, see [Upgrading Tableau Server (Windows)](https://help.tableau.com/current/server/en-gb/sug_plan.htm).

## Other articles in this section