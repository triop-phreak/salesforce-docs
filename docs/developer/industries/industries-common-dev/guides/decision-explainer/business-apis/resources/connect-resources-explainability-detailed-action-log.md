---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2950b91728c1ba66c4834955e9bc3820d795a619fabd46bd353e738beb0efbb6
title: Explainability Detailed Action Log (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/decision-explainer/business-apis/resources/connect-resources-explainability-detailed-action-log.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-explainability-detailed-action-log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b2e8bb7a5e9901dfbe928c5e369789fe3be9cd2b5f77a98695ab7e384c5e3d2
products:
  - Industry Solutions
---

# Explainability Detailed Action Log (GET)

Retrieve detailed action logs and combine log segments to generate a consolidated explainability action log.

## Resource



```nolang
/connect/decision-explainer/detailed-action-log
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/decision-explainer/detailed-action-log?actionContextCode=001xx000003GYiCAAW&applicationType=0&applicationSubType=BREDES&processType=BREDES&actionLogDateTime=2024-03-06T05:09:32.000Z&uniqueIdentifier=f89eff41-94ed-4fe7-9b72-f6df2bb5f4aa
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name       | Type   | Description                                                                                                         | Required or Optional | Available Version |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `actionContextCode`  | String | Record ID within the context of the associated application's action that can be used to retrieve the action log     | Required             | 61.0              |
| `actionLogDateTime`  | String | Date and time when the explainability action log records are to be returned Date format - yyyy-MM-ddTHH:mm:ss.SSSZ. | Required             | 61.0              |
| `applicationSubType` | String | Subtype of the associated application for which the explainability log is generated.                                | Required             | 61.0              |
| `applicationType`    | String | Name of the application for which the explainability service is run.                                                | Required             | 61.0              |
| `processType`        | String | Type of business process associated with the explainability action.                                                 | Required             | 61.0              |
| `uniqueIdentifier`   | String | A unique ID that's associated with a specific explainability action log.                                            | Required             | 61.0              |

## Response Body for GET

[Explainability Detailed Action Log Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-explainability-detailed-action-log-detail.md)
