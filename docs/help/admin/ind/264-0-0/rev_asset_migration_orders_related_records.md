---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d7b6e47b5a483741dfc8d19d3b1393370ce483f41475bd973fb2ab8f466ac9
title: Create Orders and Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_orders_related_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_orders_related_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3917e714383c73cbf10c594fedce2b4d58d1c0010594a760e0e47bd665f4e1ca
description: Use the composite API to create multiple Order records and related records, including App Usage Assignment, Order Action, Order Item, Order Item Relationship records.
products:
  - Revenue Cloud
release: "264"
---
# Create Orders and Related Records

Use the composite API to create multiple Order records and related records, including App Usage Assignment, Order Action, Order Item, Order Item Relationship records.

Resource

```
https://yourInstance.salesforce.com/services/data/vXX.X/composite
```

JSON Request Sample

This sample request demonstrates how to create orders.

```
{
  "allOrNone": true,
  "compositeRequest": [
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/Order",
      "referenceId": "refOrder",
      "body": {
        "AccountId": "{{accountId}}",
        "EffectiveDate": "{{currentDate}}",
        "Pricebook2Id": "{{standardPricebookId}}",
        "BillToContactId": "{{contactId}}",
        "Status": "Draft"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/AppUsageAssignment",
      "referenceId": "refAppTag",
      "body": {
        "AppUsageType": "RevenueLifecycleManagement",
        "RecordId": "@{refOrder.id}"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/OrderAction",
      "referenceId": "refOrderAction",
      "body": {
        "OrderId": "@{refOrder.id}",
        "Type": "New Sale"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/OrderItem",
      "referenceId": "refOrderItem1",
      "body": {
        "OrderId": "@{refOrder.id}",
        "OrderActionId": "@{refOrderAction.id}",
        "PricebookEntryId": "{{priceBookEntryId1}}",
        "ServiceDate": "{{currentDate}}",
        "EndDate": "{{futureDate}}",
        "PricingTermCount": 12,
        "Quantity": 10,
        "UnitPrice": 100,
        "NetUnitPrice": 100,
        "TotalLineAmount": 12000,
        "PeriodBoundary": "AlignToCalendar",
        "BillingFrequency2": "Monthly"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/OrderItem",
      "referenceId": "refOrderItem2",
      "body": {
        "OrderId": "@{refOrder.id}",
        "OrderActionId": "@{refOrderAction.id}",
        "PricebookEntryId": "{{priceBookEntryId2}}",
        "ServiceDate": "{{currentDate1}}",
        "EndDate": "{{futureDate}}",
        "PricingTermCount": 11,
        "Quantity": 5,
        "UnitPrice": 100,
        "NetUnitPrice": 100,
        "TotalLineAmount": 5500,
        "PeriodBoundary": "AlignToCalendar",
        "BillingFrequency2": "Monthly"
      }
    },
    {
      "method": "POST",
      "url": "/services/data/vXX.X/sobjects/OrderItemRelationship",
      "referenceId": "refOrderItemRelationship1",
      "body": {
        "MainOrderItemId": "@{refOrderItem1.id}",
        "AssociatedOrderItemId": "@{refOrderItem2.id}",
        "AssociatedOrderItemPricing": "NotIncludedInBundlePrice",
        "ProductRelationshipTypeId": "{{productRelationshipType}}"
      }
    }
  ]
}
```

## Considerations

Keep these considerations in mind when creating historical orders.

- You can backdate only initial-sale orders.
- You can’t backdate amendments, renewals, and cancellations.
- When migrating numerical fields, having 0 or null as the field value is an important distinction. When you amend an asset corresponding to an order, the field values 0 and null are treated differently. If the field value is null but the system sets the value to 0, this could be treated as a field amendment and trigger certain behavior.

Make sure that you migrate these records and fields.

## App Usage Assignment Records

An App Usage Assignment record differentiates Revenue Cloud orders from other types of Salesforce orders. It also makes sure that orders link to the related order actions and order items.

Each Asset record requires an App Usage Assignment record.

 
| App Usage Assignment Field | Requirement |
| --- | --- |
| AppUsageType | Specify RevenueLifecycleManagement. |

See [AppUsageAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appusageassignment.htm).

## Order Records

Orders from previous actions and initial-sale are used as a reference to create orders by using ARC APIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200868e185">Order Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200868e188">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Order Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e185 ">AccountId</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e188 ">The initial-sale order created by composite APIs needs an AccountId and it
              should be the same as the AccountId of the related asset.</td>

          </tr>
          <tr class="">
            <td data-label="Order Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e185 ">BillToContactId</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e188 ">The BillToContactId should be the same as the ContactId of the related
              asset.</td>

          </tr>
          <tr class="">
            <td data-label="Order Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e185 ">EffectiveDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e188 ">
              <p>The EffectiveDate must be the same as the LifecycleStartDate of the related asset
                and in the HH:MM:SS format.</p>
              <p style="margin-bottom:0;">The EffectiveDate value need not be 00:00:00.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Order Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e185 ">Pricebook2Id</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e188 ">The Pricebook2Id shouldn't be null and should be related to the product and
              price book entry.</td>

          </tr>
        </tbody>
      </table>

See [Order](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_order.htm).

## Order Action Records

Every Asset Action record should have a related Order Action record.

 
| Order Action Field | Requirement |
| --- | --- |
| SourceAssetId | The SourceAssetId can’t be null for amendment, renewal, and cancellation orders. |
| Type | The Type should be the same as the type of the AssetAction. |

See [OrderAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderaction.htm).

## Order Item Records

These Order Item values are required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200868e328">Order Item Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200868e331">Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">BillingFrequency2</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">Specify a value matching with the product selling model, and the evergreen,
              termed, or one-time asset.</td>

          </tr>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">EndDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">Specify the end date of the asset in the Date only format. The EndDate can't be
              null.</td>

          </tr>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">PeriodBoundary</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">Specify the same value as the PeriodBoundary of the product selling model, and
              the evergreen, termed, or one-time asset.</td>

          </tr>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">PricebookEntryId</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">
              <p>Create a pricebook entry from the relevant product and product selling model, and
                specify it.</p>
              <p style="margin-bottom:0;">The ARC API request fails if the combination of pricebook, product, and product
                selling model for an order item is inaccurate.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">PricingTermCount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">The length of asset subscription for a termed asset.</td>

          </tr>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">ServiceDate</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">The start date of the asset is in the Date only format. If it’s not provided,
              the effective date of the related order is used.</td>

          </tr>
          <tr class="">
            <td data-label="Order Item Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e328 ">TotalLineAmount</td>

            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d200868e331 ">
              <p>The TotalLineAmount is calculated by multiplying the quantity by the pricing term
                count and the unit price.</p>
              <p style="margin-bottom:0;">The TotalLineAmount value reflects the TotalLifecycleAmount of the asset.</p>
            </td>

          </tr>
        </tbody>
      </table>

See [OrderItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitem.htm).

## Order Relationship Records

 
| Order Relationship Field | Requirement |
| --- | --- |
| AssociatedOrderItemPricing | Specify the pricing type. |
| ProductRelationshipTypeId | The unique identifier of the record that describes the relationship between the main and associated order products. |

See [OrderItemRelationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemrelationship.htm).

To understand the impact of creating orders on your event credit consumption, see [Revenue Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management_usage_types.htm&release=264.0.0&type=5 "Usage of certain Revenue Cloud features impacts your event credit consumption. For more information on how usage is billed, refer to your contract or contact your account executive.").

#### See Also

- [_REST API Developer Guide_: Send Multiple Requests Using Composite](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite_post.htm)