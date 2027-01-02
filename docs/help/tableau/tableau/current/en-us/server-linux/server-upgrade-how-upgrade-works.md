---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3e7e63f1907f7982f9819b2065ad37c73036cb8af16e7d305dd9dda06cf9c74
title: How Tableau Server Upgrade Works
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 332d3f91787c973e2c25ec400b6ab8aa10d67b7789755cc0d8d16ad62d0241d1
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Skip to main content](#main-content)

# How Tableau Server Upgrade Works

When upgrading from Tableau Server 2018.2 or later, you do not uninstall the previous version. The upgrade process is designed to install a new version side-by-side with your existing version, and then switch from the earlier version to the later one.

When doing a TSM-to-TSM upgrade (version 2018.2.x to later version), you must leave your existing version in place and running until just before you upgrade using the upgrade script. If you uninstall your existing version before upgrading, you will not be able to upgrade. For your end-users, this has the impact of reducing downtime because you install your new version while the existing version is running. The only time the server is not running is during the period the upgrade script is actually upgrading to the new version.

After installing the new version and upgrading, you can uninstall the previous version when you choose to do so. You can leave the older version installed indefinitely, though one reason you might choose to uninstall it is to free up disk space used by files specific to the older version. To understand the difference between uninstalling Tableau Server and completely removing all aspects of Tableau Server, see [Uninstall Tableau Server](https://help.tableau.com/current/server-linux/en-us/uninstall_server.htm).

Upgrading Tableau Server requires a stop and start the server as part of the upgrade process. During this stop/restart Tableau Server is unavailable.