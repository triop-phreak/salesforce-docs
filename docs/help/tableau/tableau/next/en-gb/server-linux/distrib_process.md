---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 311c3d47ed80b507e1d6d3d5919f4a66450e10a9ebdf94ea2958bb35ccbbeacd
title: Server Process Limits
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1c734312ce0225e09e02a833a3873bf83d650a1252d2a7e24444d7e61656628
description: Change server process instance limits using the service.max_procs configuration option.
---
[Skip to main content](#main-content)

# Server Process Limits

When you reconfigure processes for Tableau Server, there is a limit to the amount that you can increase the number of process instances. By default, the limit is set to eight. If your machine has enough RAM and CPU cores, and you want to go above this limit, you can change the limit using the `service.max_procs` configuration option. For each process instance, Tableau recommends that the machine running the process have at least 1 GB of RAM and 1 logical CPU core.

To change the maximum number of processes allowed:

1. Type the following command, where `number` is the maximum number of process instances you want to allow:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    For example:
    
    `tsm configuration set -k service.max_procs -v 10`
2. Next type:
    
    `tsm pending-changes apply`
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/en-gb/cli_pending-changes.htm#pending-changes-apply).