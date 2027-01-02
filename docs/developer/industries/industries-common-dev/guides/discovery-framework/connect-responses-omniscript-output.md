---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a02c00fbd4a4e04085412042a8446ba523be7863eea192b103d6f5f28c165ed4
title: Omniscript Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-omniscript-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omniscript-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bfa944fd7c351fac7c6399491bb46c60d59a39b368ff3b7d209b8314e33c4bc
products:
  - Industry Solutions
---

# Omniscript Output

Output representation of the details of the Omniscript.

## JSON Example



```nolang
{
  "DiscoveryFrameworkUsageType": "Default",
  "DesignerCustomizationType": "Discovery Framework",
  "VersionNumber": 1,
  "Type": "DiscoveryFramework",
  "Language": "English",
  "IsActive": false,
  "Description": null,
  "Name": "Dispute",
  "elements": [
    {
      "DiscoveryFrameworkUsageType": "Default",
      "DesignerCustomizationType": "Discovery Framework",
      "Type": "Step",
      "PropertySetConfig": {
        "label": "Card Details",
        "show": null,
        "conditionType": "Hide if False"
      },
      "ParentElementType": null,
      "ParentElementName": null,
      "SequenceNumber": 0,
      "OmniProcessVersionNumber": 1,
      "Level": 0,
      "Description": null,
      "Name": "Step1",
      "elements": [
        {
          "DiscoveryFrameworkUsageType": "Default",
          "DesignerCustomizationType": "Discovery Framework",
          "Type": "Radio",
          "PropertySetConfig": {
            "label": "Was the card in your possession at the time of the disputed transactions?",
            "defaultValue": null,
            "help": false,
            "helpText": "",
            "options": [
              {
                "name": "Yes",
                "developerName": "Yes",
                "value": "Yes",
                "setAll": false
              },
              {
                "name": "No",
                "developerName": "No",
                "value": "No",
                "setAll": false
              }
            ],
            "show": null,
            "conditionType": "Hide if False"
          },
          "ParentElementType": "Step",
          "ParentElementName": "Step1",
          "SequenceNumber": 0,
          "OmniProcessVersionNumber": 1,
          "Level": 1,
          "Description": null,
          "Name": "FSC_DM_v1_CardRelatedQ1",
          "elements": [],
          "customTypeDetails" : {
            "discoveryFramework": {
                "questionText": "Was the card in your possession at the time of the disputed transactions?"
            }
          }
        },
        {
          "DiscoveryFrameworkUsageType": "Default",
          "DesignerCustomizationType": "Discovery Framework",
          "Type": "Radio",
          "PropertySetConfig": {
            "label": "Was the card lost or stolen at the time of the disputed transactions?",
            "defaultValue": null,
            "help": false,
            "helpText": "",
            "options": [
              {
                "name": "Yes",
                "developerName": "Yes",
                "value": "Yes",
                "setAll": false
              },
              {
                "name": "No",
                "developerName": "No",
                "value": "No",
                "setAll": false
              }
            ],
            "show": {
              "group": {
                "operator": "AND",
                "rules": [
                  {
                    "data": "Yes",
                    "condition": "=",
                    "field": "FSC_DM_v1_CardRelatedQ1"
                  }
                ]
              }
            },
            "conditionType": "Hide if False"
          },
          "ParentElementType": "Step",
          "ParentElementName": "Step1",
          "SequenceNumber": 1,
          "OmniProcessVersionNumber": 1,
          "Level": 1,
          "Description": null,
          "Name": "FSC_DM_v1_CardRelatedQ2",
          "elements": [],
          "customTypeDetails" : {
            "discoveryFramework": {
                "questionText": "Was the card lost or stolen at the time of the disputed transactions?"
            }
          }
        },
        {
          "DiscoveryFrameworkUsageType": "Default",
          "DesignerCustomizationType": "Discovery Framework",
          "Type": "Radio",
          "PropertySetConfig": {
            "label": "Did you provide your card details on any unfamiliar or suspicious websites?",
            "defaultValue": null,
            "help": false,
            "helpText": "",
            "options": [
              {
                "name": "Yes",
                "developerName": "Yes",
                "value": "Yes",
                "setAll": false
              },
              {
                "name": "No",
                "developerName": "No",
                "value": "No",
                "setAll": false
              }
            ],
            "show": null,
            "conditionType": "Hide if False"
          },
          "ParentElementType": "Step",
          "ParentElementName": "Step1",
          "SequenceNumber": 2,
          "OmniProcessVersionNumber": 1,
          "Level": 1,
          "Description": null,
          "Name": "FSC_DM_v1_FraudRelatedQ4",
          "elements": [],
          "customTypeDetails" : {
            "discoveryFramework": {
                "questionText": "Did you provide your card details on any unfamiliar or suspicious websites?"
            }
          }
        }
      ]
    },
    {
      "DiscoveryFrameworkUsageType": "Default",
      "DesignerCustomizationType": "Discovery Framework",
      "Type": "Step",
      "PropertySetConfig": {
        "label": "Additional Details",
        "show": null,
        "conditionType": "Hide if False"
      },
      "ParentElementType": null,
      "ParentElementName": null,
      "SequenceNumber": 2,
      "OmniProcessVersionNumber": 1,
      "Level": 0,
      "Description": null,
      "Name": "Step2",
      "elements": [
        {
          "DiscoveryFrameworkUsageType": "Default",
          "DesignerCustomizationType": "Discovery Framework",
          "Type": "Text Area",
          "PropertySetConfig": {
            "label": "Can you provide more details about the transaction",
            "defaultValue": null,
            "help": false,
            "helpText": "",
            "show": null,
            "conditionType": "Hide if False"
          },
          "ParentElementType": "Step",
          "ParentElementName": "Step2",
          "SequenceNumber": 2,
          "OmniProcessVersionNumber": 1,
          "Level": 1,
          "Description": null,
          "Name": "FSC_DM_v1_AdditionalQ2",
          "elements": [],
          "customTypeDetails" : {
            "discoveryFramework": {
                "questionText": "Can you provide more details about the transaction"
            }
          }
        }
      ]
    }
  ]
}
```

