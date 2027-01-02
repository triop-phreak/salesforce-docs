---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74e886ee04b5148aa7c7e523565e374d3626b28f11d6c7854dce22a8d521c288
title: Server Upgrade - Disable Scheduled Tasks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86a4d7193de27cb095d12cbc84aa8a8ce7be3a86b7c54434595ed358c164ee23
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Skip to main content](#main-content)

# Server Upgrade - Disable Scheduled Tasks

**Important:** We strongly recommend disabling scheduled tasks before you perform an upgrade. This includes all updates to data content and should be done before you create your pre-upgrade backup. This may involve disabling jobs that are triggered outside of Tableau Server, such as those initiated through REST API-based extract refreshes or using tabcmd.

Run the following procedure to disable all scheduled extract refreshes, flows, and subscriptions.

1. [Sign in to the Tableau Server Admin Area](https://help.tableau.com/current/server/en-us/sign_in_server_admin.htm) as the Tableau Server administrator.
2. Go to the server-wide Schedules page:
    
    - On a Tableau Server where only a single (Default) site exists, click Schedules in the left pane.
    - On a Tableau Server with more than one site, click Manage all sites in the drop-down menu on the top of the left pane, and then click Schedules.
3. On the Schedules page, click Select All.
4. On the Actions menu, select Disable, and then click Disable in the resulting prompt.

Continue to: [Single-Server Upgrade -- Run Setup](https://help.tableau.com/current/server/en-us/server-upgrade-baseline-singlenode-setup.htm), or [Multi-node Upgrade -- Run Setup](https://help.tableau.com/current/server/en-us/server-upgrade-baseline-multinode-setup.htm)