---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 894662808deb5cead80fd537916c9e29cfdc36326c874345f4e7b46a17d5616d
title: Promotion Wizards & Customization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/new-promotion-wizard-default.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/new-promotion-wizard-default.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6146bec8c584954b3872af98eefab8c99711b1610f6f9189c6079f571fd84e16
products:
  - Consumer Goods
---

# Promotion Wizards & Customization

Wizards related to promotions are implemented using Metadata Wizard and Business Object API.

When a user launches a wizard for a promotion, the MetadataWizard configuration for this user is used to display the required options in the user interface. When the user submits the wizard, the payload generated is submitted to the relevant Business Object API workflow for processing.

-   When new promotion option is selected from Trade Planning, Account Plan, or Promotion List, the NewPromotion configuration is used. When the wizard is submitted, the Create workflow is triggered through Business Object API.
-   When copy option is selected from Trade Planning or Promotion List, the CopyPromotion configuration is used. When the wizard is submitted, the Copy workflow is triggered through Business Object API.
-   When derive option is selected from Trade Planning or Promotion List, the DerivePromotion configuration is used. When the wizard is submitted, the Derive workflow is triggered through Business Object API.

## Installing and Updating Base Configuration Records

To install or update base configuration records, execute the following commands in APEX console:`cgcloud.TPMSetupData.setupMetadataWizard('<sales org>');` `cgcloud.TPMSetupData.setupBOApi('<sales org>');`

These commands create and update MetadataWizard configuration records and Business Object API configuration records to the provided values by Consumer Goods Cloud TPM for the salesorg.

## Base MetadataWizard Configurations

A few records are required for the Metadata Wizard Configurations to work as designed. These records provide a customizable configuration for multiple wizards used for managing TPM use cases. Each of these configuration is required for each sales org. They’re created by running the APEX code snippet provided in Installing and Updating Base Configuration Records.

**NewPromotion**


