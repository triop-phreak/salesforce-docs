---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4454ee7064edea6b536a229edde2a67089910c741a8335967b51654fb06e250
title: Best Practices for Updating Your Tableau Server Computer
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cae9055bcdff793fe21225cdc6a023d4ea83d1c9e3fb1dce5d70d18351d0f091
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Skip to main content](#main-content)

# Best Practices for Updating Your Tableau Server Computer

This topic provides the steps for doing minor version upgrades or patches on a computer running Tableau Server.

**Important:** Any major version operating system or Linux system kernel upgrade (for example: RHEL 7.x to RHEL 8.x) must be done using Blue/Green guidelines. **Do not do a major version upgrade directly on a machine already running Tableau Server.** Even if you follow the steps below, Tableau Server will be in an unstable state if it starts at all.  
  
**Doing a major OS version upgrade directly on a machine that is running Tableau Server will render your Tableau Server installation unsupported.**  
  
For details on Blue/Green upgrades, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-blue-green.htm).

To do a minor version update or patch of the operating system or Linux kernel of a computer running Tableau Server:

1. Use TSM to stop the Tableau Server:
    
    At a command prompt, type: `tsm stop` and wait until all services are completely stopped.
2. Stop the TSM administrative services by running the `stop-administrative-services` script, by default:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. Patch the operating system as instructed by your IT team or operating system vendor for all nodes in the cluster.
4. If the patch requires a reboot of the operating system, make sure that all hosts in the Tableau Server cluster complete the reboot before restarting Tableau Server.
5. Start Tableau Server with TSM:
    
    At a command prompt, type: `tsm start` and wait until all services are completely started.