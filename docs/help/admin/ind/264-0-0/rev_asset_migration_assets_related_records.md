---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f43afbd1780eb257b08fe2b65f95662cf90dfa5c59aca5add244ac7ece1fcfe
title: Create Assets and Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_assets_related_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_assets_related_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25693b2b9225d3fb9821683b4908396d9ee49e4dff087fa6629248d6a5b0c3b6
description: Use the composite API to create multiple Asset records and related records, such as Asset Action, Asset Action Source, Asset State Period, Asset Relationship records.
products:
  - Revenue Cloud
release: "264"
---
# Create Assets and Related Records

Use the composite API to create multiple Asset records and related records, such as Asset Action, Asset Action Source, Asset State Period, Asset Relationship records.

Resource

```
https://yourInstance.salesforce.com/services/data/vXX.X/composite
```

JSON Request Sample

This sample request demonstrates how to create assets.

```
{
  "allOrNone": true,
  "compositeRequest": [
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/Asset",
      "referenceId": "refAsset1",
      "body": {
        "AccountId": "{{accountId}}",
        "Name": "InfinitraBytes Firewall",
        "Product2Id": "{{termedProductId1}}",
        "ContactId": "{{contactId}}",
        "HasLifecycleManagement": true,
        "LifecycleStartDate": "2023-04-05T00:00:00.000+0000",
        "LifecycleEndDate": "2024-04-05T23:59:59.000+0000",
        "CurrentMRR": 1000,
        "CurrentQuantity": 10,
        "TotalLifecycleAmount": 12000
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/Asset",
      "referenceId": "refAsset2",
      "body": {
        "AccountId": "{{accountId}}",
        "Name": "InfinitraBytes Router",
        "Product2Id": "{{termedProductId2}}",
        "ContactId": "{{contactId}}",
        "HasLifecycleManagement": true,
        "LifecycleStartDate": "2023-05-05T00:00:00.000+0000",
        "LifecycleEndDate": "2024-04-05T23:59:59.000+0000",
        "CurrentMRR": 0,
        "CurrentQuantity": 0,
        "TotalLifecycleAmount": 5500
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetAction",
      "referenceId": "refAA1",
      "body": {
        "AssetId": "@{refAsset1.id}",
        "Type": "Generate",
        "category": "Initial Sale",
        "CategoryEnum": "Initial Sale",
        "ActionDate": "{{currentDate}}",
        "quantityChange": 10,
        "mrrChange": 1000,
        "amount": 12000,
        "TotalInitialSaleAmount": 12000,
        "TotalMrr": 1000
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetAction",
      "referenceId": "refAA2",
      "body": {
        "AssetId": "@{refAsset2.id}",
        "Type": "Generate",
        "category": "Initial Sale",
        "CategoryEnum": "Initial Sale",
        "ActionDate": "{{currentDate}}",
        "quantityChange": 5,
        "mrrChange": 500,
        "amount": 5500,
        "TotalInitialSaleAmount": 5500,
        "TotalMrr": 500
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetStatePeriod",
      "referenceId": "refASP1",
      "body": {
        "AssetId": "@{refAsset1.id}",
        "startDate": "2023-04-05T00:00:00.000+0000",
        "endDate": "2024-04-05T23:59:59.000+0000",
        "quantity": 10,
        "amount": 0,
        "mrr": 1000
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetStatePeriod",
      "referenceId": "refASP2",
      "body": {
        "AssetId": "@{refAsset2.id}",
        "startDate": "2023-05-05T00:00:00.000+0000",
        "endDate": "2024-04-05T23:59:59.000+0000",
        "quantity": 5,
        "amount": 0,
        "mrr": 500
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetActionSource",
      "referenceId": "refAAS1",
      "body": {
        "AssetActionId": "@{refAA1.id}",
        "transactionDate": "{{currentDate}}",
        "adjustmentAmount": 0,
        "productAmount": 12000,
        "estimatedTax": 0,
        "actualTax": 0,
        "startDate": "2023-04-05T00:00:00.000+0000",
        "endDate": "2024-04-05T23:59:59.000+0000",
        "quantity": 10,
        "ExternalReference": "ABC",
        "ExternalReferenceDataSource": "ExtABC",
        "ReferenceEntityItemId": "{{orderItemId1}}"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetActionSource",
      "referenceId": "refAAS2",
      "body": {
        "AssetActionId": "@{refAA2.id}",
        "transactionDate": "{{currentDate}}",
        "adjustmentAmount": 0,
        "productAmount": 5500,
        "estimatedTax": 0,
        "actualTax": 0,
        "startDate": "2023-05-05T00:00:00.000+0000",
        "endDate": "2024-04-05T23:59:59.000+0000",
        "quantity": 5,
        "ExternalReference": "ABC",
        "ExternalReferenceDataSource": "ExtABC",
        "ReferenceEntityItemId": "{{orderItemId2}}"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AssetRelationship",
      "referenceId": "refAR1",
      "body": {
        "AssetId": "@{refAsset1.id}",
        "AssetRole": "Bundle",
        "FromDate": "2023-05-05T00:00:00.000+0000",
        "GroupingKey": "InfinitraBytesFirewallWithSwitch",
        "ProductRelationshipTypeId": "{{productRelationshipType}}",
        "RelatedAssetId": "@{refAsset2.id}",
        "RelatedAssetRole": "BundleComponent"
      }
    }
  ]
}
```