```nolang
{
  "size": "medium",
  "title": "{! $Label.cgcloud__NPW_NEW + ' ' + $SObjectType.cgcloud__Promotion__c.label}",
  "columns": 2,
  "components": [
    {
      "id": "promoSlogan",
      "type": "Text",
      "outputProperty": "Slogan",
      "required": true,
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Slogan__c.label }",
      "maxLength": 80,
      "defaultValue": "{! _input_.Slogan }"
    },
    {
      "id": "promoTemplate",
      "type": "Picklist",
      "required": true,
      "outputProperty": "PromotionTemplate",
      "source": {
        "class": "NewPromotionWizardCallable",
        "method": "getPromotionTemplates",
        "cache": true,
        "params": {}
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Promotion_Template__c.label }",
      "autoSelectFirstItem": true,
      "defaultValue": "{! _input_.PromotionTemplate}"
    },
    {
      "id": "promoAnchorAccount",
      "type": "Picklist",
      "active": "{! promoTemplate.AnchorType == 'Customer' }",
      "visible": "{! promoTemplate.AnchorType == 'Customer' }",
      "required": true,
      "outputProperty": "AnchorAccount",
      "source": {
        "class": "NewPromotionWizardCallable",
        "method": "getAccounts",
        "cache": true,
        "params": {
          "dateFrom": "{! promoDateFrom }",
          "dateThru": "{! promoDateThru }"
        }
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Anchor_Account__c.label }",
      "autoSelectFirstItem": true,
      "defaultValue": "{! _input_.AnchorAccount}"
    },
    {
      "id": "promoAnchorAccountSet",
      "type": "Picklist",
      "active": "{! promoTemplate.AnchorType == 'CustomerSet' }",
      "visible": "{! promoTemplate.AnchorType == 'CustomerSet' }",
      "required": true,
      "outputProperty": "AnchorAccountSet",
      "source": {
        "class": "NewPromotionWizardCallable",
        "method": "getAccountSets",
        "cache": true,
        "params": {
          "dateFrom": "{! promoDateFrom }",
          "dateThru": "{! promoDateThru }"
        }
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Anchor_Account_Set__c.label }",
      "autoSelectFirstItem": true,
      "defaultValue": "{! _input_.AnchorAccountSet }"
    },
    {
      "id": "promoNoAnchor",
      "type": "Empty",
      "visible": "{! promoTemplate.AnchorType == null }"
    },
    {
      "type": "Picklist",
      "id": "productPicklist",
      "label": "{! $SObjectType.Product2.fields.cgcloud__Criterion_3_Product__c.label }",
      "active": "{! promoTemplate.ProductDefinitionLevel == 'Promotion' }",
      "visible": "{! promoTemplate.ProductDefinitionLevel == 'Promotion' }",
      "source": {
        "class": "NewPromotionWizardCallable",
        "method": "getProducts",
        "params": {
          "level": "Brand",
          "dateFrom": "{! promoDateFrom }",
          "dateThru": "{! promoDateThru }",
          "promotionTemplate": "{! promoTemplate.Id }",
          "accountOrAccountSet": "{! if(promoTemplate.AnchorType, if(promoTemplate.AnchorType == 'CustomerSet', promoAnchorAccountSet.Id, promoAnchorAccount.Id), '') }"
        },
        "cache": true
      },
      "multiselect": true,
      "defaultValue": "{! _input_.criterion_3_product__c }",
      "outputProperty": "ProductFilter.Criteria.Brand"
    },
    {
      "id": "promoNoProduct",
      "type": "Empty",
      "visible": "{! promoTemplate.ProductDefinitionLevel != 'Promotion' }"
    },
    {
      "id": "promoDateFrom",
      "type": "Date",
      "label": "{!$SObjectType.cgcloud__Promotion__c.fields.cgcloud__Placement_Date_From__c.label}",
      "outputProperty": "DateFrom",
      "required": true,
      "defaultValue": "{! _input_.initialDate || 'today' }"
    },
    {
      "id": "promoDateThru",
      "type": "Duration",
      "referenceDate": "{! promoDateFrom }",
      "required": true,
      "label": "{! $Label.cgcloud__NPW_DURATION }",
      "outputProperty": "DateThru",
      "defaultValue": {
        "metric": "week",
        "quantity": 3
      }
    },
    {
      "id": "promoManualInputController",
      "type": "ListController",
      "label": "{! $Label.cgcloud__NPW_KPI }",
      "outputProperty": "ManualInputs",
      "maxItems": "{! promoTemplate.NumberOfPromotionKPIs }",
      "active": "{! promoTemplate.NumberOfPromotionKPIs }",
      "defaultItems": "{! promoTemplate.NumberOfPromotionKPIs }",
      "visible": "{! promoTemplate.NumberOfPromotionKPIs }",
      "itemUniqueKey": "{! promoKPI.Id }",
      "columns": 2,
      "components": [
        {
          "id": "promoKPI",
          "label": "{! $Label.cgcloud__NPW_KPI }",
          "type": "Picklist",
          "required": true,
          "source": {
            "class": "NewPromotionWizardCallable",
            "method": "getPromotionKPIs",
            "params": {
              "promoTemplate": "{! promoTemplate.Id }"
            },
            "cache": true
          },
          "outputProperty": "KPI",
          "autoSelectFirstItem": true,
          "defaultValueIndex": "{! _idx_ }"
        },
        {
          "id": "promoKPIValue",
          "label": "{! $Label.cgcloud__VALUE}",
          "type": "Number",
          "required": true,
          "outputProperty": "Value",
          "decimalPlaces": "{! promoKPI.ValueDecimalPlaces }"
        }
      ]
    },
    {
      "id": "TacticController",
      "type": "ListController",
      "label": "{! $SObjectType.cgcloud__Tactic__c.pluralLabel }",
      "outputProperty": "Tactics",
      "maxItems": 10,
      "active": "{! promoTemplate.HasTacticTemplates }",
      "visible": "{! promoTemplate.HasTacticTemplates }",
      "defaultItems": 1,
      "columns": 3,
      "components": [
        {
          "id": "tacticTemplate",
          "type": "Picklist",
          "required": true,
          "outputProperty": "TacticTemplate",
          "source": {
            "class": "NewPromotionWizardCallable",
            "method": "getTacticTemplates",
            "params": {
              "promoTemplate": "{! promoTemplate.Id }"
            },
            "cache": true
          },
          "label": "{! $SObjectType.cgcloud__Tactic__c.fields.cgcloud__Tactic_Template__c.label }",
          "defaultValueIndex": "{! _idx_ }",
          "autoSelectFirstItem": true
        },
        {
          "id": "tacticKPIValue",
          "type": "Number",
          "label": "{! tacticKPIName.Name }",
          "required": false,
          "outputProperty": "ManualInputs[0].Value",
          "visible": "{! tacticKPIName.Id }",
          "active": "{! tacticKPIValue != null || tacticKPIValue == 0 }",
          "decimalPlaces": "{! tacticKPIName.ValueDecimalPlaces }"
        },
        {
          "id": "tacticKPIName",
          "type": "Picklist",
          "label": "{! $Label.cgcloud__NPW_KPI }",
          "visible": false,
          "active": "{! tacticKPIValue != null || tacticKPIValue == 0 }",
          "source": {
            "class": "NewPromotionWizardCallable",
            "method": "getTacticKPIs",
            "params": {
              "promoTemplate": "{! promoTemplate.Id }",
              "tacticTemplate": "{! tacticTemplate.Id }"
            },
            "cache": true
          },
          "outputProperty": "ManualInputs[0].KPI",
          "autoSelectFirstItem": true
        },
        {
          "id": "tacticCompensationModel",
          "type": "Picklist",
          "required": true,
          "outputProperty": "CompensationModel",
          "source": {
            "class": "NewPromotionWizardCallable",
            "method": "getTacticCompensationModels",
            "params": {
              "tacticTemplate": "{! tacticTemplate.Id }"
            },
            "cache": true
          },
          "label": "{! $SObjectType.cgcloud__Tactic__c.fields.cgcloud__Compensation_Model__c.label }",
          "autoSelectFirstItem": true
        }
      ]
    }
  ],
  "footerLeftButtons": [
    "cancel"
  ],
  "footerRightButtons": [
    {
      "type": "saveAndCopy",
      "brand": "neutral",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE_AND_COPY }"
    },
    {
      "type": "saveAndEdit",
      "brand": "neutral",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE_AND_EDIT }"
    },
    {
      "type": "submit",
      "brand": "brand",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE }"
    }
  ]
}
```

