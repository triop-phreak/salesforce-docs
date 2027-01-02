---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0663db6c47cf75d74c5d048ad7f160fb2009ee6e95440dc5e5d39df62ee70325
title: Procedure Plan Definition Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-procedure-plan-definition-version-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-definition-version-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e6955965659f57b5ae380ebc8a2b89020e329e2808a130051cbd19a4cea86c3
products:
  - Revenue Cloud
---

# Procedure Plan Definition Version

Output representation of the version details of a procedure plan definition.

## JSON Example


```nolang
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
               "success": true,
               "processType": "Default"
             }
           ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`active`|Boolean|Indicates whether the procedure plan definition version is active (`true`) or not (`false`).|Small, 62.0|62.0|
|`context​Definition`|String|Context definition that’s associated with the procedure plan definition version.|Small, 62.0|62.0|
|`developer​Name`|String|Developer name of the procedure plan definition version.|Small, 62.0|62.0|
|`effectiveFrom`|String|Date and time from when the procedure plan definition version is effective.|Small, 62.0|62.0|
|`effectiveTo`|String|Date and time until when the procedure plan definition version is effective.|Small, 62.0|62.0|
|`error`|[Procedure Plan Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-generic-error.md)[]|Details of the error encountered during the processing of the API request.|Small, 62.0|62.0|
|`inheritedFrom`|String|Name of the template the procedure plan definition is extended from.|Small, 62.0|62.0|
|`procedure​PlanSections`|[Procedure Plan Section](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-procedure-plan-section-output.md)[]|List of sections of the procedure plan definition that you can organize in any order. Each section must include a procedure or a set of procedures to be executed for a specific criteria.|Small, 62.0|62.0|
|`processType`|String|Business processes that's specified that requires a procedure plan for each sObject and definition.|Small, 64.0|64.0|
|`rank`|Integer|Rank or the order of sequence to follow for the processing of the procedure plan definition version.|Small, 62.0|62.0|
|`readContext​Mapping`|String|Mapping that’s used to read data from the mapped object and populate the context definition.|Small, 62.0|62.0|
|`recordId`|String|ID of the procedure plan definition version record.|Small, 62.0|62.0|
|`saveContext​Mapping`|String|Mapping that’s used to save data from the context definition and populate the mapped object.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

