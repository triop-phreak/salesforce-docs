---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 345bc3c0fe7d23f2aed4ed7776945908f7f888bbaf35d59335614c802cd8e5d7
title: Elastic Limits for Asynchronous Apex Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/limits/apex-limits-elastic-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-limits-elastic-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ba5ad3194d9ae4b3ab9e78f9d6d1ea8edd331673f536753894de2783f1ab8a0
products:
  - Salesforce Platform
---

# Elastic Limits for Asynchronous Apex Jobs

To help avoid disruptions to your workflow, turn on elastic limits for asynchronous Apex jobs. The setting supports throttled processing of asynchronous jobs above the standard rolling 24-hour limit, which prevents execution failures and limit exceptions if your org reaches or exceeds this limit.

## Elastic Limits Overview

If you turn on the “Use elastic limits for asynchronous Apex jobs” setting, you can enqueue Queueable Apex, Batch Apex, Scheduled Apex, and future methods up to an increased elastic asynchronous job limit. This elastic limit is the org’s rolling 24-hour asynchronous job limit plus either the org’s licensed rolling 24-hour asynchronous job limit (defined as 250,000 jobs or 200 times the number of applicable user licenses, whichever is greater) or 2 million jobs, whichever is less.

In other words, the `DailyAsyncApexElasticExecutions` limit is calculated according to this formula:



```nolang
// DailyAsyncApexElasticExecutions limit calculation (pseudocode)
 DailyAsyncApexElasticExecutions = DailyAsyncApexExecutions + min(licensed DailyAsyncApexExecutions, 2000000)
```

For example, if an org’s licensed rolling 24-hour asynchronous job limit is 250,000, then the org’s elastic limit is 500,000 jobs (250,000 + 250,000). However, if an org’s licensed rolling 24-hour asynchronous job limit is 12 million, then the org’s elastic limit is 14 million jobs (12 million + 2 million).

**note:** This elastic limit calculation applies only to production orgs. Nonproduction orgs don’t have extra elastic capacity above the standard 24-hour rolling asynchronous Apex job limit. Elastic limits apply to nonproduction orgs for testing purposes only. See the Test Elastic Limits in Nonproduction Orgs section.

If an org reaches both the rolling 24-hour asynchronous Apex job limit and the elastic asynchronous job limit, exceptions are thrown for enqueued jobs that exceed the elastic limit.

