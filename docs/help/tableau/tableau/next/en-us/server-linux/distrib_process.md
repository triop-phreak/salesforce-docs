---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d86228a74ba8481090124a234a2901ca970d53fbb2539272ed4407df972bd6c
title: Server Process Limits
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 576bfd2ae5b1340004ec9aa5513e4ce0ac5b8e14f934cae3cf72c9664b415282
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
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).