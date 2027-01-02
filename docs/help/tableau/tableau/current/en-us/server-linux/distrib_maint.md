---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6824248eb1bb466a84dd8cad7d0463eb3ed22ea8fc5dfd1d9de18becdd163ef7
title: Maintain a Distributed Environment
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a0a8825194e3591e6bb0789b41577a0bfd55f11ceb513a85e1123e247b1be5a
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Skip to main content](#main-content)

# Maintain a Distributed Environment

After you set up an initial node and one or more additional nodes for a distributed installation, you can perform all subsequent configuration and updates from the initial node, using the TSM CLI, or from any computer using a browser and the TSM Web interface.

When you install additional nodes, they are added by computer name. If the computer name of a node changes, you will need to remove and reinstall the node. For details on removing a node, see [Remove a Node](https://help.tableau.com/current/server-linux/en-us/distrib_worker_remove.htm).

You can monitor the status of the Tableau Server cluster on the TSM Status page. See [View Server Process Status](https://help.tableau.com/current/server-linux/en-us/service_viewstatus.htm) for details.

Additional actions you may need to maintain your distributed environment include:

## Other articles in this section