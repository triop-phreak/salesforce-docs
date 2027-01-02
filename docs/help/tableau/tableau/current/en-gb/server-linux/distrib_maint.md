---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce1a38440d1c15966d5a4e486e6370518219fc6d72767ed4370d90412214deb1
title: Maintain a Distributed Environment
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ec5f88b04310f767d5df6e4d511b979f1a4a0989be4d6a84c20337b635b3d1c
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Skip to main content](#main-content)

# Maintain a Distributed Environment

After you set up an initial node and one or more additional nodes for a distributed installation, you can perform all subsequent configuration and updates from the initial node, using the TSM CLI or from any computer using a browser and the TSM Web interface.

When you install additional nodes, they are added by computer name. If the computer name of a node changes, you will need to remove and reinstall the node. For details on removing a node, see [Remove a Node](https://help.tableau.com/current/server-linux/en-gb/distrib_worker_remove.htm).

You can monitor the status of the Tableau Server cluster on the TSM Status page. See [View Server Process Status](https://help.tableau.com/current/server-linux/en-gb/service_viewstatus.htm) for details.

Additional actions you may need to maintain your distributed environment include:

## Other articles in this section