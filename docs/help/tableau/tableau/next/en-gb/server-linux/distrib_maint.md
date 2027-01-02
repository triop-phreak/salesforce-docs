---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db810a03d8cdaa302a6f7f3b581973269460f4d8197ea4a24e0652954a1835b0
title: Maintain a Distributed Environment
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 191b5fbb16101065c1f39ba17e49917951521fbb3a92b7271f1b543819a37567
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Skip to main content](#main-content)

# Maintain a Distributed Environment

After you set up an initial node and one or more additional nodes for a distributed installation, you can perform all subsequent configuration and updates from the initial node, using the TSM CLI or from any computer using a browser and the TSM Web interface.

When you install additional nodes, they are added by computer name. If the computer name of a node changes, you will need to remove and reinstall the node. For details on removing a node, see [Remove a Node](https://help.tableau.com/v0.0/server-linux/en-gb/distrib_worker_remove.htm).

You can monitor the status of the Tableau Server cluster on the TSM Status page. See [View Server Process Status](https://help.tableau.com/v0.0/server-linux/en-gb/service_viewstatus.htm) for details.

Additional actions you may need to maintain your distributed environment include:

## Other articles in this section