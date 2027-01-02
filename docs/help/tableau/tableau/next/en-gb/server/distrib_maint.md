---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 233fec7eb6e9ac818e99a7ee32b7b51f9c8b17eb32bc99bf8efd9aba0dd808a7
title: Maintain a Distributed Environment
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e114365ab1dd1c24f13e0dc5e75245b3c3a23f2d1c130e0e3fcfa3ddebd58e36
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Skip to main content](#main-content)

# Maintain a Distributed Environment

After you set up an initial node and one or more additional nodes for a distributed installation, you can perform all subsequent configuration and updates from the initial node, using the TSM CLI or from any computer using a browser and the TSM Web interface.

When you install additional nodes, they are added by computer name. If the computer name of a node changes, you will need to remove and reinstall the node. For details on removing a node, see [Remove a Node](https://help.tableau.com/v0.0/server/en-gb/distrib_worker_remove.htm).

You can monitor the status of the Tableau Server cluster on the TSM Status page. See [View Server Process Status](https://help.tableau.com/v0.0/server/en-gb/service_viewstatus.htm) for details.

Additional actions you may need to maintain your distributed environment include:

## Other articles in this section