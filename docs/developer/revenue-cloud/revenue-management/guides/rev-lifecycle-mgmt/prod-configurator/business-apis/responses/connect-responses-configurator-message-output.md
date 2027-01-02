---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42c1fd99c81314a74eced24436e010f14ac2648a3b4844f526be95d0f83300b3
title: Configurator Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configurator-message-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ce8df9b9d19b1b822e31a5cf74eff19ef50994dcdb8caa0dacc9bba6e944fe2
products:
  - Revenue Cloud
---

# Configurator Message

Output representation of the messages of a product configurator.

## JSON Example


```nolang
{
  "messages": {
    "0Q0xx0000004CDsCAM": [
      {
        "message": "This is a quote with warranty",
        "messageType": "Info",
        "category": "ConfigurationRules",
        "primaryRecordId": "0Q0xx0000004CDsCAM"
      },
      {
        "message": "It is a group 1C9xx0000004CCGCA2",
        "messageType": "Warning",
        "category": "ConfigurationRules",
        "primaryRecordId": "0Q0xx0000004CDsCAM",
        "groupByValue": "1C9xx0000004CCGCA2"
      },
      {
        "message": "We're in group virtual bundle",
        "messageType": "Warning",
        "category": "ConfigurationRules",
        "primaryRecordId": "0Q0xx0000004CDsCAM",
        "groupByValue": "1C9xx0000004CCGCA2"
      },
      {
        "message": "It is a group 1C9xx0000004CCOCA2",
        "messageType": "Warning",
        "category": "ConfigurationRules",
        "primaryRecordId": "0Q0xx0000004CDsCAM",
        "groupByValue": "1C9xx0000004CCOCA2"
      },
      {
        "message": "We're in group virtual bundle",
        "messageType": "Warning",
        "category": "ConfigurationRules",
        "primaryRecordId": "0Q0xx0000004CDsCAM",
        "groupByValue": "1C9xx0000004CCOCA2"
      }
    ],
    "stiId-Laptop1": [
      {
        "message": "Only laptop",
        "messageType": "Info",
        "category": "ConfigurationRules",
        "primaryRecordId": "0Q0xx0000004CDsCAM",
        "relatedRecordId": "stiId-Laptop1"
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Category or type of the error message. Valid values are `ArcResolutionService`, `ArcValidationService`, `BundleValidation`, `ConfigurationRules`, or `Pricing`.|Small, 60.0|60.0|
|`group​ByValue`|String|Specifies the value from Constraint Modeling Language rule action details.|Small, 67.0|67.0|
|`message`|String|Message that contains the error details.|Small, 60.0|60.0|
|`message​Type`|String|Type of error message. Valid values are `Error`, `Info`, or `Warning`.|Small, 60.0|60.0|
|`primary​RecordId`|String|Primary record ID that contains the error.|Small, 60.0|60.0|
|`related​RecordId`|String|Related record ID for the error, if any.|Small, 60.0|60.0|

