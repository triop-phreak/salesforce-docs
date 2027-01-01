---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3432c8de4dfb03c632b00e6554b2ab7a1df5b69b8809185fe86e5f26187acd57
title: Add Writeback Object Nodes to Your Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_configure_writeback_object_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_configure_writeback_object_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02df7d70653e9069e9891cccf6b1bdb93c072fc27c42245e236ad925a3f8af1a
description: Add one or more writeback object nodes to your Data Processing Engine definition to write back the transformed results from your data source. Configure your writeback object node to select the appropriate target object based on the runtime where you plan to run your definition.
products:
  - Cross Cloud
release: "264"
---
# Add Writeback Object Nodes to Your Definition

Add one or more writeback object nodes to your Data Processing Engine definition to write back the transformed results from your data source. Configure your writeback object node to select the appropriate target object based on the runtime where you plan to run your definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

Make sure to add at least one writeback object node in every Data Processing Engine definition.

1. In the node canvas, click **New Node**.
2. Select Writeback Object as the node type.
3. Enter a name for your writeback object node.
    
    The API name automatically populates from the name. For example, if the writeback object name is Writeback1\_Test, the API name autopopulates as Writeback1\_Test.
4. Optionally, enter a description.
5. Save the node.
    
    The writeback object node appears on the node canvas.

Add more writeback object nodes if required. You are now ready to configure the writeback object nodes in your chosen runtime.

- **[Configure a Writeback Object Node in CRM Analytics (CRMA) Runtime](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_writeback_crma.htm&release=264.0.0&type=5)**  
    After you add writeback object nodes to your definition, configure your writeback objects to indicate the target type. In the CRMA runtime, you can write back to Salesforce objects or Analytics datasets.
- **[Configure a Writeback Object Node in Data 360 Runtime](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_writeback_datacloud.htm&release=264.0.0&type=5)**  
    After you add writeback object nodes to your definition, configure your writeback objects to indicate the target type. In the Data 360 runtime, you can write back to a Salesforce object, data lake object, or data model object.
- **[Map Related Fields by Using Einstein](https://help.salesforce.com/s/articleView?id=ind.dpe_map_related_fields_using_einstein.htm&release=264.0.0&type=5)**  
    Use Einstein generative AI to simplify the tedious task of manually mapping fields when you configure a writeback node.
- **[Write Related Records from Multiple Objects Together](https://help.salesforce.com/s/articleView?id=ind.dpe_write_related_records_together.htm&release=264.0.0&type=5)**  
    Use the composite writeback node in your Data Processing Engine definition to collate related records from multiple writeback objects. Then write back all the interrelated records together to the target objects, so that you maintain data integrity and avoid any inconsistencies in case of failures.

#### See Also

- [Add Data Source Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create_a_node.htm&release=264.0.0&type=5 "Use the Data Source node to define the origin of the data that the definition must transform and process. Data sources can include objects, files, CRM Analytics datasets and the supported data source types differ based on the definition's runtime platform. Before you add transformation nodes in a definition, add the data sources. Every definition must have at least one data source node.")
- [Add Transformation Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create_transformation_nodes.htm&release=264.0.0&type=5 "After you create and configure the source and target nodes, add additional nodes that specify how the source data in the data source node must be processed before the results are written to the writeback object node.")