---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 828e0f32d286d296d8f589b1b03c5d3f1e26f79c994a8a9dead49d3284529bbd
title: Abort a Job Chain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-abort-job-chain.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a19da5d5d883d274978825d20b9a7917ea135c7a2a210dbbddc78832e7ad4fca
products:
  - Consumer Goods
---

# Abort a Job Chain

Stops the running job chain worker for a sales org.

Use this feature when a job chain is stuck or when a large number of jobs was scheduled by mistake. A job chain is a set of processing jobs that depend on each other. CG Cloud Processing Services runs job chains outside Salesforce. A job chain worker picks up the jobs and runs them in order. Aborting a job chain ends the job chain worker.

Aborting takes two steps. First, get the job identifier of the running job chain worker. Then, delete the job by its identifier.

Both steps use the global `<namespace>.OffPlatformCallout` class. Pass the sales org to the constructor. The sales org is required. For more information about the effect of the sales org, see [Abort Behavior](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-behavior.md).

## Step 1. Get the Job Identifier

This request returns the job identifier of the running job chain worker.

**Resource**


```nolang
JOBCHAINWORKER_ABORT_GET_JOB_ID
```

**Available version**

68.0

**Apex Request Example**


```apex
String endpointName = 'JOBCHAINWORKER_ABORT_GET_JOB_ID';
String salesOrg = '9999';
<namespace>.OffPlatformCallout request = new <namespace>.OffPlatformCallout(endpointName, salesOrg);
// This request has no path variables and no request body.
<namespace>.OffplatformCalloutResponse response = request.execute(
    <namespace>.TransactionHandler.getTransactionIdentifier(),
    null,
    null
);
if (response.status != 200) {
    // A 404 status means that no job chain worker can be aborted.
    return;
}
Map<String, Object> body = (Map<String, Object>) JSON.deserializeUntyped(response.result);
String k8sJobId = (String) body.get('k8sJobId');
```

The response body contains the `k8sJobId`, `jobState`, and `launchId` fields. Use the value of `k8sJobId` in step 2.

## Step 2. Abort the Job

This request deletes the job and ends the job chain worker.

The resource path contains the `:k8sjobid` variable. To set its value, pass a map to `execute()`. The map key must be `k8sjobid`, with the same spelling and case. If the key does not match, the variable is not replaced and the request fails.

**Resource**


```nolang
JOBCHAINWORKER_ABORT_DELETE_JOB
```

**Available version**

68.0

**Apex Request Example**


```apex
String endpointName = 'JOBCHAINWORKER_ABORT_DELETE_JOB';
String salesOrg = '9999';
String k8sJobId = 'JOB_ID_FROM_STEP_1';
<namespace>.OffPlatformCallout request = new <namespace>.OffPlatformCallout(endpointName, salesOrg);
<namespace>.OffplatformCalloutResponse response = request.execute(
    <namespace>.TransactionHandler.getTransactionIdentifier(),
    new Map<String, String>{ 'k8sjobid' => k8sJobId },
    null
);
if (response.status != 200) {
    // A 404 status means that the job no longer exists.
    return;
}
```

The response body contains the `message`, `k8sJobId`, and `abortedAt` fields.

The response object has the following properties.

-   `status` is an `Integer` that holds the HTTP status code.
-   `result` is a `String` that holds the response body.
-   `message` is a `String` that holds the status message.

-   **[Abort Behavior](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-behavior.md)**  


    Understand what an abort stops and what it leaves unchanged.

-   **[Abort Endpoint Configuration](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-endpoints.md)**  


    Review the endpoint records that route the abort requests.

-   **[Troubleshoot an Abort](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-troubleshooting.md)**  


    Learn why an abort request can fail and how to check that a job chain stopped.

-   **[Update Batch Run Status Records After an Abort](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-update-status.md)**  


    Change the state of Batch Run Status records that stay in the Running state after an abort.


