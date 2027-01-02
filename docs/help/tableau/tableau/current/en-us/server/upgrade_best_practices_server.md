---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5021b73b6306ed0cc738f55c5875927008a73d9c2a1c57b0550b08eda761e691
title: Best Practices for Updating Your Tableau Server Computer
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/en-us/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 511c40823a2b798c2d7c298fe58e6fa28939db3fc72142cc2394deb0abf3bed0
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Skip to main content](#main-content)

# Best Practices for Updating Your Tableau Server Computer

This topic provides the steps for doing minor version upgrades or patches on a computer running Tableau Server.

**Important:** Any major version operating system or Linux system kernel upgrade (for example: Windows 2019 to Windows 2022) must be done using Blue/Green guidelines. **Do not do a major version upgrade directly on a machine already running Tableau Server.** Even if you follow the steps below, Tableau Server will be in an unstable state if it starts at all.  
  
**Doing a major OS version upgrade directly on a machine that is running Tableau Server will render your Tableau Server installation unsupported.**  
  
For details on Blue/Green upgrades, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server/en-us/server-upgrade-blue-green.htm).

To do a minor version update or patch of the operating system or Linux kernel of a computer running Tableau Server:

1. Use TSM to stop the Tableau Server:
    
    At a command prompt, type: `tsm stop` and wait until all services are completely stopped.
2. Stop the TSM administrative services by running the `stop-administrative-services` script, by default:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Patch the operating system as instructed by your IT Team or operating system vendor for all nodes in the cluster.
4. If the patch requires a reboot of the operating system, make sure that all hosts in the Tableau Server cluster complete the reboot before restarting Tableau Server.
5. Start Tableau Server with TSM:
    
    At a command prompt, type: `tsm start` and wait until all services are completely started.