**CopyPromotion**


```nolang
{
  "size": "small",
  "title": "{! $Label.cgcloud__PC_BTN_COPY + ' ' + $SObjectType.cgcloud__Promotion__c.label}",
  "columns": 1,
  "context": [
    {
      "id": "promotionData",
      "source": {
        "class": "CopyPromotionWizardCallable",
        "method": "getPromotion",
        "cache": false,
        "params": {
          "promotionId": "{! _input_.promotionId }",
          "fields": [
            "Id",
            "cgcloud__Slogan__c",
            "cgcloud__Placement_Date_From__c",
            "cgcloud__Anchor_Account__c",
            "cgcloud__Anchor_Account_Set__c",
            "cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c"
          ]
        }
      }
    }
  ],
  "components": [
    {
      "id": "promotionId",
      "type": "Computed",
      "outputProperty": "Id",
      "value": "{! promotionData.Id }"
    },
    {
      "id": "promoSlogan",
      "type": "Text",
      "outputProperty": "Slogan",
      "required": true,
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Slogan__c.label }",
      "maxLength": 80,
      "defaultValue": "{! promotionData.cgcloud__Slogan__c }"
    },
    {
      "id": "promoDateFrom",
      "type": "Date",
      "label": "{!$SObjectType.cgcloud__Promotion__c.fields.cgcloud__Placement_Date_From__c.label}",
      "outputProperty": "InStoreDateFrom",
      "required": true,
      "defaultValue": "{! promotionData.cgcloud__Placement_Date_From__c || 'today' }"
    },
    {
      "id": "promoAnchorAccount",
      "type": "Picklist",
      "active": "{! promotionData.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c == 'Customer' }",
      "visible": "{! promotionData.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c == 'Customer' }",
      "outputProperty": "AnchorAccount",
      "source": {
        "class": "CopyPromotionWizardCallable",
        "method": "getAccounts",
        "cache": true,
        "params": {
          "promotionId": "{! promotionId }",
          "inStoreDateFrom": "{! promoDateFrom }"
        }
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Anchor_Account__c.label }",
      "autoSelectFirstItem": true,
      "defaultValue": "{! promotionData.cgcloud__Anchor_Account__c }"
    },
    {
      "id": "promoAnchorAccountSet",
      "type": "Picklist",
      "active": "{! promotionData.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c == 'CustomerSet' }",
      "visible": "{! promotionData.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c == 'CustomerSet' }",
      "required": true,
      "outputProperty": "AnchorAccountSet",
      "source": {
        "class": "CopyPromotionWizardCallable",
        "method": "getAccountSets",
        "cache": true,
        "params": {
          "promotionId": "{! promotionId }",
          "inStoreDateFrom": "{! promoDateFrom }"
        }
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Anchor_Account_Set__c.label }",
      "autoSelectFirstItem": true,
      "defaultValue": "{! promotionData.cgcloud__Anchor_Account_Set__c }"
    },
    {
      "id": "promoNoAnchor",
      "type": "Empty",
      "visible": "{! promotionData.cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c == null }"
    },
    {
      "id": "copyAttachments",
      "type": "Checkbox",
      "outputProperty": "CopyAttachments",
      "label": "{! $Label.cgcloud__PC_LBL_COPY_ATTACHMENTS }"
    }
  ],
  "footerLeftButtons": [
    "cancel"
  ],
  "footerRightButtons": [
    {
      "type": "saveAndCopy",
      "brand": "neutral",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE_AND_COPY }"
    },
    {
      "type": "saveAndEdit",
      "brand": "neutral",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE_AND_EDIT }"
    },
    {
      "type": "submit",
      "brand": "brand",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE }"
    }
  ]
}
```

