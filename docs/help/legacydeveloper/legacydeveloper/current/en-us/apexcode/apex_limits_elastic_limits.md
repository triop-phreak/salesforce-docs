---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2003c433d34f02730ace2f845fa940bc2d7fc2bb6a83f4fe2fde33bbccc5344f
title: Elastic Limits for Asynchronous Apex Jobs (Beta)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_limits_elastic_limits.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_elastic_limits.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b35d3838f58f57539b6354fc68c47d86b3b84a64969dc3638aa845c0205efe9
description: To help avoid disruptions to your workflow, turn on elastic limits for asynchronous Apex jobs (beta). The setting supports throttled processing of asynchronous jobs above the standard rolling 24-hour limit, which prevents execution failures and limit exceptions if your org reaches or exceeds this limit.
---
# Elastic Limits for Asynchronous Apex Jobs (Beta)

To help avoid disruptions to your workflow, turn on elastic limits for asynchronous Apex jobs (beta). The setting supports throttled processing of asynchronous jobs above the standard rolling 24-hour limit, which prevents execution failures and limit exceptions if your org reaches or exceeds this limit.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note_important.png)

#### Important

Elastic Limits for Asynchronous Apex Jobs is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

## Elastic Limits Overview

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note_important.png)

#### Important

Elastic limits for asynchronous Apex jobs (beta) applies to Batch Apex, Queueable Apex, and future methods. Scheduled jobs remain capped at the rolling 24-hour asynchronous job limit.

If you turn on the “Use elastic limits for asynchronous Apex jobs (Beta)” setting, you can enqueue Queueable Apex, Batch Apex, and future methods up to an increased elastic asynchronous job limit. This elastic limit is the org’s rolling 24-hour asynchronous job limit plus either the org’s licensed rolling 24-hour asynchronous job limit (defined as 250,000 jobs or 200 times the number of applicable user licenses, whichever is greater) or 2 million jobs, whichever is less.

In other words, the DailyAsyncApexElasticExecutions limit is calculated according to this formula:

// DailyAsyncApexElasticExecutions limit calculation (pseudocode)
 DailyAsyncApexElasticExecutions = DailyAsyncApexExecutions + min(licensed DailyAsyncApexExecutions, 2000000)

For example, if an org’s licensed rolling 24-hour asynchronous job limit is 250,000, then the org’s elastic limit is 500,000 jobs (250,000 + 250,000). However, if an org’s licensed rolling 24-hour asynchronous job limit is 12 million, then the org’s elastic limit is 14 million jobs (12 million + 2 million).

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note.png)

#### Note

This elastic limit calculation applies only to production orgs. Nonproduction orgs don’t have extra elastic capacity above the standard 24-hour rolling asynchronous Apex job limit. Elastic limits apply to nonproduction orgs for testing purposes only. See the Test Elastic Limits in Nonproduction Orgs section.

If an org reaches both the rolling 24-hour asynchronous Apex job limit and the elastic asynchronous job limit, exceptions are thrown for enqueued jobs that exceed the elastic limit.

If the number of asynchronous Apex jobs processed over a rolling 24-hour period exceeds the daily limit, Salesforce processes any additional enqueued asynchronous jobs at a throttled rate. For Batch Apex, Salesforce limits new jobs to one active job at a time and slows the processing of in-flight jobs. Processing resumes the regular, non-throttled concurrency rate only after the number of executed asynchronous jobs in the past 24 hours falls below the rolling 24-hour asynchronous job limit.

## Turn on Elastic Limits

To turn on elastic limits for asynchronous Apex:

1. In Setup, in the Quick Find box, enter Apex Settings, and then select **Apex Settings**.
2. Select **Use elastic limits for asynchronous Apex jobs (Beta)**.
3. Save your changes.

To view your org’s elastic asynchronous job limit, hover over the tooltip next to the setting. If the setting is turned off, the tooltip shows the standard asynchronous job limit instead. Alternatively, you can check the org’s asynchronous job limits by using the [OrgLimits](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_class_System_OrgLimits.htm) class. See the Monitor Asynchronous Job Usage section.

## Test Elastic Limits in Nonproduction Orgs

To test elastic processing before enabling it in production, lower the standard rolling 24-hour asynchronous Apex job limit in a nonproduction org, such as a sandbox, Developer Edition org, or scratch org. Reducing this limit forces the org into elastic processing sooner, so you can test elastic asynchronous job behavior in a safe environment.

