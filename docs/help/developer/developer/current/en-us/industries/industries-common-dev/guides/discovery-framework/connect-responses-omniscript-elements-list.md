---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a186a7d7778633d3947c1063a017804d71a79488f45353c2d9eccd796d71d6c
title: Omniscript Elements List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-omniscript-elements-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omniscript-elements-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28ccf7137e036be636ee7f5d6d7a52fdc856fbee94be3cf2a94562c19c10083f
products:
  - Industry Solutions
---

# Omniscript Elements List

Output representation of the details of the Omniscript elements.

## JSON Example



```nolang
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
```

## Properties

| Property Name                   | Type                                                                             | Description                                               | Filter Group and Version | Available Version |
| ------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------ | ----------------- |
| `custom​Type​Details`           | [Custom Type Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-custom-type-details.md)[]                | Custom type details for the Omniscript element.           | Small, 60.0              | 60.0              |
| `description`                   | String                                                                           | Description of the Omniscript element.                    | Small, 60.0              | 60.0              |
| `designer​Customization​Type`   | String                                                                           | The customization type of the Omniscript element.         | Small, 60.0              | 60.0              |
| `discovery​Framework​UsageType` | String                                                                           | Discovery framework usage type of the Omniscript element. | Small, 60.0              | 60.0              |
| `elements`                      | [Omniscript Elements List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omniscript-elements-list.md)[]      | Elements within the Omniscript element.                   | Small, 60.0              | 60.0              |
| `level`                         | String                                                                           | Level of the Omniscript element.                          | Small, 60.0              | 60.0              |
| `name`                          | String                                                                           | Name of the Omniscript element.                           | Small, 60.0              | 60.0              |
| `omniProcess​Version​Number`    | String                                                                           | OmniProcess version number of the Omniscript element.     | Small, 60.0              | 60.0              |
| `parent​Element​Name`           | String                                                                           | Parent element name of the Omniscript element.            | Small, 60.0              | 60.0              |
| `parent​Element​Type`           | String                                                                           | Parent element type of the Omniscript element.            | Small, 60.0              | 60.0              |
| `property​Set​Config`           | [OS Element Property Set](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-os-element-property-set-output.md)[] | Property set configuration of the Omniscript element.     | Small, 60.0              | 60.0              |
| `sequence​Number`               | String                                                                           | Sequence number of the Omniscript element.                | Small, 60.0              | 60.0              |
| `type`                          | String                                                                           | Type of the Omniscript element.                           | Small, 60.0              | 60.0              |
