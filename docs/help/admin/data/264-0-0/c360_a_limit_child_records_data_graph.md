---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 222b913edd238cf4cf6b819621e70c673abcfe316e9ba274bb98f5f5053ea3da
title: Manage Data Returned in Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_limit_child_records_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_limit_child_records_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0bbbb587a69e17a1b4373648b3b6233475c21f06cba27e731f2a94cbded5565
description: "Filter records and optimize query performance by defining conditions and sort-and-limit settings on related data model objects (DMOs). When you add an engagement category DMO to a data graph, Data 360 applies a recency filter by default. The data graph includes the most recent records for each parent record based on whichever limit is reached first: the record count or the lookback period."
products:
  - Data 360
release: "264"
---
# Manage Data Returned in Data Graphs

Filter records and optimize query performance by defining conditions and sort-and-limit settings on related data model objects (DMOs). When you add an engagement category DMO to a data graph, Data 360 applies a recency filter by default. The data graph includes the most recent records for each parent record based on whichever limit is reached first: the record count or the lookback period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Conditions and limits shape what a data graph stores and returns, reducing storage, build, and query costs. To lower build costs, pre-filter data before it enters the DMOs that feed the data graph, and use engagement recency filters to narrow the rows that each run processes.

  
| Setting | Default | maximum |
| --- | --- | --- |
| Lookback period | 7 days | 30 days (720 hours) |
| Maximum records | 10 records | 100 records |

Supported Operators

 
| Operator | Description |
| --- | --- |
| Equals | Returns records where the field value is equal to the specified value. |
| Does Not Equal | Returns records where the field value isn't equal to the specified value. |
| Less Than | Returns records where the field value is less than the specified value. |
| Greater Than | Returns records where the field value is greater than the specified value. |
| Less Than or Equal To | Returns records where the field value is less than or equal to the specified value. |
| Greater Than or Equal To | Returns records where the field value is greater than or equal to the specified value. |
| Contains | Returns records where the field value contains the specified substring. |
| Does Not Contain | Returns records where the field value doesn’t contain the specified substring. |
| Starts With | Returns records where the field value begins with the specified substring. |
| Ends With | Returns records where the field value ends with the specified substring. |
| Is Null | Returns records where the field value is null. |
| Is Not Null | Returns records where the field value isn't null. |
| Is Empty | Returns records where the field value is empty. |
| Is Not Empty | Returns records where the field value isn't empty. |

## Empty String Values in Joins

Data 360 automatically excludes records from join results when either side of an foreign key (FK)-to-FK or primary key (PK)-to-FK relationship contains an empty string (`''`). This is default system behavior and can't be turned off. Rows with an empty string in the join key field are still included in processed rows, so there's no impact on billing.

- **[Applying Filters in the Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_apply_filters_dg.htm&release=264.0.0&type=5)**  
    You can apply filters when creating a new data graph or editing an existing one.

#### See Also

- [_Salesforce Help_: Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&release=264.0.0&type=5 "Before creating a data graph in Data 360, decide which existing data model object (DMO) to use as the primary DMO. The primary DMO determines which related objects you can include in the data graph.")
- [_Salesforce Help_: Edit a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_graph.htm&release=264.0.0&type=5 "You can change a data graph’s name and description, associate new data model objects (DMO), and make additive changes to the existing primary and associated DMOs.")
- [_Salesforce Help_: Clone a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_clone_a_data_graph.htm&release=264.0.0&type=5 "When you clone a data graph, the clone inherits the data space and primary data model object (DMO) from the original data graph. You can’t change the data space or primary DMO, but you can select different related objects and fields. You can also change the cloned data graph’s name, API name, filter settings, and description.")