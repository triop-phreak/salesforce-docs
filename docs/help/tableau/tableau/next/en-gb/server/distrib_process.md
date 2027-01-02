---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd5bb3a275834dd7e8a3836f8931223592a4e9af52271805a7e5318f155047ee
title: Server Process Limits
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4618a3233472cf90ccc2a3c0d78a09fd8c83e72bf6fe978c157839966df4bb9a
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
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/v0.0/server/en-gb/cli_pending-changes.htm#pending-changes-apply).