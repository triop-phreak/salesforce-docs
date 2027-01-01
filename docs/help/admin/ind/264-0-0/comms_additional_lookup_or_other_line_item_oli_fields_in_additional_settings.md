---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a3b702ff0b0827fa5df9dffd8be63d6888a6489de02f72813c477839b69a895
title: Additional Lookup or Other Line Item (OLI) Fields in Additional Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_additional_lookup_or_other_line_item_oli_fields_in_additional_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_additional_lookup_or_other_line_item_oli_fields_in_additional_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a08f56b17045fcac3067ac7b1ef4cb8262f90f98e3694215d77edf4c2ace2a85
description: This section explains how to configure specific line item and lookup fields for display in the Additional Settings panel of the CPQ interface using the additionalCustomJson configuration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Additional Lookup or Other Line Item (OLI) Fields in Additional Settings

This section explains how to configure specific line item and lookup fields for display in the Additional Settings panel of the CPQ interface using the additionalCustomJson configuration.

## Adding Line Item Fields

To display specific line item fields in the Additional Settings panel, define them in the`additionalCustomJson` configuration using the following format.

`{"additionalFields": "FieldAPIName1,FieldAPIName2"}`

Configuration Details: A comma-separated list of API names for each field to display.

Requirements:

- Field must already be part of the `getCartsItems` API response.
- Fields must have their `isHidden` attribute set to `false`.
- Editable fields must have the editable `attribute` set to `true`.![JSON structure example for defining line item fields in the Additional Settings panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_apply_customization_last.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example JSON Configuration

`{   "additionalFields": "ProductCode,Description" }`

## Adding Type and Formatter Fields

These new parameters can help you provide customized inputs.

```javascript
"additionalFields": [

  {

   "field": "vlocity_cpq9__EffectiveOneTimeTotal__c",

   "type": "number",

   "formatter": "currency"

  },

  {

   "field": "vlocity_cpq9__RecurringManualDiscount__c",

   "type": "number",

   "formatter": "percent"

  },

  {

   "field": "vlocity_cpq9__CatalogItemReferenceDateTime__c",

   "type": "datetime"

  }

 ]
```

## Adding Lookup Fields

Lookup fields reference related records. To display lookup fields in the Additional Settingspanel, define them in the `lookupFields`section of the `additionalCustomJson`.

`{   "lookupFields": [     {       "fieldName": "vlocity_cmt__ServiceAccountId__r",       "hidden": false     },     {       "fieldName": "vlocity_cmt__BillingAccountId__r",       "hidden": false     }   ] }`

Configuration Details:

- API name of the lookup field, typically ending in `__r`.
- Set to `false` to make the field visible in the Additional Settings panel.

Requirements:

- Lookup fields must be part of the `getCartsItems` API response.
- Lookup fields must follow a naming convention ending in `__r`, signifying their relational structure.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example JSON Configuration

`{   "lookupFields": [     {       "fieldName": "vlocity_cmt__ServiceAccountId__r",       "hidden": false     },     {       "fieldName": "vlocity_cmt__BillingAccountId__r",       "hidden": false     }   ] }`

## Adding Decimal Precision

You can choose the `maximumFractionDigits` between 0 to 5 according to your preference in your `additionalCustomJson` script. Here is the format for the JSON configuration:

```javascript

{  "decimalPrecision": {   "maximumFractionDigits": "3"  } }
```