---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ab56417bed328732a3d04b7779847d76821fa193fa923fe2e983eec6ccbcef
title: Configure Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_dpe_to_use_advanced_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_dpe_to_use_advanced_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd608a220dd0132785fed49ed44d1d6d18a46d6f15ff9b8f2725d7143fcc5fe4
description: Create a Data Processing Engine (DPE) definition, add DPE nodes and input variables to the DPE definition. Then, activate the DPE definition to use it for the advanced CSV import feature.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Data Processing Engine Definition

Create a Data Processing Engine (DPE) definition, add DPE nodes and input variables to the DPE definition. Then, activate the DPE definition to use it for the advanced CSV import feature.

1. [Create a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create.htm&type=5&language=en_US).
2. Create an input variable, specifically a File Identifier type input variable that’s used to dynamically provide the content ID to the DPE definition. See Define Input Variable.
3. Add a data source node to your DPE definition. See [Create a Data Processing Engine Node](https://help.salesforce.com/s/articleView?id=ind.dpe_create_a_node.htm&type=5&language=en_US)
    
    Use a CSV file as a data source node that you want to import data from. See [Use a CSV File as a Data Source Node](https://help.salesforce.com/s/articleView?id=ind.dpe_create_data_source_node_csv_file.htm&type=5&language=en_US).
4. Configure the DPE source node to add to a writeback object, which is the Salesforce object you want to import CSV data into. See [Configure a Writeback Object Node in Data 360 Runtime](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_writeback_datacloud.htm&type=5&language=en_US).
    
    You can add multiple writeback objects to a single DPE source node to import CSV data into multiple Salesforce objects in one process. Each writeback object must correspond to a separate Salesforce object.
5. After you create and configure a DPE definition, activate the DPE definition to use it for the advanced CSV import feature.
    
    You can also configure the DPE node to add other node types to transform your data. See [Data Processing Engine Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_nodes.htm&type=5&language=en_US).

Use the configured DPE definition to import CSV data into Salesforce.