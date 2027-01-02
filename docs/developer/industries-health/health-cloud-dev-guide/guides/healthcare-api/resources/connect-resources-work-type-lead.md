---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eab7f73bee464a76b62e19912d69ec0f7871edbe58a2de6ceaed5437660256d2
title: Work Type Lead Time (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-work-type-lead.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-work-type-lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec41bdb722d43f387065e7a93b3ad2d31c6cb66930ef5a7c239bb728691add61
products:
  - Life Sciences
---

# Work Type Lead Time (POST)

Get a list of work types and their associated lead times that are optimized across regions for a specific advanced therapy.

An advanced therapy process (work procedure) comprises several stages (work types), steps, and tasks, each of which has its own completion time or lead time. For example, the zunotous disease therapy has multiple stages, such as, Apheresis, Manufacturing, and Infusion, each of which consists of discrete steps. Apheresis has a lead time of two days, following which the manufacturing stage begins. This API helps to automate and streamline the advanced therapy management process by getting the optimized work type lead times across various regions.

## Resource


```nolang
/connect/health/advanced-therapy-management/worktype-leadtime
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/advanced-therapy-management/worktype-leadtime
```

## Available Version

60.0

## HTTP Methods

POST

## JSON example


```nolang
{
   "contextId":"0Wwxx0000000DWjCAM",
   "workProcedureId":"0zjSG00000000PpYAI",
   "priority":5
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of a program enrollee, an account, or opportunity.|Optional|60.0|
|`priority`|Integer|Number between one and ten indicating the priority associated with a country or service territory. This field is useful when you want to override the lead time based on a country or service territory.|Optional|60.0|
|`workProcedureId`|String|Advanced therapy ID.|Required|60.0|

## Response Body for POST

[Work Type Lead Time Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-work-type-lead-time-output.md)

