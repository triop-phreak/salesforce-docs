---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca63f339da749889f3918b966e4879d3388766a0801f2ba7749633dda682a229
title: Cancel a Deployment in Progress Using REST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-rest-deploy-cancel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-rest-deploy-cancel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: affe630228c385107da4422d373bd52142e6ef1659a868cf229f3b755e4b80d6
products:
  - Salesforce Platform
---

# Cancel a Deployment in Progress Using REST

You can request a cancellation of a deployment that's already in progress. Make the cancellation request by patching the status of an ongoing `deployRequest`. The cancellation is processed asynchronously. For API versions 65.0 and higher, deployments with a status of `Finalizing Deploy`, can't be cancelled. For API versions below 65.0, attempts to cancel a deployment may fail if the deployment has started committing data. Alternatively, it's possible that the cancellation will succeed, but data from the deployment is also committed.

**URI**

`https://host/services/data/vXX.0/metadata/deployRequest/DEPLOY_REQUEST_ID`

**Formats**

JSON

**HTTP Method**

PATCH

**Authentication**

`Authorization: Bearer token`

## Request Body: Request Deployment Cancellation

The JSON request body for a deployment cancellation includes a PATCH to the status of the original `deployRequest`.



```nolang

    {
     "deployResult":
           {
           "status" : "Canceling"
           }
    }

```

## Response Body: Request Deployment Cancellation

Because the cancellation request is processed asynchronously, the status shown in the response body can be either `Canceling` or `Canceled`.



```nolang

    {
      	"id" : "0Afxx00000000lWCAQ"
      	"url" : “https://host/services/data/vXX.0/metadata/deployRequest/0Afxx00000000lWCAQ",
       "deployResult":
             {
             "checkOnly" : "false",
             "ignoreWarnings" : "false",
             "rollbackOnError" : "false",
             "status : "Canceling",  // or Canceled
             "numberComponentsDeployed" : "10",
             "numberComponentsTotal" : "1032",
             "numberComponentErrors" : "0",
             "numberTestsCompleted" : "45",
             "numberTestsTotal" : "135",
             "numberTestErrors" : "0",
             "details" :  {
                "componentFailures" : [],
                "componentSuccesses" : [],
                      "retrieveResult" : null,
                      "runTestResults” : {
                         "numRun" : 0,
                         "successes" : [ … ],
                         "failures" : []
                 	   	}
                },

                "createdDate" : "2017-10-10T08:22Z",
                "startDate" : "2017-10-10T08:22Z",
                "lastModifiedDate" : "2017-10-10T08:44Z",
                "completedDate" : "2017-10-10T08:44Z",
                "errorStatusCode" : null,
                "errorMessage" : null,
                "stateDetail" : "Processing Type: Apex Component",
                "createdBy" : "005xx0000001Sv1m",
                "createdByName" : "steve stevens",
                "canceledBy" : null,
                "canceledByName" : null,
                "isRunTestsEnabled" : null
                }
       }

```

When an HTTP status code of `202` (Accepted) is returned, your cancellation request is in progress or successful.
