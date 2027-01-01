---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b10031a1c49c372bf4e86f3410ba733e5f31c1701dfb8770e091dce5ecd856ae
title: Batch Jobs for Consent Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8630f006b1779133ab6b84f32099d32bf1a9da7f8b9bfcfbccaaa6b75b86b4a
description: When account and territory mapping is changed, Consent Management batch jobs help in aligning the sharing records for Communication Subscription Consent and Communication Subscription Compliance Snapshot objects.
products:
  - Life Sciences
release: "264"
---
# Batch Jobs for Consent Management

When account and territory mapping is changed, Consent Management batch jobs help in aligning the sharing records for Communication Subscription Consent and Communication Subscription Compliance Snapshot objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Available Batch Jobs

- CommSubscriptionConsentShareMgmtBatch: Realigns sharing for Communication Subscription Consent records.
- CommSubConsentCmplSnpshtShareMgmtBatch: Realigns sharing for Communication Subscription Compliance Snapshot records.

To share consent and compliance snapshot records with field users, we recommend turning on Account-Based Sharing instead of using these batch jobs and the related [trigger handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_trigger_handlers.htm&release=264.0.0&type=5 "Use trigger handlers to help automate common consent management processes."). To turn it on, see [Get Org Ready](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").

## Run and Schedule a Batch Job

To make sure that new sharing records stay aligned with the latest account and territory changes, use this Apex code snippet in the Developer Console. See [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.").

```java

// Create Map of Input Parameters
Map<String, Object> paramMap = new Map<String, Object>{
'batchName' => 'CommSubscriptionConsentShareMgmtBatch', // mandatory field
'territoryName' => 'California', // optional field
'batchSize' => '200' // optional field , default is 200
};
// Call
Boolean result = (Boolean)(lsc4ce.LifeScienceApi.getInstance(lsc4ce.LifeScienceApi.Command.ConsentBatchJob).execute(paramMap));
System.debug('Result: ' + result);
```

To schedule a batch job, create a scheduled flow based on your business needs. See [Schedule a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_schedule_batch_flow.htm&language=en_US).

#### See Also

- [_Salesforce Help:_ Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch.htm)