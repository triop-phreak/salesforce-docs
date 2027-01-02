---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e65be28569aa0da36cbae5e7d0ff269080bf1700f012952286e19d743e2b8707
title: Suspend Billing Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-blng-svc-suspend-billing.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-blng-svc-suspend-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 954f7d570712197950b633cbb73e143258d7ecd4b23b929f29b470b2680b1f89
products:
  - Revenue Cloud
---

# Suspend Billing Action

Suspend or resume the billing of an account to handle billing disputes.

Specify the account ID and a date when billing must be suspended. Optionally, specify the date when billing must be resumed. The action suspends billing for the account from the suspension date and, if provided, resumes billing on the resumption date.

This action is available in API version 66.0 and later.

## Special Access Rules

The Suspend Billing Action is available in Enterprise, Developer, and Unlimited Editions where Dispute Management is enabled in Billing.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/blngSvcSuspendBilling`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|string|ID of the account for which billing must be suspended.|
|`resumptionDate`|date|Date when the billing must be resumed.|
|`suspensionDate`|date|Date when the billing must be suspended.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`additional​Information`|string|Any additional information to be included in the response.|
|`isSuccess`|boolean|Indicates whether the billing related to the specified account was suspended (`true`) or not (`false`). The default value is `false`.|

## Example

**POST**

This sample request is for the Suspend Billing action.


```nolang
{
  "inputs": [
    {
      "accountId": "001xx000003GYexAAG",
      "suspensionDate": "2025-03-01",
      "resumptionDate": "2025-03-15"
    }
  ]
}
```

This sample response is for the Suspend Billing action.


```nolang
[
  {
    "actionName": "blngSvcSuspendBilling",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "isSuccess": true,
      "additionalInformation": "{\"status\":\"Billing suspended successfully\"}"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

