---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efaf6e3f05b5837987789f41cf95fb0eece2456270de65c29b5573c1d04961f5
title: Troubleshoot an Abort
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-abort-job-chain-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 153621930c73e12263e3acc196b874b4f0a974bb7276dd80de5ee175f8ddcac7
products:
  - Consumer Goods
---

# Troubleshoot an Abort

Learn why an abort request can fail and how to check that a job chain stopped.

## Step 1 Returns 404

You can abort a job chain worker only while it is starting or running. If the worker is stopping or already stopped, there is nothing to abort. Step 1 then returns the status `404`.

Step 1 returns these fields.

|Field|Description|
|-----|-----------|
|`k8sJobId`|The Kubernetes job identifier of the job chain worker. Pass this value to step 2.|
|`jobState`|The state of the job chain worker.|
|`launchId`|The identifier that the system assigned when the job chain worker started.|

## Step 2 Returns 404

The job no longer exists. It might have ended after you ran step 1.

## Step 2 Fails Without a Clear Error

Check that the key in the map you pass to `execute()` is exactly `k8sjobid`. If the spelling or case differs, the path variable is not replaced.

## Check That a Job Chain Stopped

A running job chain worker updates the `Last_Update_Date__c` field of its Batch Run Status records about once a minute. After an abort, these records keep their last `Batch_State__c` value, but `Last_Update_Date__c` stops changing.

If a record shows `Running` and its `Last_Update_Date__c` has not changed for much longer than a minute, the system is no longer processing it. When you schedule new work, a new worker starts and the records update again.