**DerivePromotion**


```nolang
{
  "size": "small",
  "title": "{! $Label.cgcloud__PC_BTN_DERIVE + ' ' + $SObjectType.cgcloud__Promotion__c.label}",
  "columns": 1,
  "context": [
    {
      "id": "promotionData",
      "source": {
        "class": "CopyPromotionWizardCallable",
        "method": "getPromotion",
        "cache": false,
        "params": {
          "promotionId": "{! _input_.promotionId }",
          "fields": [
            "Id",
            "cgcloud__Placement_Date_From__c"
          ]
        }
      }
    }
  ],
  "components": [
    {
      "id": "promotionId",
      "type": "Computed",
      "outputProperty": "Id",
      "value": "{! promotionData.Id }"
    },
    {
      "id": "promoTemplate",
      "type": "Picklist",
      "required": true,
      "outputProperty": "PromotionTemplate",
      "source": {
        "class": "DerivePromotionWizardCallable",
        "method": "getPromotionTemplates",
        "cache": true,
        "params": {
          "promotionId": "{! promotionData.Id }"
        }
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Promotion_Template__c.label }",
      "autoSelectFirstItem": true
    },
    {
      "id": "promoDateFrom",
      "type": "Date",
      "label": "{!$SObjectType.cgcloud__Promotion__c.fields.cgcloud__Placement_Date_From__c.label}",
      "outputProperty": "InStoreDateFrom",
      "required": true,
      "defaultValue": "{! promotionData.cgcloud__Placement_Date_From__c || 'today' }"
    },
    {
      "id": "promoAnchorAccount",
      "type": "Picklist",
      "active": true,
      "visible": true,
      "required": true,
      "outputProperty": "AnchorAccount",
      "source": {
        "class": "DerivePromotionWizardCallable",
        "method": "getAccounts",
        "cache": true,
        "params": {
          "promotionId": "{! promotionData.Id }",
          "inStoreDateFrom": "{! promoDateFrom }"
        }
      },
      "label": "{! $SObjectType.cgcloud__Promotion__c.fields.cgcloud__Anchor_Account__c.label }",
      "autoSelectFirstItem": true
    },
    {
      "id": "deriveAttachments",
      "type": "Checkbox",
      "outputProperty": "DeriveAttachments",
      "label": "{! $Label.cgcloud__PC_LBL_DERIVE_ATTACHMENTS }"
    }
  ],
  "footerLeftButtons": [
    "cancel"
  ],
  "footerRightButtons": [
    {
      "type": "saveAndCopy",
      "brand": "neutral",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE_AND_COPY }"
    },
    {
      "type": "saveAndEdit",
      "brand": "neutral",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE_AND_EDIT }"
    },
    {
      "type": "submit",
      "brand": "brand",
      "label": "{! $Label.cgcloud__NPW_BTN_SAVE }"
    }
  ]
}
```

-   **[New Promotion Wizard Invocable Actions](https://developer.salesforce.com/docs/industries/retail-api/guide/rcg-tpm-new-promotion-apex-wrapper.md)**  


    This class contains support for Data Source providers used in the NewPromotion wizard.

-   **[Copy Promotion Wizard Invocable Actions](https://developer.salesforce.com/docs/industries/retail-api/guide/rcg-tpm-copy-promotion-apex-wrapper.md)**  


    This class contains support for Data Source providers used in the CopyPromotion wizard.

-   **[Derive Promotion Wizard Invocable Actions](https://developer.salesforce.com/docs/industries/retail-api/guide/rcg-tpm-derive-promotion-apex-wrapper.md)**  


    This class contains support for Data Source providers used in the DerivePromotion wizard.


