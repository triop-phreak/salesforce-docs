---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 297ef0603614c227d13a826aecadf1243b69a8316e68cf8c5bc66653a67a0114
title: Check the Status of Your Deployment Using REST Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-rest-deploy-checkstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-rest-deploy-checkstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1a09ea2cac92b75a4df0a8d3aaa5cb0cb88c2c9908736872fadb64e2e59060d
products:
  - Salesforce Platform
---

# Check the Status of Your Deployment Using REST Resources

Check the status of your deployment by using passing the deployment request ID in the URL The response body is similar to that returned by the original deployment request, but it includes information about the deployment in progress.

**URI**

`https://host/services/data/vXX.0/metadata/deployRequest/DEPLOY_REQUEST_ID`

To include more details in the response, use:

`https://host/services/data/vXX.0/metadata/deployRequest/DEPLOY_REQUEST_ID?includeDetails=true`

**Formats**

JSON

**HTTP Method**

GET

**Authentication**

`Authorization: Bearer token`

## Response Body: Deploy Metadata

The following example shows the response when `?includeDetails=true` is added as a query to the GET request.



```nolang

    {
	       "id" : "0Afxx00000000lWCAQ"
	       "url" : "https://host/services/data/vXX.0/metadata/deployRequest/0Afxx00000000lWCAQ?includeDetails=true",
        "deployResult" :
            {
            "checkOnly" : "false",
            "ignoreWarnings" : "false",
            "rollbackOnError" : "false",

            "status : "InProgress",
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
                    "runTestResults" : {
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
            "createdByName" : "stephanie stevens",
            "canceledBy" : null,
            "canceledByName" : null,
            "isRunTestsEnabled" : null
            }

       "deployOptions": {
             "allowMissingFiles" : false,
             "autoUpdatePackage" : false,
             "checkOnly" : true,
             "ignoreWarnings" : false,
             "performRetrieve" : false,
             "purgeOnDelete" : false,
             "rollbackOnError" : false,
             "runTests" : null,
             "singlePackage" : true,
             "testLevel" : "RunAllTestsInOrg"
             }
     }

```

Expect an HTTP status code of `200` (OK) to be returned.
