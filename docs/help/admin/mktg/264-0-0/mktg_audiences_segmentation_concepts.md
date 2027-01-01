---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add88b83b8b0de200f35c4267df427e9751267f4d6e14c4e4af848d91e96a570
title: Segmentation Concepts and Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_audiences_segmentation_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segmentation_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7bd24e92ceef3f224975c4949fcb83fc4a3170ec4ec36cafd3fcebebacac04f
description: The segment canvas offers several features to help you identify the right audience. Understanding the data behind the attribute library and the robust nesting and grouping features available can help you create the segments you need.
products:
  - Marketing
release: "264"
---
# Segmentation Concepts and Examples

The segment canvas offers several features to help you identify the right audience. Understanding the data behind the attribute library and the robust nesting and grouping features available can help you create the segments you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

To find out more about the fields available on each data model object (DMO), check out the [DMO reference in the Data 360 Reference Guide](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-model-data.html).

For more information about segmentation concepts, check out these resources.

 
| Concept | Description |
| --- | --- |
| [Hierarchical Aggregation in Segment Filters](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_b2b_hierarchical_aggregation.htm&language=en_US) | Lets you accurately reflect your hierarchical account structures and gain a comprehensive view of your data by rolling up revenues for accounts and their subsidiaries, leading to more precise and meaningful segment filters. |
| [Aggregation](https://help.salesforce.com/s/articleView?id=data.c360_a_aggregation.htm&language=en_US) | Defines your results by a grouping of values, such as a total number of records or minimum currency amount. Aggregation relates to the Measurement, Operator, and Value fields of a container object. |
| [Event Time](https://help.salesforce.com/s/articleView?id=data.c360_a_container_basics_attributes.htm&language=en_US) | Determines a time frame during which related records can match your rules. Segments return data within the last 24 months. To expand that range, use an event time. |
| [Container](https://help.salesforce.com/s/articleView?id=data.c360_a_use_a_container.htm&language=en_US), [Container Path](https://help.salesforce.com/s/articleView?id=data.c360_a_container_path.htm&language=en_US) | Groups attributes together and specify which values to build the segment on. |
| [Operators](https://help.salesforce.com/s/articleView?id=data.c360_a_datatype_expression_operators.htm&language=en_US) | Determines what operation is used to match the attribute value, such as Day of Week or Is Equal To. Operators vary based on the DMO type (date, number, text).  |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Aggregation and nesting aren’t available on direct attributes (Unified Individual fields).