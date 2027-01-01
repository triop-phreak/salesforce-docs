---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93756938e194468d4a988cca45911bcc37be66c2ddad1e11b5a764e25980b20f
title: "Query: Top Bounces for a Job"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_query_find_top_bounces_for_a_job_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_query_find_top_bounces_for_a_job_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b625f19c13d72b778be0d0ee091ca83caec6fb9a1cc18214671e6c61c12199ab
description: Find the top bounces by percentage for a specific job. Use this query for jobs with fewer than 5,000,000 subscribers.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Query: Top Bounces for a Job

Find the top bounces by percentage for a specific job. Use this query for jobs with fewer than 5,000,000 subscribers.

## Before You Begin

To use this example, you need a working knowledge of SQL. You can copy and paste the code samples, but you must configure them for your setup.

## Create a Data Extension to Store Send Domain Data

In Contact Builder or Email Studio, create a standard data extension with these properties and fields. This data extension and its corresponding query collect raw send data to use later.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">SendingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">SendingDomains</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note If you create the data extension in Email Studio, the Nullable column replaces the Required column. If a field isn’t required, select **Nullable**. If a field is required, don’t select Nullable.

     
| Primary Key | Name | Data Type | Required | Length | Default Value |
| --- | --- | --- | --- | --- | --- |
|   | JobID | Number | X |   |   |
|   | SendCount | Number |   |   |   |
|   | Domain | Text | X | 100 |   |

## Create a Data Extension to Store Bounce Data

Create a standard data extension with these properties and fields. This data extension and its corresponding query collect raw bounce data to use later.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">BouncingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">BouncingDomains</td></tr></tbody></table>

Fields      
| Primary Key | Name | Data Type | Required | Length | Default Value |
| --- | --- | --- | --- | --- | --- |
|   | JobID | Number | X |   |   |
|   | SendCount | Number |   |   |   |
|   | Domain | Text | X | 100 |   |

## Create a Target Data Extension to Combine Bounce Data

Create a standard data extension with these properties and fields. This data extension and its corresponding query combine the previously collected data to find the top bouncing domains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">TopBouncingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">TopBouncingDomains</td></tr></tbody></table>

Fields      
| Primary Key | Name | Data Type | Required | Length | Default Value |
| --- | --- | --- | --- | --- | --- |
|   | JobID | Number | X |   |   |
|   | Domain | Text | X | 100 |   |
|   | SendCount | Number |   |   |   |
|   | BounceCount | Number |   |   |   |
|   | BouncePercent | Text |   | 20 |   |

## Create a Query Activity for Send Domain Data

In Automation Studio, create an SQL query activity with these properties to collect raw send data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Query Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SendingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">SendingDomains</td></tr></tbody></table>

## Sample Query for Collecting Send Domain Data

Copy and paste this query.

```
SELECT s.jobid,
       s.domain,
       Count(*) AS SendCount
FROM   [_sent] AS s
WHERE  s.jobid = MY_JOB_ID
GROUP  BY s.jobid,
          s.domain
```

On line 5, replace `MY_JOB_ID` with the ID of your job.

Link the query to the data extension that stores domain data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">SendingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Update Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Overwrite</td></tr></tbody></table>

## Create a Query Activity to Collect Bounce Data

Create an SQL query activity with these properties to collect raw bounce data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Query Name</td><td class="slds-cell-wrap" style="vertical-align:top;">BouncingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">BouncingDomains</td></tr></tbody></table>

## Sample Query for Collecting Bounce Data

Copy and paste this query.

```
SELECT b.jobid,
       b.domain,
       Count(*) AS BounceCount
FROM   [_bounce] b
WHERE  b.jobid = MY_JOB_ID
GROUP  BY b.jobid,
          b.domain
```

On line 5, replace `MY_JOB_ID` with the ID of your job. Use the same JobID from the previous query.

Link the query to the data extension that stores bounce data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">BouncingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Overwrite</td></tr></tbody></table>

## Create a Query Activity to Combine Bounce Data

Create an SQL query activity with these properties. This query combines the previously collected data and finds the top 25 bouncing domains where send count > 100 and bounce count > 2.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Query Name</td><td class="slds-cell-wrap" style="vertical-align:top;">TopBouncingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">TopBouncingDomains</td></tr></tbody></table>

## Sample Query for Combining Bounce Data

Copy and paste this query.

```
SELECT TOP 25 s.jobid,
              s.domain,
              s.sendcount,
              b.bouncecount,
              Cast(Round(( b.bouncecount * 100.0 ) / s.sendcount, 2) AS NUMERIC(
                   5, 2)) AS
              BouncePercent
FROM   [sendingdomains] AS s
       LEFT JOIN [bouncingdomains] AS b
              ON s.jobid = b.jobid
                 AND s.domain = b.domain
WHERE  s.sendcount > 100
       AND b.bouncecount > 2
ORDER  BY bouncepercent DESC
```

Link the query to the target data extension.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">TopBouncingDomains</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Overwrite</td></tr></tbody></table>

## Query Variation: Include Domains with Low Send or Bounce Count

In the sample query, only domains where send count > 100 and bounce count > 2 are included. This limitation prevents domains with only one bounce or a low send count from populating the majority of the list.

To remove these send and bounce count restrictions, remove lines 12 and 13.

```
WHERE  s.sendcount > 100
       AND b.bouncecount > 2
```

To keep the bounce restriction and remove only the send restriction, remove `s.sendcount > 100` on line 12.

- Original: `WHERE s.sendcount > 100 AND b.bouncecount > 2`
- Modified: `WHERE b.bouncecount > 2`

To keep the send restriction and remove only the bounce restriction, remove `b.bouncecount > 2` on line 13.

- Original: `WHERE s.sendcount > 100 AND b.bouncecount > 2`
- Modified: `WHERE s.sendcount > 100`

To modify the minimum send count or bounce count, change the corresponding numbers.

#### See Also

- [Create a Data Extension in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&type=5&language=en_US)
- [Create a Data Extension in Email Studio (Enhanced)](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_extension.htm&type=5&language=en_US)
- [Build a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_the_sql_query_activity.htm&release=264.0.0&type=5 "In Automation Studio, build a SQL query activity that retrieves the data that you’re interested in, and then add it to an automation.")
- [Optimizing a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_optimize_the_query_activity.htm&release=264.0.0&type=5 "SQL query activities time out after 30 minutes. You can prevent timeouts and failures by optimizing your SQL query activities. If your query consistently runs longer than 10 minutes, we recommend using a different tool, such as Salesforce Customer Data Platform, to transform your data.")
- [SQL Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_as_sql_reference.htm&release=264.0.0&type=5 "Get SQL query information for Automation Studio’s SQL Query activity at a glance.")