---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f92fc7aca9a9fa0321f142aed5172ae743f3d22e9025c53c10d29083cb0957ce
title: "Optional: Configure Client IP Matching"
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ad3b33c945e9595370521d944be4e08182cbcb7997b44ed6849d015be196275
description: Configure client IP matching for trusted authentication.
---
[Skip to main content](#main-content)

# Optional: Configure Client IP Matching

By default, Tableau Server does not consider the client web browser IP address when it creates or redeems tickets. To change this, you need to do two things: specify an IP address using the `client_ip` parameter in the POST request that obtains the ticket, and follow the steps below to configure Tableau Server to enforce client IP address matching.

1. Open TSM CLI and type the following command:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Then type the following command:
    
    tsm pending-changes apply 
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).