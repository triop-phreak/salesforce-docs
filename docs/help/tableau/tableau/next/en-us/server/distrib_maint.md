---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b38f59fcf2dae7bb0f0f4c2d3933b16fd871f1e58b2089fb2d891d4b0480f606
title: Maintain a Distributed Environment
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1d2d29421183fb1a32e94f23c9dc68f519eda9685ee4dd526e434c99f6b4b78
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Skip to main content](#main-content)

# Maintain a Distributed Environment

After you set up an initial node and one or more additional nodes for a distributed installation, you can perform all subsequent configuration and updates from the initial node, using the TSM CLI, or from any computer using a browser and the TSM Web interface.

When you install additional nodes, they are added by computer name. If the computer name of a node changes, you will need to remove and reinstall the node. For details on removing a node, see [Remove a Node](https://help.tableau.com/v0.0/server/en-us/distrib_worker_remove.htm).

You can monitor the status of the Tableau Server cluster on the TSM Status page. See [View Server Process Status](https://help.tableau.com/v0.0/server/en-us/service_viewstatus.htm) for details.

Additional actions you may need to maintain your distributed environment include:

## Other articles in this section