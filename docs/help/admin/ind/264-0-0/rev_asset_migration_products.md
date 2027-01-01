---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a8e131ee462f001a82c2f975d784d368854a62ae0ce8350f30e10e5c6d9b6b2
title: Create Products with Product Selling Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c820e09ffff43e1e8adcc061b5567e220a4f01b0a511a00feae536e76858c61e
description: Use the composite graph API to create Product records that also contain product selling model details.
products:
  - Revenue Cloud
release: "264"
---
# Create Products with Product Selling Models

Use the composite graph API to create Product records that also contain product selling model details.

Resource

```
https://yourInstance.salesforce.com/services/data/vXX.X/composite/graph
```

JSON Request Sample

This sample request demonstrates how to define multiple products and link them to selling model options in a single call.

```
{
  "graphs": [
    {
      "graphId": "1",
      "compositeRequest": [
        {
          "method": "POST",
          "referenceId": "refProduct1",
          "url": "/services/data/vXX.X/sobjects/Product2",
          "body": {
            "Name": "InfinitraBytes Firewall",
            "isActive": true,
            "ProductCode": "{{accountSeqNumber}}",
            "Family": "None",
            "Description": "Firewall software from InfinitraBytes"
          }
        },
        {
          "method": "POST",
          "referenceId": "refProduct2",
          "url": "/services/data/vXX.X/sobjects/Product2",
          "body": {
            "Name": "InfinitraBytes Router",
            "isActive": true,
            "ProductCode": "{{accountSeqNumber}}",
            "Family": "None",
            "Description": "InfinitraBytes Router hardware subscription"
          }
        },
        {
          "method": "POST",
          "referenceId": "refPSMOption1",
          "url": "/services/data/vXX.X/sobjects/ProductSellingModelOption",
          "body": {
            "ProductSellingModelId": "{{psmTermedId}}",
            "Product2Id": "@{refProduct1.id}",
            "ProrationPolicyId": "{{prorationPolicyId}}"
          }
        },
        {
          "method": "POST",
          "referenceId": "refPSMOption2",
          "url": "/services/data/vXX.X/sobjects/ProductSellingModelOption",
          "body": {
            "ProductSellingModelId": "{{psmTermedId}}",
            "Product2Id": "@{refProduct2.id}",
            "ProrationPolicyId": "{{prorationPolicyId}}"
          }
        }
      ]
    }
  ]
}
```

Make sure that you migrate these records and fields.

## Product Selling Model Records

Product Selling Model records are used when creating PricebookEntry records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198013e98">Product Selling Model Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198013e101">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Selling Model Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e98 ">PricingTerm</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e101 ">The PricingTerm should not be null.</td>

          </tr>
          <tr class="">
            <td data-label="Product Selling Model Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e98 ">PricingTermUnit</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e101 ">
              <p>Specify either <kbd>Months</kbd> or
                <kbd>Annual</kbd>.
              </p>
              <p style="margin-bottom:0;">The PricingTermUnit should match the RenewalTermUnit for renewing
                assets by using Asset Renewal API.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Selling Model Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e98 ">SellingModelType</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e101 ">Specify either <kbd>Evergreen</kbd> or
              <kbd>TermDefined</kbd>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Selling Model Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e98 ">Status</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e101 ">Specify <kbd>Active</kbd> for use in orders.</td>

          </tr>
        </tbody>
      </table>

See [ProductSellingModel](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_productsellingmodel.htm).

## Product Selling Model Option Records

Product Selling Model Option records link products to their product selling models.

 
| Product Selling Model Option Field | Requirement |
| --- | --- |
| Product2Id | Specify the product ID of the asset. |
| ProductSellingModelId | Specify the ProductSellingModelId of the corresponding termed, one-time, or evergreen asset. |
| ProrationPolicyId | The ProrationPolicyId should not be null. |

See [ProductSellingModelOption](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_productsellingmodeloption.htm).

## Product Records

The Product2Id is used when creating orders and assets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198013e264">Product Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198013e267">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e264 ">isActive</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d198013e267 ">
              <p>Specify <kbd>True</kbd>.</p>
              <p style="margin-bottom:0;">The product should be active to use Amendment, Renewal, or
                Cancellation (ARC) APIs.</p>
            </td>

          </tr>
        </tbody>
      </table>

See [Product](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm).