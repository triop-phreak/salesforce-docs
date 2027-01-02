---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc2ce3250eab18ff0e9e32b7f2038d7e296af543fa14161536bc27232f02058
title: Quotas and Allocation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-quotas-allocation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-quotas-allocation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59de54a67d30c6326c9ebdc113f6b92193aec978ab499ec2a66d29b4ac8f8fab
products:
  - Health
---

# Quotas and Allocation Input

Input representation of available slots for quotas and allocation.

## Root XML tag

`<quotasAndAllocations>`

## JSON example


```nolang

{
          "contextId": "0Wwxx000000003FCAQ",
          "endDate": "2023-12-01T02:29:59.000Z",
          "leadTimeMap": {
            "08qxx0000004CSRAA2": 2,
            "08qxx0000004CSQAA2": 30,
            "08qxx0000004CSOAA2": 3,
            "08qxx0000004CSPAA2": 2
          },
          "siteId": "0Hhxx0000004CQmCAM",
          "startDate": "2023-11-15T02:30:00.000Z",
          "workProcedureId": "0uVxx00000000G9EAI",
          "workTypeId": "08qxx0000004CSPAA2"
   }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the program enrollee, a case or an opportunity used for slot searching.|Optional|60.0|
|`endDate`|String|End date and time of slot searching.|Optional|60.0|
|`leadTimeMap`|String|Lead time map of work type to lead time.|Optional|60.0|
|`siteId`|String|Work procedure organization used for slot searching.|Optional|60.0|
|`startDate`|String|Start date and time of slot searching.|Optional|60.0|
|`workProcedureId`|String|ID of the work procedure used for searching.|Optional|60.0|
|`workTypeId`|Map\<String, Integer>|ID of the work type used for slot searching.|Optional|60.0|

