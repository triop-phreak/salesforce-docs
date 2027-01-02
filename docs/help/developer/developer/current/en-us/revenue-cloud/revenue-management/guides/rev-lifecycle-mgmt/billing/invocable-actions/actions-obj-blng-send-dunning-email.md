---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8830ee71b885c78d357d04dbdee934d506a54c25c5febe91df89e53610071d74
title: Send Dunning Email Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-blng-send-dunning-email.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-blng-send-dunning-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8414d7739c51439dc04dfa4ce0e04d29e0d38214af04325fe25ea326255db9b0
products:
  - Revenue Cloud
---

# Send Dunning Email Action

Run an orchestration that sends dunning process emails for collection plans to recover overdue revenue and notify customers about amounts still due.

Specify the collection plan for the dunning emails. Optionally, specify the email template by name or by ID. The action triggers an orchestration that sends dunning process emails for a collection plan based on your configured timeline.

This action is available in API version 67.0 and later.

## Special Access Rules

The Send Dunning Email action is available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/blngSendDunningEmail`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`collection​PlanId`|string|Required. ID of the collection plan record for dunning emails.|
|`emailTemplate​NameOrId`|string|Email template name or ID to use for the reminder email. If not specified, the default email template is used.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isDunning​EmailSent`|boolean|Indicates whether the dunning email related to the collection plan was sent (`true`) or not (`false`).|
|`additional​Information`|string|Additional information to be passed on with the response.|

## Example

**POST**

This sample request is for the Send Dunning Email action.


```nolang
{
  "inputs": [
    {
      "collectionPlanId": "0PLxxxxxxxxxxxxxxx",
      "emailTemplateNameOrId": "Dunning_Reminder_Template"
    }
  ]
}
```

This sample response is for the Send Dunning Email action.


```nolang
[
  {
    "actionName": "blngSendDunningEmail",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "isDunningEmailSent": true,
      "additionalInformation": null
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

