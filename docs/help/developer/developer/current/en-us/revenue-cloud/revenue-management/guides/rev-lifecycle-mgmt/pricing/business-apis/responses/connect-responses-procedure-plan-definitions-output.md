---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e62866208cc4c3951612b219009b3b0895c22ebf1a6cd8b0a145a71ccb45d410
title: Procedure Plan Definitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-definitions-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-definitions-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55d84004d96635a8cdb9941dc834cf412b0a71d764b76f6186b11e9f72f475a1
products:
  - Revenue Cloud
---

# Procedure Plan Definitions

Output representation of the details of procedure plan definitions.

## JSON Example


```nolang
{
            "isSuccess": true,
            "procedurePlanDefinitions": [
                {
                    "description": "test description",
                    "developerName": "sample_test",
                    "name": "sample_test",
                    "primaryObject": "Account",
                    "procedurePlanDefinitionVersions": [
                        {
                            "active": false,
                            "developerName": "sample_test",
                            "effectiveFrom": "2024-07-09T00:00:00.000Z",
                            "contextDefinition": "SalesTransactionContext__stdctx",
                            "procedurePlanSections": [],
                            "rank": 1,
                            "readContextMapping": "ProductDiscoveryContextMapping",
                            "recordId": "1CvZ60000008OIaKAM",
                            "success": true
                        }
                    ],
                    "recordId": "1FNZ60000004CAHOA2",
                    "success": true
                },
                {
                    "developerName": "PriceAdjustmentSchedule",
                    "name": "PriceAdjustmentSchedule",
                    "primaryObject": "PriceAdjustmentSchedule",
                    "procedurePlanDefinitionVersions": [
                        {
                            "active": false,
                            "developerName": "PriceAdjustmentSchedule",
                            "effectiveFrom": "2024-07-10T00:00:00.000Z",
                            "contextDefinition": "SalesTransactionContext__stdctx",
                            "procedurePlanSections": [],
                            "rank": 1,
                            "recordId": "1CvZ6000000CaRbKAK",
                            "success": true
                        }
                    ],
                    "recordId": "1FNZ6000000CaSAOA0",
                    "success": true
                }
                ]
            }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Procedure Plan Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 62.0|62.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|
|`procedure​PlanDefinitions`|[Procedure Plan Definition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-definition-output.md)[]|Details of a single procedure plan definition.|Small, 62.0|62.0|