If the number of asynchronous Apex jobs processed over a rolling 24-hour period exceeds the standard limit, Salesforce processes any additional enqueued asynchronous jobs at a throttled rate. For Batch Apex, Salesforce limits new jobs to one active job at a time and slows the processing of in-flight jobs. Processing resumes the regular, non-throttled concurrency rate only after the number of executed asynchronous jobs in the past 24 hours falls below the rolling 24-hour asynchronous job limit. Scheduled jobs are exempt from throttling, as Scheduled jobs are already bound by [Apex Scheduler limits](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-scheduler.md#apex-scheduler-limits).

## Turn on Elastic Limits

To turn on elastic limits for asynchronous Apex:

1.  In Setup, in the Quick Find box, enter `Apex Settings`, and then select **Apex Settings**.
2.  Select **Use elastic limits for asynchronous Apex jobs**.
3.  Save your changes.

To view your org’s elastic asynchronous job limit, hover over the tooltip next to the setting. If the setting is turned off, the tooltip shows the standard asynchronous job limit instead. Alternatively, you can check the org’s asynchronous job limits by using the [`OrgLimits`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_OrgLimits.htm) class. See the Monitor Asynchronous Job Usage section.

## Test Elastic Limits in Nonproduction Orgs

To test elastic processing before enabling it in production, lower the standard rolling 24-hour asynchronous Apex job limit in a nonproduction org, such as a sandbox, Developer Edition org, or scratch org. Reducing this limit forces the org into elastic processing sooner, so you can test elastic asynchronous job behavior in a safe environment.

To override the asynchronous job limit:

1.  In Setup, in the Quick Find box, enter `Apex Settings`, and then select **Apex Settings**.
2.  Turn on **Use elastic limits for asynchronous Apex jobs**.
3.  Set **Asynchronous Apex job limit override for nonproduction orgs** to a value lower than your licensed 24-hour asynchronous Apex job limit.
4.  Save your changes.

This override value can’t exceed your licensed limit, and leaving the field empty causes the org to default to its licensed limit. Alternatively, you can configure this value by using the [`ApexSettings`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_apexsettings.htm) Metadata API type.

The override applies whether or not elastic limits are enabled. To observe elastic behavior, you must turn on the elastic limits setting and set an override that’s lower than your org's 24-hour licensed limit. When elastic limits are enabled, the elastic limit is twice the override value or the org’s licensed 24-hour asynchronous Apex job limit, whichever is lower. For example, if the licensed limit is 250,000 jobs and the override is 250 jobs, the elastic limit is 500 jobs. Conversely, if you leave the override field empty, the limit remains at 250,000 jobs, triggering standard limit exceptions rather than testing elastic behavior.

## Monitor Asynchronous Job Usage

To check your asynchronous job usage against the standard and elastic limits, see the Apex Jobs page in Setup. A banner shows these details.

- Whether the Elastic Limits feature is enabled
- The standard asynchronous Apex job limit per rolling 24-hour period
- The elastic limit per rolling 24-hour period, if enabled
- The number of asynchronous Apex jobs enqueued in the rolling 24-hour period
- The number of asynchronous Apex jobs processed in the rolling 24-hour period
- Whether jobs are currently processing at a throttled rate

You can also use these methods on the [`OrgLimits`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_OrgLimits.htm) class to check asynchronous job usage.



```apex
// Map of OrgLimit instances
Map<String,System.OrgLimit> limitsMap = OrgLimits.getMap();

// Standard Async Apex Limit Methods
System.OrgLimit asyncApexDailyLimit = limitsMap.get('DailyAsyncApexExecutions');
System.debug('Limit Name: ' + asyncApexDailyLimit.getName());

// The total async jobs enqueued in the past 24 hours.
// Gives the same value as asyncApexElasticLimit.getValue()
System.debug('Usage Value: ' + asyncApexDailyLimit.getValue());

// The standard async job limit
 System.debug('Maximum Limit: ' + asyncApexDailyLimit.getLimit());

// -------------------------------------------------

// Elastic Limit Methods
System.OrgLimit asyncApexElasticLimit = limitsMap.get('DailyAsyncApexElasticExecutions');
System.debug('Limit Name: ' + asyncApexElasticLimit.getName());

// The total async jobs enqueued in the past 24 hours.
// Gives the same value as the asyncApexDailyLimit.getValue()
System.debug('Usage Value: ' + asyncApexElasticLimit.getValue());

// The sum of the standard limit and the additional jobs allowed up to the elastic limit
System.debug('Maximum Limit: ' + asyncApexElasticLimit.getLimit());

// ---------------------------------------------------

// Asynchronous Executions Processed
System.OrgLimit asyncApexProcessed = limitsMap.get('DailyAsyncApexProcessed');
System.debug('Limit Name: ' + asyncApexProcessed.getName());

// The total async jobs processed in the past 24 hours
System.debug('Usage Value: ' + asyncApexProcessed.getValue());

// The maximum async jobs that can be processed in a 24-hour period
// before elastic execution throttling is applied.
System.debug('Maximum Limit: ' + asyncApexProcessed.getLimit());


```

For example, let’s say an org has a standard rolling 24-hour limit of 400,000 jobs. It enqueues 700,000 Batch jobs at one time. Assuming that 450,000 of 700,000 enqueued jobs have been processed within the past 24 hours, here are the org’s `System.OrgLimits` values.



```apex
// Example Org Limits for Async Jobs

// Standard Limit Methods
Limit Name: DailyAsyncApexExecutions
Usage Value: 700000
Maximum Limit: 400000

// Elastic Limit Methods
Limit Name: DailyAsyncApexElasticExecutions
Usage Value: 700000
Maximum Limit: 800000

// Asynchronous Executions Processed
Limit Name: DailyAsyncApexProcessed
Usage Value: 450000
Maximum Limit: 400000
```

When you use the `OrgLimits` class, keep these considerations in mind.

- If the “Use elastic limits for asynchronous Apex jobs” setting isn’t enabled, the `OrgLimits.getMap()` method doesn’t return a `DailyAsyncApexElasticExecutions` key-value pair.
- The `getValue()` method for `DailyAsyncApexExecutions` and `DailyAsyncApexElasticExecutions` returns the total number of asynchronous jobs _enqueued_ over the last 24 hours, not the number _processed_. Because asynchronous jobs are throttled only when actual executions exceed the rolling 24-hour limit, the enqueued jobs count may surpass the rolling 24-hour limit when asynchronous jobs are still being processed at the regular concurrency rate.
