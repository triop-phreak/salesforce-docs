---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb6ed8110b1f1f53eec483ef75cb13cdac53710c8f8a8928ebd122fb0ba62893
title: Work with the Data Processing Engine Debug App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 756e018085777b9dcfd4ac0a83dcef62451886d475294f8cf9f17e1b79e835b1
description: Refine a Data Processing Engine (DPE) definition by tracking the number of records that pass through its nodes. Start by associating debug nodes with existing nodes in the DPE definition. Download the JSON file of the modified DPE definition and upload it in the DPE builder. View the record count for the nodes in the Data Processing Engine Node Metrics object. Visualize a DPE definition to get a high-level view of its nodes and their connections.
products:
  - Manufacturing
release: "264"
---
# Work with the Data Processing Engine Debug App

Refine a Data Processing Engine (DPE) definition by tracking the number of records that pass through its nodes. Start by associating debug nodes with existing nodes in the DPE definition. Download the JSON file of the modified DPE definition and upload it in the DPE builder. View the record count for the nodes in the Data Processing Engine Node Metrics object. Visualize a DPE definition to get a high-level view of its nodes and their connections.

- **[Add a Debug Node to a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_add_debug_node.htm&release=264.0.0&type=5)**  
    To track the number of records that pass through specific nodes in a Data Processing Engine (DPE) definition, add debug nodes to the DPE definition by using the Data Processing Engine Debug object. Then, download the modified DPE definition as a JSON file.
- **[Upload the JSON File of a Modified Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_upload_dpe.htm&release=264.0.0&type=5)**  
    Upload the modified JSON file of the Data Processing Engine (DPE) definition that contains the debug nodes in the Data Processing Engine builder.
- **[View the Record Count of Data Processing Engine Definition Nodes](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_dpe_metrics.htm&release=264.0.0&type=5)**  
    After you run a Data Processing Engine (DPE) definition, track the number of records that go through the nodes. Each debug node in the DPE definition updates the record count in the Data Processing Engine Node Metric object.
- **[Visualize a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_visualize_dpe.htm&release=264.0.0&type=5)**  
    Visualize a Data Processing Engine (DPE) definition to explore the definition’s nodes and their connections, to plan where to add debug nodes, and to investigate the issues in the definition.
- **[Record Count of a Data Processing Engine Node](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_example.htm&release=264.0.0&type=5)**  
    Use the Data Processing Engine Debug app to plan where to add the debug nodes in a Data Processing Engine definition, to add the debug nodes, to download the modified definition, and to view the number of records that go through the nodes.