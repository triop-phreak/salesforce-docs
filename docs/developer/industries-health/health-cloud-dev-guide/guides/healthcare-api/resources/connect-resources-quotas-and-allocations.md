---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95eaa95e80cb19f2f2fb7ad5515cdd8d73b91d2d0b966ddf8cc78712e18662a7
title: Quotas and Allocations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-quotas-and-allocations.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-quotas-and-allocations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5adde107359e9c30c7881de189d31ca1ec37b3846eb902384b7d4b71815674b1
products:
  - Health
---

# Quotas and Allocations

Find available slots and manage quotas for therapies (Work Procedures) at various stages (Work Types) across multiple treatment centers.

See [Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_overview.htm&type=5) in

*Salesforce Help*

for details on quotas, allocations and slot management.

## Resource


```nolang
/connect/health/advanced-therapy-management/quotas-and-allocations
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/advanced-therapy-management/quotas-and-allocations
```

## Available Version

60.0

## HTTP Method

POST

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

## Response Body for POST

[Quotas and Allocations](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-quota-availability.md)

