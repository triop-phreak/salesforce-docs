---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abc2ffc4d0354b719eca64106a4bb6ebf7c365d269f7bc84ef9fe5f6019b9da7
title: Commit Job Scheduling Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-commit-job-sch-transaction.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-commit-job-sch-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1490a42352d834dee03a7e68d0ab81472a0e33a5b95c12a01474c4ff7c3a33b2
products:
  - Consumer Goods
---

# Commit Job Scheduling Transaction

Explicitly commit an open scheduling transaction for a job in a job chain.

## Resource


```nolang
COMMIT_JOB_SCHEDULING_TRANSACTION
```

## Available version

55.0

## Request Parameters

|Name|Type|Description|Required or Optional|
|----|----|-----------|--------------------|
|`jobChain`|String|ID of the job chain record.|Required|
|`jobId`|String|ID of the job record for which scheduling transaction is to be started.|Required|

## Apex Request Example


```apex
// name of the salesorg for which the job should be scheduled
String salesOrg = '0001';
<namespace>.JobSchedulingCommitCallout callout = new <namespace>.JobSchedulingCommitCallout(salesOrg);
// Log Transaction Id
String txId = <namespace>.TransactionHandler.getTransactionIdentifier();
// Job object
<namespace>.Job job = new <namespace>.Job();
job.JobChainName = 'TPM_Calculation_Chain_<timestamp>';
job.JobName = 'PromotionCalculation';
<namespace>.OffplatformCalloutResponse response = callout.execute(txId, job);
if (response.status != 200) {
   // Handle error
}
```