## Properties

| Property Name                   | Type                                                                        | Description                                                                 | Filter Group and Version | Available Version |
| ------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `additionalAttributes`          | [additionalAttributes Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-additional-attributes.md)[] | Additional attributes of the Omniscript.                                    | Small, 63.0              | 63.0              |
| `description`                   | String                                                                      | Description of the Omniscript.                                              | Small, 60.0              | 60.0              |
| `designer​Customization​Type`   | String                                                                      | Custom type of the Omniscript.                                              | Small, 60.0              | 60.0              |
| `discovery​FrameworkUsage​Type` | String                                                                      | Usage type of the Omniscript.                                               | Small, 60.0              | 60.0              |
| `elements`                      | [Omniscript Elements List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omniscript-elements-list.md)[] | Element node of the Omniscript.                                             | Small, 60.0              | 60.0              |
| `isActive`                      | Boolean                                                                     | Indicates if the Omniscript assessment is active `(true)` or not `(false)`. | Small, 60.0              | 60.0              |
| `language`                      | String                                                                      | Language of the Omniscript.                                                 | Small, 60.0              | 60.0              |
| `lastModifiedDate`              | String                                                                      | Date when the Omniscript was modified.                                      | Small, 60.0              | 60.0              |
| `name`                          | String                                                                      | Name of the Omniscript.                                                     | Small, 60.0              | 60.0              |
| `omniprocessId`                 | String                                                                      | ID of the Omniscript associated with the assessment record.                 | Small, 60.0              | 60.0              |
| `subType`                       | String                                                                      | Subtype of the Omniscript.                                                  | Small, 60.0              | 60.0              |
| `type`                          | String                                                                      | Type of the Omniscript.                                                     | Small, 60.0              | 60.0              |
| `version​Number`                | String                                                                      | Version of the Omniscript.                                                  | Small, 60.0              | 60.0              |
| `uniqueName`                    | String                                                                      | Unique name for the Omniscript.                                             | Small, 60.0              | 60.0              |
