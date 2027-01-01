---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14aebe5e9b369d595af7befadee5ecd88b30f216250b113a3b1fcdb1983f4257
title: "Query: Journey Builder Sends in Last 24 Hours"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_query_journey_builder_sends_in_last_24_hours.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_query_journey_builder_sends_in_last_24_hours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30f9a61ca62be916d3792183f05ba750070161957b2e50778971478d244d415e
description: Find subscribers who were sent an email from a journey in Journey Builder within the last 24 hours. Or, modify this query to find opens, clicks, bounces, complaints, or unsubscribes for an email from Journey Builder during a specific time frame.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Query: Journey Builder Sends in Last 24 Hours

Find subscribers who were sent an email from a journey in Journey Builder within the last 24 hours. Or, modify this query to find opens, clicks, bounces, complaints, or unsubscribes for an email from Journey Builder during a specific time frame.

## Before You Begin

To use this example, you need a working knowledge of SQL. You can copy and paste the code samples, but you must configure them for your setup.

## Create a Target Data Extension

In Contact Builder or Email Studio, create a standard data extension with these properties and fields. This data extension is the destination for your query's data output.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">JourneySends24Hours</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">JourneySends24Hours</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note If you create the data extension in Email Studio, the Nullable column replaces the Required column. If a field isn’t required, select **Nullable**. If a field is required, don’t select Nullable.

     
| Primary Key | Name | Data Type | Required | Length | Default Value |
| --- | --- | --- | --- | --- | --- |
|   | JourneyName | Text | X | 100 |   |
|   | VersionNumber | Number | X |   |   |
|   | EmailName | Text | X | 100 |   |
|   | SendTime | Date | X |   |   |
|   | EmailAddress | EmailAddress | X | 254 |   |
|   | ContactKey | Text | X | 254 |   |
| X | ContactID | Number | X |   |   |
| X | JobID | Number | X |   |   |
| X | ListID | Number | X |   |   |
| X | BatchID | Number | X |   |   |

## Create a Query Activity

In Automation Studio, create an SQL query with these properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Query Name</td><td class="slds-cell-wrap" style="vertical-align:top;">JourneySends24Hours</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Key</td><td class="slds-cell-wrap" style="vertical-align:top;">JourneySends24Hours</td></tr></tbody></table>

## Sample Query

Copy and paste this query.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       s.eventdate      AS SendTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       s.subscriberid   AS ContactID,
       s.jobid,
       s.listid,
       s.batchid
FROM   [_sent] AS s
       INNER JOIN [_journeyactivity] AS ja
               ON s.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON s.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
AND s.eventdate > Dateadd(hour, -24, Getdate())        
AND j.journeyname = MY_JOURNEY_NAME
```

## Finalize the Query Activity

Customize the query. Use the line numbers in Automation Studio to identify which lines to modify.

- On the last line, replace `MY_JOURNEY_NAME` with the name of your journey.
- If you’re querying from the child business unit of an Enterprise 2.0 account, modify line 16 to add the `ent.` prefix.
    - Original: `INNER JOIN [_subscribers] AS su`
    - Modified: `INNER JOIN ent.[subscribers] AS su`

Link the query to the target data extension.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Target Data Extension</td><td class="slds-cell-wrap" style="vertical-align:top;">JourneySends24Hours</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Overwrite</td></tr></tbody></table>

Save your query activity, and then create and activate an automation that uses the activity.

## Query Variation: Capture Sends for All Journeys

To capture sends for all journeys, remove the last line from the query.

```
AND j.journeyname = 'MY_JOURNEY_NAME'
```

## Query Variation: Capture a Different Time Frame

To capture data for a different time frame, use any number of hours or days up to 180 days. For example, we modified line 19 in this query to retrieve 7 days of data.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       s.eventdate      AS SendTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       s.subscriberid   AS ContactID,
       s.jobid,
       s.listid,
       s.batchid
FROM   [_sent] AS s
       INNER JOIN [_journeyactivity] AS ja
               ON s.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON s.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
  AND s.eventdate > Dateadd(day, -7, Getdate())        
  AND j.journeyname = MY_JOURNEY_NAME
```

To pull a specific range, such as all activity from yesterday, use this code.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       s.eventdate      AS SendTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       s.subscriberid   AS ContactID,
       s.jobid,
       s.listid,
       s.batchid
FROM   [_sent] AS s
       INNER JOIN [_journeyactivity] AS ja
               ON s.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON s.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
       AND j.journeyname = MY_JOURNEY_NAME
       AND s.eventdate BETWEEN Cast(Dateadd(day, -1, Getdate()) AS DATE) AND
                               Cast(
                               Getdate() AS DATE)
