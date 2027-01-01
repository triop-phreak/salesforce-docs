---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e392dc0be3d60a8938cc104006b4f4e108a873a587bc158ee70277fef09bcda6
title: "Query: Subscribers with No Opens or Clicks"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_query_find_subscribers_with_no_opens_or_clicks_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_query_find_subscribers_with_no_opens_or_clicks_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a6defb675506a1799ca9d0cb27209ec319b735a94305645889f1fe3eda2afcd
description: Find subscribers who haven’t opened or clicked an email. Use this query for jobs with fewer than 500,000 subscribers. For larger jobs, use intermediate tables.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Query: Subscribers with No Opens or Clicks

Find subscribers who haven’t opened or clicked an email. Use this query for jobs with fewer than 500,000 subscribers. For larger jobs, use intermediate tables.

## Before You Begin

To use this example, you need a working knowledge of SQL. You can copy and paste the code samples, but you must configure them for your setup.

## Create a Target Data Extension

In Contact Builder or Email Studio, create a standard data extension with these properties and fields. This data extension is the destination for your query's data output.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension Name</td><td class="slds-cell-wrap" style="vertical-align:top;">JobNoClickNoOpen</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">JobNoClickNoOpen</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note If you create the data extension in Email Studio, the Nullable column replaces the Required column. If a field isn’t required, select **Nullable**. If a field is required, don’t select Nullable.

     
| Primary Key | Name | Data Type | Required | Length | Default Value |
| --- | --- | --- | --- | --- | --- |
|   | SubscriberKey | Text | X | 254 |   |
|   | JobID | Number | X |   |   |
|   | BatchID | Number |   |   |   |
|   | SendDate | Date |   |   |   |

## Create a Query Activity

In Automation Studio, create an SQL query with these properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Query Name</td><td class="slds-cell-wrap" style="vertical-align:top;">JobNoClickNoOpen</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">JobNoClickNoOpen</td></tr></tbody></table>

## Sample Query

Copy and paste this query.

```
SELECT DISTINCT s.subscriberkey,
                s.jobid,
                s.batchid,
                s.eventdate AS SendDate
FROM   [_sent] AS s
       LEFT JOIN [_open] AS o
              ON s.jobid = o.jobid
                 AND s.listid = o.listid
                 AND s.batchid = o.batchid
                 AND s.subscriberid = o.subscriberid
                 AND o.isunique = 1
       LEFT JOIN [_click] c
              ON s.jobid = c.jobid
                 AND s.listid = c.listid
                 AND s.batchid = c.batchid
                 AND s.subscriberid = c.subscriberid
                 AND c.isunique = 1
WHERE  ( o.subscriberid IS NULL
         AND c.subscriberid IS NULL )
       AND s.jobid = MY_JOB_ID
```

## Finalize the Query Activity

On the last line, replace `MY_JOB_ID` with the ID of your job.

Link the query to the target data extension.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">JobClickNoOpen</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Overwrite</td></tr></tbody></table>

Save your query activity, and then create and activate an automation that uses the activity.

## Query Variation: Capture Multiple Jobs

To capture multiple jobs that collectively have fewer than 500,000 subscribers, replace the last line of the query with this code. Then replace the placeholders with the job IDs.

```
AND s.jobid IN (MY_JOB_ID_1,MY_JOB_ID_2)
```

## Query Variation: Find Only Subscribers Who Didn’t Click

To find only subscribers who didn’t click the email, use this code.

```
SELECT DISTINCT s.subscriberkey,
                s.jobid,
                s.batchid,
                s.eventdate AS SendDate
FROM   [_sent] AS s
       LEFT JOIN [_click] c
              ON s.jobid = c.jobid
                 AND s.listid = c.listid
                 AND s.batchid = c.batchid
                 AND s.subscriberid = c.subscriberid
                 AND c.isunique = 1
WHERE  c.subscriberid IS NULL
       AND s.jobid = MY_JOB_ID
```

## Query Variation: Find Only Subscribers Who Didn’t Open

To find only subscribers who didn’t open the email, use this code.

```
SELECT DISTINCT s.subscriberkey,
                s.jobid,
                s.batchid,
                s.eventdate AS SendDate
FROM   [_sent] AS s
       LEFT JOIN [_open] o
              ON s.jobid = o.jobid
                 AND s.listid = o.listid
                 AND s.batchid = o.batchid
                 AND s.subscriberid = o.subscriberid
                 AND o.isunique = 1
WHERE  o.subscriberid IS NULL
       AND s.jobid = MY_JOB_ID
```

## Query Variation: Find All Subscribers

To find all subscribers regardless of opens or clicks, add fields for OpenDate and ClickDate to the target data extension. Then use this sample code.

```
SELECT DISTINCT s.subscriberkey,
                s.jobid,
                s.batchid,
                o.eventdate AS OpenDate,
                s.eventdate AS SendDate,
                c.eventdate AS ClickDate
FROM   [_sent] AS s
       LEFT JOIN [_open] AS o
              ON s.jobid = o.jobid
                 AND s.listid = o.listid
                 AND s.batchid = o.batchid
                 AND s.subscriberid = o.subscriberid
                 AND o.isunique = 1
       LEFT JOIN [_click] AS c
              ON s.jobid = c.jobid
                 AND s.listid = c.listid
                 AND s.batchid = c.batchid
                 AND s.subscriberid = c.subscriberid
                 AND c.isunique = 1
WHERE  s.jobid = MY_JOB_ID
```

#### See Also

- [Create a Data Extension in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&type=5&language=en_US)
- [Create a Data Extension in Email Studio (Enhanced)](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_extension.htm&type=5&language=en_US)
- [Build a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_the_sql_query_activity.htm&release=264.0.0&type=5 "In Automation Studio, build a SQL query activity that retrieves the data that you’re interested in, and then add it to an automation.")
- [Optimizing a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_optimize_the_query_activity.htm&release=264.0.0&type=5 "SQL query activities time out after 30 minutes. You can prevent timeouts and failures by optimizing your SQL query activities. If your query consistently runs longer than 10 minutes, we recommend using a different tool, such as Salesforce Customer Data Platform, to transform your data.")
- [Subscribers](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscribers.htm&type=5&language=en_US)