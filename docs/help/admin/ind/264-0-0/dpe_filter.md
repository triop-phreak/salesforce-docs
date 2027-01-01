---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce92ee170255783c030b1c05caec6030af5d9ef83a69ef7b28d2a2458494f39e
title: Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684bc60f9305af8e87683a6510149e1023801d76fe1f5e4f402301e97af4f585
description: Use a filter node to select specific records from a source node based on your business requirements.
products:
  - Cross Cloud
release: "264"
---
# Filters

Use a filter node to select specific records from a source node based on your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Considerations

Keep these considerations in mind when defining filter conditions.

- Values and Variables: Specify a fixed value or use an input variable. To use an input variable, [define the variable](https://help.salesforce.com/s/articleView?id=ind.dpe_define_input_variables.htm&language=en_US&type=5) before creating the filter node. Alternatively, use a filter-type input variable to define your conditions.
- Source Nodes: Select fields from only one source node. If you remove a field from the source node that’s used in a filter, select a replacement field or remove the condition.
- Boolean Fields: To filter records using boolean data type fields (for example, Active) provide the value in text format. For example, to filter active records, set the operator to Equals and the value to true. Data Processing Engine handles the conversion internally.
- Operators: Available operators depend on the field's data type. For example, text fields support Contains, while numeric fields support Greater Than or Less Than.
- Condition Logic: Select whether to filter records when all conditions are met (AND), when any condition is met (OR), or based on custom logic. For example, to find leads in California that are either from the Web or have a Hot rating, enter the custom logic as 1 AND (2 OR 3). In this example, 1 represents the state, 2 represents the source, and 3 represents the rating.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example

- Filtering by a Specific Value: A sales manager wants to limit a dataset to leads from San Francisco. They set the City field to Equals and specify San Francisco as the value.
- By Using Input Variables: A regional lead wants to filter a dataset by different cities dynamically. They use an input variable for the city name and provide the value at run time.
    
    ![Filter node with filter condition having input variable as field value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_filter.png)
- Applying All-Condition Logic (AND): A marketing team wants to find new leads created after January 1, 2026, specifically for the state of Connecticut. They use the AND operator to ensure that all conditions are met.
    
    ![Filter node with AND operator in filter conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_filters_example2.png)
- By Using Custom Logic for Targeted Lead Generation: A marketing team wants to identify high-potential leads in California AND who either have a Web source OR an Annual Revenue greater than $1,000,000. They use custom logic to define the relationship: 1 AND (2 OR 3).
    
    ![Filter node with custom logic in filter conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_filters_example3.png)