```

Depending on how much data you’re retrieving, a query spanning more than 30 days can time out and fail. If your query times out, try a shorter time frame.

## Query Variation: Capture Opens

To capture opens instead of sends, use this code. You must also add a field for OpenTime to your target data extension.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       o.eventdate      AS OpenTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       o.subscriberid   AS ContactID,
       o.jobid,
       o.listid,
       o.batchid
FROM   [_open] AS o
       INNER JOIN [_journeyactivity] AS ja
               ON o.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON o.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
       AND o.eventdate > Dateadd(hour, -24, Getdate()) 
       AND j.journeyname = MY_JOURNEY_NAME
```

## Query Variation: Capture Clicks

To capture clicks instead of sends, use this code. You must also add a field for ClickTime to your target data extension.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       c.eventdate      AS ClickTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       c.subscriberid   AS ContactID,
       c.jobid,
       c.listid,
       c.batchid
FROM   [_click] AS c
       INNER JOIN [_journeyactivity] AS ja
               ON c.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON c.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
       AND c.eventdate > Dateadd(hour, -24, Getdate()) 
       AND j.journeyname = MY_JOURNEY_NAME
```

## Query Variation: Capture Bounces

To capture bounces instead of sends, use this code. You must also add a field for BounceTime to your target data extension.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       b.eventdate      AS BounceTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       b.subscriberid   AS ContactID,
       b.jobid,
       b.listid,
       b.batchid
FROM   [_bounce] AS b
       INNER JOIN [_journeyactivity] AS ja
               ON b.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON b.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
       AND b.eventdate > Dateadd(hour, -24, Getdate()) 
       AND j.journeyname = MY_JOURNEY_NAME
```

## Query Variation: Capture Complaints

To capture complaints instead of sends, use this code. You must also add a field for ComplaintTime to your target data extension.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       c.eventdate      AS ComplaintTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       c.subscriberid   AS ContactID,
       c.jobid,
       c.listid,
       c.batchid
FROM   [_complaint] AS c
       JOIN [_sent] AS s
         ON c.jobid = s.jobid
            AND c.listid = s.listid
            AND c.batchid = s.batchid
            AND c.subscriberid = s.subscriberid
       INNER JOIN [_journeyactivity] AS ja
               ON s.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON c.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
       AND c.eventdate > Dateadd(hour, -24, Getdate()) 
       AND j.journeyname = MY_JOURNEY_NAME
```

## Query Variation: Capture Unsubscribes

To capture unsubscribes instead of sends, use this code. You must also add a field for UnsubscribeTime to your target data extension.

```
SELECT j.journeyname,
       j.versionnumber,
       ja.activityname  AS EmailName,
       u.eventdate      AS UnsubscribeTime,
       su.emailaddress,
       su.subscriberkey AS ContactKey,
       u.subscriberid   AS ContactID,
       u.jobid,
       u.listid,
       u.batchid
FROM   [_unsubscribe] AS u
       JOIN [_sent] AS s
         ON u.jobid = s.jobid
            AND u.listid = s.listid
            AND u.batchid = s.batchid
            AND u.subscriberid = s.subscriberid
       INNER JOIN [_journeyactivity] AS ja
               ON s.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
       INNER JOIN [_journey] AS j
               ON ja.versionid = j.versionid
       INNER JOIN [_subscribers] AS su
               ON u.subscriberid = su.subscriberid
WHERE  ja.activitytype IN ( EMAIL, EMAILV2 )
       AND u.eventdate > Dateadd(hour, -24, Getdate()) 
       AND j.journeyname = MY_JOURNEY_NAME
```

#### See Also

- [Create a Data Extension in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&type=5&language=en_US)
- [Create a Data Extension in Email Studio (Enhanced)](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_extension.htm&type=5&language=en_US)
- [Build a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_the_sql_query_activity.htm&release=264.0.0&type=5 "In Automation Studio, build a SQL query activity that retrieves the data that you’re interested in, and then add it to an automation.")
- [Optimizing a SQL Query Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_optimize_the_query_activity.htm&release=264.0.0&type=5 "SQL query activities time out after 30 minutes. You can prevent timeouts and failures by optimizing your SQL query activities. If your query consistently runs longer than 10 minutes, we recommend using a different tool, such as Salesforce Customer Data Platform, to transform your data.")
- [SQL Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_as_sql_reference.htm&release=264.0.0&type=5 "Get SQL query information for Automation Studio’s SQL Query activity at a glance.")