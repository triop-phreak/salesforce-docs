---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1b2e8fa4f9725aa716d74931162152bb18e59dcbe0793f587dd09fa104b2391
title: Upgrade Tableau Server Overview
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b613d92ff51014abbe30f36dd406dcce757c8a098abbbb392e92bd6abe7bb47c
description: Overview of upgrading Tableau Server on Windows.
---
[Skip to main content](#main-content)

# Upgrade Tableau Server Overview

The topics in this section help you upgrade an existing installation of Tableau Server on Linux. They describe the recommended steps of planning and testing _before_ actually performing the upgrade. There's information about best practices, and when you're ready to actually perform your upgrade, steps for upgrading a single node server and a multi-node installation. Where possible, we call out possible pitfalls and help you to avoid these.

You can also find background and preparatory information in the Knowledge Base article, [Tableau Server Upgrade & Recovery Framework](https://help.tableau.com/current/server-linux/en-us/%3Chttp://Tableau Server Upgrade & Recovery Framework>).

**Note:** Use [Tableau Release Navigator](https://public.tableau.com/shared/JG6SYZSDJ?:display_count=n&:origin=viz_share_link) to search for features in Tableau Desktop, Server, and Prep, or to see a full list of features when comparing your current version of Tableau to a later one.

Looking for Tableau Server on Windows? See [Upgrade Tableau Server Overview](https://help.tableau.com/current/server/en-us/upgrade.htm "Opens topic in a new browser tab").

### Upgrading computer operating systems

**Important:** Any major version operating system or Linux system kernel upgrade (for example: RHEL 7.x to RHEL 8.x) must be done using Blue/Green guidelines. **Do not do a major version upgrade directly on a machine already running Tableau Server.** Even if you follow the steps below, Tableau Server will be in an unstable state if it starts at all.  
  
**Doing a major OS version upgrade directly on a machine that is running Tableau Server will render your Tableau Server installation unsupported.**  
  
For details on Blue/Green upgrades, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server-linux/en-us/server-upgrade-blue-green.htm).

If you are upgrading the operating system of the Tableau Server computer, or nodes in a cluster, be sure to review and follow the best practices for upgrades. **Major upgrades (for example:** **RHEL 7.x to RHEL 8.x****) must be done using Blue/Green guidelines.** For details, see [Best Practices for Updating Your Tableau Server Computer](https://help.tableau.com/current/server-linux/en-us/upgrade_best_practices_server.htm) and [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server-linux/en-us/server-upgrade-blue-green.htm).

**Important:** Beginning with version 2026.3, Tableau Server installs services that require the pgvector extension in the PostgreSQL (repository) database. This is already installed as of Tableau Server version 2026.2, but if you are using an external repository, you may need to install and configure the pgvector extension separately. For details, see [About Tableau Server and the pgvector extension in PostgreSQL](https://help.tableau.com/current/server-linux/en-us/server_repository_pgvector.htm).

## Choose your upgrade path

### Blue/Green upgrades

Blue/green upgrades are a special type of upgrade approach that provide minimal downtime, but require a knowledgeable IT team and resources to implement. These are not appropriate for every organization, but they can be the right upgrade solution for those with the appropriate technical knowledge and staff. For more information, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server-linux/en-us/server-upgrade-blue-green.htm).

### Upgrading in place

For steps to upgrade Tableau Server on Linux, see [Upgrading Tableau Server (Linux)](https://help.tableau.com/current/server-linux/en-us/sug_plan.htm).

## Other articles in this section