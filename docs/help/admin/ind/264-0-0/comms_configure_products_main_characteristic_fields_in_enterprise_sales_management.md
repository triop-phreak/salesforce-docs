---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3907e1cbe185c406556bcec0ae1c93089a3b0460c095b7fb8a653cc7cb8364ea
title: Enhance Visualization of Characteristic Product Fields in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_products_main_characteristic_fields_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_products_main_characteristic_fields_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1760fb899156b6eecd27346fe3a0891d7e1b2bc092e6ae22036190a45b61ead4
description: Configure the main characteristic fields of products for enhanced visualization and selection so that sales representatives can view these field values in a column in the asset viewer. For example, for Business Internet, the main characteristic field can be upload speed.
products:
  - Communications
release: "264"
---
# Enhance Visualization of Characteristic Product Fields in Enterprise Sales Management (Managed Package)

Configure the main characteristic fields of products for enhanced visualization and selection so that sales representatives can view these field values in a column in the asset viewer. For example, for Business Internet, the main characteristic field can be upload speed.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Configure these fields under columns in the `b2bExpress/assetConfigData` integration procedure.

Update the configuration of the `b2bExpress/assetConfigData` integration procedure.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102795e69">JSON Key</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102795e72">Key Value</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="JSON Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e69 ">
                <p style="margin-bottom:0;">
                  <code>Label</code>
                </p>
              </td>

              <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e72 ">Label shown in the asset viewer.</td>

            </tr>
            <tr class="">
              <td data-label="JSON Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e69 ">
                <p style="margin-bottom:0;">
                  <code>attributeUniqueCode</code>
                </p>
              </td>

              <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e72 ">Unique code used to identify an attribute. This code is obtained from Enterprise Product Catalog (EPC). </td>

            </tr>
            <tr class="">
              <td data-label="JSON Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e69 ">
                <p style="margin-bottom:0;">
                  <code>colType</code>
                </p>
              </td>

              <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e72 ">Represents the type of column values—always set as <code>productAttribute</code> to indicate that this column shows attributes. </td>

            </tr>
            <tr class="">
              <td data-label="JSON Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e69 ">
                <p style="margin-bottom:0;">
                  <code>topic</code>
                </p>
              </td>

              <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102795e72 ">
                <p style="margin-bottom:0;">Displaying menu options that this column appears for. </p>
              </td>

            </tr>
          </tbody>
        </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_example.png)

Example Here's a sample JSON code of the `b2bExpress/assetConfigData` integration procedure:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

- In this JSON, any keys besides `label`, `attributeUniqueCode`, `colType`, and `topic` aren't operational and are disregarded in the current implementation.
- If an asset has a configured main characteristic field, then the unformatted field value appears in the column—otherwise, the table cell appears as empty.
- For v1 attributes, you can configure only those attributes that support Enterprise Product Catalog (EPC) data types, with the exception of the Multipicklist data type.
- Currently, these customized attribute columns don't support showing values that are data type-based, require data formatting (such as symbols, locale date and time, etc.), require searching and sorting, and so on.
- Only the main characteristics configured for the parent asset appear in the column. When you expand a parent asset, the main characteristic field values of its child assets don't appear in the configured column, and no separate columns appear for child-level main characteristics.

```json
{
    "label": "SD WAN Bandwidth",
    "attributeUniqueCode": "VEPC_ATTR_SDWAN_BANDWIDTH",
    "colType": "productAttribute",
    "topic": [
        "All",
        "Product Relationship"
    ],
	"valueMap": "devopsimpkg19__JSONAttribute__c"
},
{
    "label": "Upload Speed",
    "attributeUniqueCode": "VEPC_ATTR_UPLOAD_SPEED",
    "colType": "productAttribute",
    "topic": [
        "All",
        "Product Relationship"
    ],
	"valueMap": "devopsimpkg19__JSONAttribute__c"
},
{
    "label": "Tangible",
    "attributeUniqueCode": "VPL_ATTR_TANGIBLE",
    "colType": "productAttribute",
    "topic": [
        "All",
        "Product Relationship"
      ],
         "valueMap": "devopsimpkg19__JSONAttribute__c"
}
```