## Considerations

Keep these considerations in mind when creating assets and their related records.

- When migrating numerical fields, having 0 or null as the field value is an important distinction. When you amend an asset, the field values 0 and null are treated differently. If the field value is null but the system sets the value to 0, this could be treated as a field amendment and trigger certain behavior.
- When using [Asset Contract Relationship records](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetcontractrelationship.htm), the lifecycle start date and lifecycle end date of the assets must be between the contract dates.

Make sure that you migrate these records and fields.

## Asset Records

These Asset fields are required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e142">Asset Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e145">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">ContactId</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">ContactId is a required field.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">HasLifecycleManagement</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">
              <p>Specify <kbd>True</kbd>.</p>
              <p>These features are available only if the hasLifecycleManagement value is
                True:</p>
              <ul>
                <li>Customer Asset Lifecycle Management features and ARC APIs</li>

                <li>Display of assets in the Managed Assets Viewer UI</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">LifecycleEndDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">
              <p>Specify the LifecycleEndDate in the DateTime format. For example, 23:59:59, which
                is in the HH:MM:SSS format.</p>
              <p style="margin-bottom:0;">Don't specify the LifecycleEndDate if the migrated asset is for a one-time or
                evergreen product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">LifecycleStartDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">
              <p>Specify the LifecycleStartDate in the DateTime format. For example, 00:00:00,
                which is in the HH:MM:SS format.</p>
              <p style="margin-bottom:0;">Specify the start date of assets in 24-hour increments, unless there’s a business
                need for higher time precision.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">Product2Id</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">Product2Id is a required field. Specify the ID of either a termed or evergreen
              product that's related to the asset.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">RenewalTermUnit</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">
              <p>Specify either <kbd>Annual</kbd> or
                <kbd>Months</kbd>.
              </p>
              <p style="margin-bottom:0;">When renewing an asset by using Asset Renewal API, the RenewalTermUnit should
                match the PricingTermUnit of the product selling model.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e142 ">TotalLifecycleAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e145 ">Specify an accurate total amount for the entire lifecycle of the asset.</td>

          </tr>
        </tbody>
      </table>

See [Asset](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_asset.htm).

## Asset Action Records

