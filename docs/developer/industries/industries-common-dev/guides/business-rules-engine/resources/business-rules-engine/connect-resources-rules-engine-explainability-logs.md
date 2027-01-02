---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67e8dc5a7b4bf56b9dca496129c985860d9e59658659c7bf829f9f1f172040bb
title: Explainability Logs (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-rules-engine-explainability-logs.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-rules-engine-explainability-logs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a9811b947811a412de477ceb75388cee35d21b75b3b6cfde451dbe875f90a9d
products:
  - Industry Solutions
---

# Explainability Logs (GET)

Retrieves explainability logs for expression step elements for which explanation messages are configured.

## Resource



```nolang
/connect/business-rules/explainability/logs
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect
/business-rules/explainability/logs?actionContextCode=001x0000005DmI3AAK
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name        | Type    | Description                                                                                                                                                                                   | Required or Optional | Available Version |
| --------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `action​Context​Code` | String  | The record ID within the context of the associated application's action that’s used to retrieve action logs.                                                                                  | Optional             | 56.0              |
| `application​SubType` | String  | The subtype of the associated application for which the explainability log is generated. This matches one of the valid values in the ExplainabilityActionDef . `ApplicationSubtype` field.    | Optional             | 56.0              |
| `application​Type`    | String  | The name of the application for which the explainability service is run. This matches one of the valid values in the ExplainabilityActionDef .`ApplicationType` field.                        | Optional             | 56.0              |
| `createdAfter`        | String  | A valid date time after which the explainability log records are returned.                                                                                                                    | Optional             | 56.0              |
| `createdBefore`       | String  | A valid date time before which the explainability log records are returned.                                                                                                                   | Optional             | 56.0              |
| `pageSize`            | Integer | The number of explainability log records to return. The value can range from 200 to 500.                                                                                                      | Optional             | 56.0              |
| `processType`         | String  | The process type of the associated application for which the explainability action log is generated. This matches one of the valid values in the ExplainabilityActionDef `ProcessType` field. | Optional             | 56.0              |
| `queryMore`           | String  | A string returned from the previous request, which you must pass to the next request to get the next page.                                                                                    | Optional             | 56.0              |

## Response Body for GET

[Explainability Logs](https://developer.salesforce.com/docs/industries/responses/connect-responses-explainability-logs.md)
