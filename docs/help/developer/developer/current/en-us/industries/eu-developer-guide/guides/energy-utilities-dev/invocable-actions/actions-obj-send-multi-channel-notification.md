---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e17b7d9cfe756a0c2821f944faa1ccf01961d045088ba8c00f27610d3fddd37
title: Send Multi-Channel Notification Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-send-multi-channel-notification.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-send-multi-channel-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9defe40e2b4eeaa6df036d781ddfa851bca69a4ca77529b038a98daea0591fcd
products:
  - Energy and Utilities
---

# Send Multi-Channel Notification Action

Send notifications through multiple channels, including in-app notifications and Slack, to specified recipients with customizable content.

This action is available in API version 60.0 and later.

## Special Access Rules

The Send Multi-Channel Notification action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. Sending notifications through Slack requires a configured Slack integration.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/sendMultiChannelNotification`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recipientIds`|string[]|Required.<br/> IDs of the users who receive the notification.|
|`recordId`|string|Required.<br/> ID of the record that provides context for the notification.|
|`notificationType`|string|Required.<br/> Identifier for the notification type.|
|`headerLabel`|string|Required.<br/> Header text shown in the notification.|
|`bodyLabel`|string|Required.<br/> Body text shown in the notification.|
|`targetPageReference`|string|Optional.<br/> Page reference to navigate to when the notification is selected.|
|`targetPageReferenceLabel`|string|Optional.<br/> Label for the navigation link.|
|`icon`|string|Optional.<br/> Icon name shown with the notification.|
|`imagePath`|string|Optional.<br/> Path to an image shown with the notification.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`status`|string|Result of the notification send operation. Value is `SUCCESS` or `FAIL`.|

## Example

- POST

    - : This sample request is for the Send Multi-Channel Notification action.

      
      ```nolang
      {
        "inputs": [
          {
            "recipientIds": ["005xx000001SwZbAAK", "005xx000001SwZcAAK"],
            "recordId": "0INxx0000004CmqAAE",
            "notificationType": "ProgramApplicationApproved",
            "headerLabel": "Application Approved!",
            "bodyLabel": "Your solar rebate application has been approved.",
            "targetPageReference": "IndividualApplication__c",
            "icon": "standard:approval"
          }
        ]
      }
      ```

      This sample response is for the Send Multi-Channel Notification action.

      
      ```nolang
      [
        {
          "actionName": "sendMultiChannelNotification",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "status": "SUCCESS"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