To amend, renew, or cancel an asset, the asset requires related Asset Action records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e289">Asset Action Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e292">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">ActionDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">ARC APIs don’t use the ActionDate. However, if the ActionDate of ARC is earlier
              than the ActionDate of the root assets or the assets in the bundle, the Create Asset
              From Order API request fails.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">CategoryEnum</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify a valid picklist value.</p>
              <p style="margin-bottom:0;">If you don’t specify the CategoryEnum, the Create Asset From Order API request
                fails and shows the error “The asset isn't related to an asset action".</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalCancellationsAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the total amount for the cancellation asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalCancellationsAmount, even if it's 0, to maintain an accurate
                TotalAmount value for asset actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalDownsellsAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the total amount for the Downsells asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalDownsellsAmount, even if it's 0, to maintain an accurate
                TotalAmount value for asset actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalInitialSaleAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the total amount for the initial-sale asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalInitialSaleAmount, even if it's 0, to maintain an accurate
                TotalAmount value for asset actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalMrr</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the monthly recurring revenue (MRR) for the asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalMrr, even if it's 0, to maintain accurate Customer Asset
                Lifecycle Management UX charts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalQuantity</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the total quantity for asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalQuantity, even if it's 0, to maintain accurate Customer Asset
                Lifecycle Management UX charts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalRenewalsAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the total amount for Renewal asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalRenewalsAmount, even if it's 0, to maintain an accurate
                TotalAmount value for asset actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e289 ">TotalUpsellsAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e292 ">
              <p>Specify the total amount for Upsells asset action.</p>
              <p style="margin-bottom:0;">Specify the TotalUpsellsAmount, even if it's 0, to maintain an accurate
                TotalAmount value for asset actions.</p>
            </td>

          </tr>
        </tbody>
      </table>

See [AssetAction](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetaction.htm).

## Asset Action Source Records

These Asset Action Source fields are required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e461">Asset Action Source Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e464">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">ConstraintEngineNodeStatus</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>The ConstraintEngineNodeStatus value maintains the historical values of migrated
                asset attributes.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_prerequisites.htm&amp;release=264.0.0&amp;type=5" title="Create the necessary custom fields and define Apex triggers on the Quote Line Item and Order Product (OrderItem) objects.">Create the ConstraintEngineNodeStatus Custom Field</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">EndDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>Only subscriptions have the EndDate based on the related contract.</p>
              <p>The source Asset records from Salesforce CPQ don't have the EndDate.</p>
              <p style="margin-bottom:0;">The EndDate is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t specified, the cancellation of migrated
                assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">ListPrice</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>The ListPrice is derived from the related Asset record.</p>
              <p style="margin-bottom:0;">The ListPrice is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t populated, the amendment and
                cancellation of migrated assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">NetUnitPrice</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>The NetUnitPrice is derived from the related Asset record.</p>
              <p style="margin-bottom:0;">The NetUnitPrice is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t specified, the amendment and
                cancellation of migrated assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">PeriodBoundary</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>Specify a valid picklist value.</p>
              <p style="margin-bottom:0;">The PeriodBoundary is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t specified, the renewal of migrated
                assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">PricebookEntryId</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>Specify the price book entry ID.</p>
              <p style="margin-bottom:0;">The PricebookEntryId is needed for migrating assets from the Salesforce CPQ
                managed package to Revenue Cloud. If it isn’t specified, the cancellation of
                migrated assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">ProductAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>Specify the amount paid for the product.</p>
              <p style="margin-bottom:0;">The ProductAmount is needed to maintain an accurate Subtotal value for the asset
                action source.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">ProductSellingModelId</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>Specify the product selling model ID that’s related to the pricebook entry
                ID.</p>
              <p style="margin-bottom:0;">The ProductSellingModelId is needed for migrating assets from the Salesforce CPQ
                managed package to Revenue Cloud. If it isn’t specified, the cancellation of
                migrated assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">Quantity</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>The Quantity is derived from the related Asset record.</p>
              <p>Only subscriptions have the Quantity based on the related contract. The source
                Asset records from Salesforce CPQ don't have the Quantity.</p>
              <p style="margin-bottom:0;">The Quantity is required for migrating assets from Salesforce CPQ managed package
                to Revenue Cloud. If it isn’t populated, cancellation of the migrated asset
                will fail.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">StartDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>Only subscriptions have the StartDate based on the related contract. The source
                Asset records from Salesforce CPQ don't have the StartDate.</p>
              <p style="margin-bottom:0;">The Quantity is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t specified, the cancellation of migrated
                assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">TotalPrice</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>The TotalPrice is derived from the related Asset record.</p>
              <p style="margin-bottom:0;">The TotalPrice is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t specified, the amendment and
                cancellation of migrated assets fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Action Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e461 ">UnitPrice</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e464 ">
              <p>The UnitPrice is derived from the related Asset record.</p>
              <p style="margin-bottom:0;">The UnitPrice is needed for migrating assets from the Salesforce CPQ managed
                package to Revenue Cloud. If it isn’t populated, the amendment and
                cancellation of migrated assets fails.</p>
            </td>

          </tr>
        </tbody>
      </table>

