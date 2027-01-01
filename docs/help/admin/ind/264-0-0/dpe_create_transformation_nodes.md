---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5e5184fe8f390629a589bcb462077028fc20c221289cc1ce84dcac99cc4c49a
title: Add Transformation Nodes to Your Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_create_transformation_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_create_transformation_nodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cacf5d73097bfdda3eb0d28690ab900723ce169f4bffb11c8915904f755e10f6
description: After you create and configure the source and target nodes, add additional nodes that specify how the source data in the data source node must be processed before the results are written to the writeback object node.
products:
  - Cross Cloud
release: "264"
---
# Add Transformation Nodes to Your Definition

After you create and configure the source and target nodes, add additional nodes that specify how the source data in the data source node must be processed before the results are written to the writeback object node.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

Add nodes such as append, join, filter, formula etc., to specify how you want to process and transform the source data. Each node type transforms your data in a different way. For example, you can use a join node to join two datasets, a formula node to calculate a field value using formulas, or an append node to append a dataset to another dataset. To know the list of all nodes, see [Data Processing Engine Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_nodes.htm&release=264.0.0&type=5 "In Data Processing Engine, nodes are the basic building blocks that let you construct complex data processing flows. Nodes represent specific operations or transformations that can be performed on data. Each type of node lets you transform your data in a different way.").

1. In the node canvas, click **New Node**.
2. Select any node other than Data Source or Writeback Object as the node type.
3. Enter a name for your node.
    
    The API name automatically populates from the name. For example, if the node name is Test Node, the API name autopopulates as Test\_Node.
4. Optionally, enter a description.
5. Save the node.
    
    The node appears on the node canvas.

You are now ready to add and configure writeback object nodes to your Data Processing Engine definition.

- **[Data Processing Engine Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_nodes.htm&release=264.0.0&type=5)**  
    In Data Processing Engine, nodes are the basic building blocks that let you construct complex data processing flows. Nodes represent specific operations or transformations that can be performed on data. Each type of node lets you transform your data in a different way.

#### See Also

- [Add Data Source Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create_a_node.htm&release=264.0.0&type=5 "Use the Data Source node to define the origin of the data that the definition must transform and process. Data sources can include objects, files, CRM Analytics datasets and the supported data source types differ based on the definition's runtime platform. Before you add transformation nodes in a definition, add the data sources. Every definition must have at least one data source node.")
- [Add Writeback Object Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_writeback_object_node.htm&release=264.0.0&type=5 "Add one or more writeback object nodes to your Data Processing Engine definition to write back the transformed results from your data source. Configure your writeback object node to select the appropriate target object based on the runtime where you plan to run your definition.")