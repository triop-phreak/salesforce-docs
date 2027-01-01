---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8106b170f14b3e01fa4ec3e3d4acef13dea4c23b36ed3972241227a88acf65e3
title: Data Processing Engine Nodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_nodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a50dccafde3be2912a5064f10e0b3a93642b4a60c881c6b4150833940d678aef
description: In Data Processing Engine, nodes are the basic building blocks that let you construct complex data processing flows. Nodes represent specific operations or transformations that can be performed on data. Each type of node lets you transform your data in a different way.
products:
  - Cross Cloud
release: "264"
---
# Data Processing Engine Nodes

In Data Processing Engine, nodes are the basic building blocks that let you construct complex data processing flows. Nodes represent specific operations or transformations that can be performed on data. Each type of node lets you transform your data in a different way.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

In the Data Processing Engine Builder, all the supported nodes are available on the Nodes tab. Nodes take input data, process the data according to its defined logic, and then produce output data that can be used in subsequent nodes.

Add a source node called the data source node to your Data Processing Engine definition to indicate the data source that contains the input data to needs to be transformed. Then, add a target node called the writeback object node, where the transformation results must be written to. Include one or more nodes called transformation nodes that specify the transformation logic that needs to be applied on the data source. For example, you can use a join node to combine two datasets, a formula node to calculate a field value, or an append node to append one dataset to another.

- **[Joins](https://help.salesforce.com/s/articleView?id=ind.dpe_join.htm&release=264.0.0&type=5)**  
    Join data from two nodes to create an output based on matching field values. Combining data into a single join node allows for further transformations, such as formulas or aggregations.
- **[Filters](https://help.salesforce.com/s/articleView?id=ind.dpe_filter.htm&release=264.0.0&type=5)**  
    Use a filter node to select specific records from a source node based on your business requirements.
- **[Appends](https://help.salesforce.com/s/articleView?id=ind.dpe_append.htm&release=264.0.0&type=5)**  
    Use the Append node to combine the data from two or more nodes. Add an append node to your Data Processing Engine definition when you need to consolidate data from different data sources or datasets into a single dataset for further processing, analysis, or reporting.
- **[Writeback Objects](https://help.salesforce.com/s/articleView?id=ind.dpe_writeback.htm&release=264.0.0&type=5)**  
    Write back transformed data to standard and custom objects, data lake objects (DLO), data model objects (DMO), JSON, or Analytics datasets. Use the writeback object node to create, update, or upsert records with the transformed data. You can also delete records from the org using the writeback object node. Use related field mapping to write data to multiple objects in a definition.
- **[Formulas](https://help.salesforce.com/s/articleView?id=ind.dpe_formula.htm&release=264.0.0&type=5)**  
    Use the formula node to create multiple formulas and store the results of each formula in a new field. Create multiple formulas in a single node and use the formula results in subsequent nodes. Order the formulas within a node so that a formula can use the result of an earlier formula. Use the compute relative transformation option to determine the trends of specific fields.
- **[Hierarchies](https://help.salesforce.com/s/articleView?id=ind.dpe_hierarchy_path.htm&release=264.0.0&type=5)**  
    Find out the hierarchy path of a field. Hierarchy Start Position identifies the record, and Parent Field identifies its parent. You can even include the field itself within the hierarchy path.
- **[Groups and Aggregates](https://help.salesforce.com/s/articleView?id=ind.dpe_group_aggregate.htm&release=264.0.0&type=5)**  
    Use the group and aggregate node to group records by field, and aggregate the data from one or more fields.
- **[Slices](https://help.salesforce.com/s/articleView?id=ind.dpe_slice.htm&release=264.0.0&type=5)**  
    Slice nodes help you retain fields that you require in subsequent nodes. You can use the multiple slice nodes to create subsets of fields from one source node. Each slice node lets you remove fields from any previously created nodes.
- **[Forecasts](https://help.salesforce.com/s/articleView?id=ind.dpe_forecasts.htm&release=264.0.0&type=5)**  
    Use Forecast nodes to predict patterns for specific time periods in the future. A forecast node analyzes the past data points and their corresponding dates from the source data that you define in the Data Processing Engine definition. The forecast node then makes predictions about future values based on the historical data. For example, estimate the order quantity for the next four quarters based on the orders placed in the last five years. The Forecast node isn't available for definitions where the runtime is Data 360.
- **[Composite Writebacks](https://help.salesforce.com/s/articleView?id=ind.dpe_composite.htm&release=264.0.0&type=5)**  
    Use the composite writeback node to consolidate related records from one or more writeback object nodes, so you can write back all the interrelated records together to the target object.
- **[Custom Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_custom_node.htm&release=264.0.0&type=5)**  
    Custom nodes are pre-built transformation nodes shipped by consuming clouds such as Billing, Manufacturing Cloud, or Revenue Cloud to run domain-specific logic in a Data Processing Engine definition. Each custom node is tied to a specific process type.