See [AssetActionSource](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetactionsource.htm).

## Asset State Period Records

If you want to amend, renew, or cancel an asset, the asset should have related Asset State Period records.

When an asset has multiple asset state periods, the asset state periods must be continuous. There can be no time gap or overlaps between subsequent asset state periods.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can't currently create a lookup relationship from the Asset object to the Asset State Period object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e703">Asset State Period Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e706">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Asset State Period Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e703 ">Amount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e706 ">Specify 0 for every transaction item.</td>

          </tr>
          <tr class="">
            <td data-label="Asset State Period Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e703 ">EndDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e706 ">
              <p>Specify the EndDate in the HH:MM:SSS format.</p>
              <p>If the product is a one-time product, the end date must be null.</p>
              <p>From Winter ’26, the EndDate doesn't have to be 23:59:59.</p>
              <p style="margin-bottom:0;">Asset state periods must be at least 24 hours long.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset State Period Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e703 ">StartDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e706 ">
              <p>Specify the StartDate in the HH:MM:SS format.</p>
              <p>From Winter ’26, the StartDate doesn't have to be 00:00:00.</p>
              <p style="margin-bottom:0;">Asset state periods must be at least 24 hours long. </p>
            </td>

          </tr>
        </tbody>
      </table>

See [AssetStatePeriod](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetstateperiod.htm).

## Asset Relationship Records

These Asset Relationship fields are required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e793">Asset Relationship Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42288e796">Field Value Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">AssetRole</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">The AssetRole should not be null. The default AssetRole value is
              Bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">FromDate</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">Specify the latest StartDate of the Asset and RelatedAsset.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">GroupingKey</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">
              <p>A unique identifier that indicates the bundle that an asset belongs to. For
                example, if two assets have the same GroupingKey value, then it means that the
                assets are bundled together.</p>
              <p style="margin-bottom:0;">The GroupingKey remains the same across the bundle and helps with searching the
                entire bundle structure.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">ProductRelatedComponent</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">
              <p>Specify the ProductRelatedComponent.Id of the related bundle component
                record.</p>
              <p style="margin-bottom:0;">The ProductRelatedComponent is required for amendment of migrated bundled
                assets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">ProductRelationshipTypeId</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">Specify the ProductRelationshipTypeId.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">RelatedAssetPricing</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">
              <p>The RelatedAssetPricing is included in the bundle price if the
                DoesBundlePriceIncludeChild value of the related ProductRelatedComponent is set to
                <kbd>true</kbd>. If the DoesBundlePriceIncludeChild value is set to
                <kbd>false</kbd>, the RelatedAssetPricing isn’t included in bundle
                price.
              </p>
              <p style="margin-bottom:0;">The RelatedAssetPricing is required for amendment of migrated bundled assets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">RelatedAssetQtyScaleMethod</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">
              <p>Specify the QuantityScaleMethod of the related ProductRelatedComponent of the
                relevant bundle component record corresponding to this asset.</p>
              <p style="margin-bottom:0;">The RelatedAssetQtyScaleMethod is required for amendment of migrated bundled
                assets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">RelatedAssetRole</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">The RelatedAssetRole should not be null. The default RelatedAssetRole value is
              BundleComponent.</td>

          </tr>
          <tr class="">
            <td data-label="Asset Relationship Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e793 ">ToDate</td>

            <td data-label="Field Value Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d42288e796 ">Specify the ToDate only for cancellation. It’s the nearest EndDate of the Asset
              and RelatedAsset.</td>

          </tr>
        </tbody>
      </table>

See [AssetRelationship](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_assetrelationship.htm).

#### See Also

- [_REST API Developer Guide_: Send Multiple Requests Using Composite](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite_post.htm)