To override the asynchronous job limit:

1. In Setup, in the Quick Find box, enter Apex Settings, and then select **Apex Settings**.
2. Turn on **Use elastic limits for asynchronous Apex jobs (Beta)**.
3. Set **Asynchronous Apex job limit override for nonproduction orgs** to a value lower than your licensed 24-hour asynchronous Apex job limit.
4. Save your changes.

This override value can’t exceed your licensed limit, and leaving the field empty causes the org to default to its licensed limit. Alternatively, you can configure this value by using the [ApexSettings](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_apexsettings.htm "HTML (New Window)") Metadata API type.

The override applies whether or not elastic limits are enabled. To observe elastic behavior, you must turn on the elastic limits setting and set an override that’s lower than your org's 24-hour licensed limit. When elastic limits are enabled, the elastic limit is twice the override value or the org’s licensed 24-hour asynchronous Apex job limit, whichever is lower. For example, if the licensed limit is 250,000 jobs and the override is 250 jobs, the elastic limit is 500 jobs. Conversely, if you leave the override field empty, the limit remains at 250,000 jobs, triggering standard limit exceptions rather than testing elastic behavior.

## Monitor Asynchronous Job Usage

To check your asynchronous job usage against the standard and elastic limits, see the Apex Jobs page in Setup. A banner shows the number of asynchronous jobs processed in the past 24 hours, along with the org’s standard and elastic limits. It also indicates whether asynchronous processing is being throttled.

![The Percent of Asynchronous Apex Used banner on the Apex Jobs page when the org reaches its licensed daily limit.](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/dev_guides/apex/images/apex_elastic_async_limits_overage_dev_doc.png)

You can also use these methods on the [OrgLimits](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_class_System_OrgLimits.htm) class to check asynchronous job usage.

// Map of OrgLimit instances
Map<String,System.OrgLimit> limitsMap = OrgLimits.getMap();

// Daily Limit Methods
System.OrgLimit asyncApexDailyLimit = limitsMap.get('DailyAsyncApexExecutions');
System.debug('Limit Name: ' + asyncApexDailyLimit.getName());

// The total async jobs enqueued in the past 24 hours.
// Gives the same value as asyncApexElasticLimit.getValue()
System.debug('Usage Value: ' + asyncApexDailyLimit.getValue());

// The daily async job limit 
 System.debug('Maximum Limit: ' + asyncApexDailyLimit.getLimit());

// -------------------------------------------------

// Elastic Limit Methods
System.OrgLimit asyncApexElasticLimit = limitsMap.get('DailyAsyncApexElasticExecutions');
System.debug('Limit Name: ' + asyncApexElasticLimit.getName());

// The total async jobs enqueued in the past 24 hours. 
// Gives the same value as the asyncApexDailyLimit.getValue() 
System.debug('Usage Value: ' + asyncApexElasticLimit.getValue()); 

// The sum of the daily limit and the additional jobs allowed up to the elastic limit
System.debug('Maximum Limit: ' + asyncApexElasticLimit.getLimit()); 

For example, let’s say an org’s rolling 24-hour limit is 400,000 asynchronous jobs, and it enqueues 700,000 asynchronous jobs within a 24-hour period. Here’s the org’s DailyAsyncApexExecutions and DailyAsyncApexElasticExecutions OrgLimits instance values.

// Example Org Limits for Async Jobs

// Daily Limit Methods
Limit Name: DailyAsyncApexExecutions
Usage Value: 700000
Maximum Limit: 400000

// Elastic Limit Methods
Limit Name: DailyAsyncApexElasticExecutions
Usage Value: 700000
Maximum Limit: 800000

When you use the OrgLimits class, keep these considerations in mind.

- If the “Use elastic limits for asynchronous Apex jobs (Beta)” setting isn’t enabled, the OrgLimits.getMap() method doesn’t return a DailyAsyncApexElasticExecutions key-value pair.
- The getValue() method returns the total number of asynchronous jobs _enqueued_ over the last 24 hours, not the number _executed_. Because asynchronous jobs are throttled only when actual executions exceed the rolling 24-hour limit, the enqueued jobs count may surpass the rolling 24-hour limit when asynchronous jobs are still being processed at the regular concurrency rate.