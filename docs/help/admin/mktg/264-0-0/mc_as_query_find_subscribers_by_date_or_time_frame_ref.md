---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9424f87dc54c13cdbd7125386dd349365899231a37b3954ed9689d1d6e395134
title: "Query: Subscribers by Date or Time Frame"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_query_find_subscribers_by_date_or_time_frame_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_query_find_subscribers_by_date_or_time_frame_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5b464b9ed2f0c8513c2aaedef1cafd1106509e9ec026809db30cbf39ac01b96
description: Find subscribers who were added within a specific date or range of dates.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Query: Subscribers by Date or Time Frame

Find subscribers who were added within a specific date or range of dates.

## Before You Begin

To use this example, you need a working knowledge of SQL. You can copy and paste the code samples, but you must configure them for your setup.

## Create a Target Data Extension

In Contact Builder or Email Studio, create a standard data extension with these properties and fields. This data extension is the destination for your query's data output.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">SubscribersByListByDate</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">SubscribersByListByDate</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note If you create the data extension in Email Studio, the Nullable column replaces the Required column. If a field isn’t required, select **Nullable**. If a field is required, don’t select Nullable.

     
| Primary Key | Name | Data Type | Required | Length | Default Value |
| --- | --- | --- | --- | --- | --- |
| X | SubscriberKey | Text | X | 254 |   |
|   | EmailAddress | EmailAddress | X | 254 |   |
|   | ListID | Number | X |   |   |
|   | ListName | Text | X | 100 |   |
|   | DateAdded | Date | X |   |   |

## Create a Query Activity

In Automation Studio, create an SQL query with these properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Query Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SubscribersByListByDate</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">SubscribersByListByDate</td></tr></tbody></table>

## Sample Query

Copy and paste this query.

```
SELECT l.subscriberkey,
       l.emailaddress,
       l.listid,
       l.listname,
       l.createddate AS DateAdded
FROM   [_listsubscribers] AS l
WHERE  l.listid = MY_LIST_ID
       AND createddate BETWEEN 2021-11-01 AND 2021-12-01
```

## Finalize the Query Activity

Customize the query. Use the line numbers in Automation Studio to identify which lines to modify.

- On line 7, replace `MY_LIST_ID` with the ID of your subscriber list. If you don’t know your list ID, go to Email Studio, select **Subscribers** | **Lists** | **My List**, and view its properties.
    
    ![Screenshot of Email Studio showing an list's details and highlighting the List ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_sql_query_find_list.png)
- On the last line, replace the date range with your time frame in YYYY-MM-DD format.

Link the query to the target data extension.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">SubscribersByListByDate</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Overwrite</td></tr></tbody></table>

Save your query activity, and then create and activate an automation that uses the activity.

## Query Variation: Find Subscribers by Date

To find subscribers who were added on a specific date, use this code and update the last line with your date.

```
SELECT l.subscriberkey,
       l.emailaddress,
       l.listid,
       l.listname,
       l.createddate AS DateAdded
FROM   [_listsubscribers] AS l
WHERE  l.listid = MY_LIST_ID
       AND l.createddate BETWEEN 2021-11-01 00:00:00 AND 2021-11-01 23:59:59
```

#### See Also

- [Create a Data Extension in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&type=5&language=en_US)
- [Create a Data Extension in Email Studio (Enhanced)](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_extension.htm&type=5&language=en_US)
- [Build a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_the_sql_query_activity.htm&release=264.0.0&type=5 "In Automation Studio, build a SQL query activity that retrieves the data that you’re interested in, and then add it to an automation.")
- [Optimizing a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_optimize_the_query_activity.htm&release=264.0.0&type=5 "SQL query activities time out after 30 minutes. You can prevent timeouts and failures by optimizing your SQL query activities. If your query consistently runs longer than 10 minutes, we recommend using a different tool, such as Salesforce Customer Data Platform, to transform your data.")
- [SQL Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_as_sql_reference.htm&release=264.0.0&type=5 "Get SQL query information for Automation Studio’s SQL Query activity at a glance.")
- [Subscribers](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscribers.htm&type=5&language=en_US)