---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5801f5b849cef038ea00d69cc90eaecdb2c8ec2136c0531209cad8dd0df97e7
title: Get Line Items by ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/standard_cart/std_comms-get-line-items-by-id.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/std_comms-get-line-items-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a03d417c6fca0dea08f94c6370943dbb8b2c844f16d43f0839abcdc5d7c4d157
products:
  - Industry Solutions
---
# Get Line Items by ID

Return the items and configurable attributes based on item IDs.

```nolang
GET /v2/cpq/carts/{cart_ID}/items?id={item_ID},{item_ID}&validate={true|false}
```

## Get Cart Items Trim Mode

Trim Mode is an optimization feature that reduces the payload size of the GetCartItems API response. Instead of returning the full set of cart item fields, Trim Mode restricts the response to only what is explicitly required.

When enabled, the API response includes these:

- A fixed set of 22 default fields (identity, hierarchy, and status)
- Fields specified via the fields query parameter
- Fields defined in the `GCITrimFieldsToInclude` field set in Salesforce

All other fields are removed from the response. Structural nodes such as `PricebookEntry`, `Product2`, and `productChildItemDefinition` are always preserved.

**important:** Trim Mode applies only to:

- getCartItemList
- getCartItemListById

See, [Enabling Trim Mode](#enabling-trim-mode)

## Remote Method

```nolang
getCartsItemsById
```

## REST Handler

```nolang
APIItemsCartsCpqV2
```

## Apex Remote Service

```nolang
CpqAppHandler
```


## Apex Remote Input Map

```nolang
{
  methodName:getCartsItemsById,
  cartId:801360000008eNU,
  id:01t36000000pfcKAAQ,01t36000000pfcKAAQ
}
cartId = order.Id, opportunity.Id, quote.Id
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).


## Resource Information

| Response Format | JSON                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| Resource URL    | /services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items?id=802xx000001o0EFAAY,802xx000001o0FrAAI&validate=true |

## Example Request

```nolang
GET
/services/apexrest/vlocity_cmt/v2/cpq/carts/80136000000aSTqAAM/items?id=802xx000001o0EFAAY,802xx000001o0FrAAI&validate=true
```

## Example Result

**note:** - An entire result can be thousands of lines long. This example has been truncated.
- If a child line item Id is passed in the input request, then the whole bundle is returned in the response.

```nolang
{
  "totalSize":2
  "messages":[]
  "actions":{
    "itempricesupdated":{
      "rest":{
        "params":{}
        "method":"GET"
        "link":"/services/apexrest/vlocity_cmt/v2/cpq/carts/801xx000003H0UlAAK/price?price=false&cartId=801xx000003H0UlAAK"
      }
      "remote":{}
      "client":{}
    }
  }
  "records":[
    {
    "messages":[]
    "actions":{}
    "displaySequence":-1
    "productChildItemDefinition":{}
    "isVirtualItem":false
    "sequenceNumber":1
    "groupMinQuantity":0
    "productId":"01txx0000007CF2AAM"
    "Product2":{}
    "maxQuantity":99999
    "ProductCode":"Internet5G"
    "IsActive":true
    "hasChildren":false
    "defaultQuantity":1
    "groupMaxQuantity":99999
    "PricebookEntry":{}
    "Name":"Internet5G"
    "UnitPrice":{}
    "Product2Id":"01txx0000007CF2AAM"
    "productChildItemId":"a3Pxx0000004nmuEAA"
    "minQuantity":0
    "name":"Internet5G"
    "Pricebook2Id":"01sxx0000005qRhAAI"
    "action":"Add"
    "productHierarchyPath":"01txx0000007CF2AAM"
    "vlocity_cmt__RecurringPrice__c":50
    "orderActive":false
    "itemType":"lineItem"
    "SellingPeriod":"Present"
    "vlocity_cmt__ProductGroupKey__c":{}
    "vlocity_cmt__RecurringDiscountPrice__c":{}
    "vlocity_cmt__ParentItemId__c":{}
    "vlocity_cmt__ItemName__c":{}
    "vlocity_cmt__EffectiveOneTimeTotal__c":{}
    "vlocity_cmt__EffectiveRecurringTotal__c":{}
    "vlocity_cmt__CatalogItemReferenceDateTime__c":{}
    "ListPrice":{}
    "vlocity_cmt__CpqCardinalityMessage__c":{}
    "vlocity_cmt__RecurringManualDiscount__c":{}
    "vlocity_cmt__IsChangesAllowed__c":{}
    "vlocity_cmt__CpqPricingMessage__c":{}
    "vlocity_cmt__OneTimeTotal__c":{}
    "vlocity_cmt__FulfilmentStatus__c":{}
    "vlocity_cmt__LineNumber__c":{}
    "vlocity_cmt__ServiceAccountId__c":{}
    "vlocity_cmt__RecurringCharge__c":{}
    "vlocity_cmt__OneTimeCharge__c":{}
    "vlocity_cmt__SubAction__c":{}
    "vlocity_cmt__CurrencyPaymentMode__c":{}
    "vlocity_cmt__ProductHierarchyGroupKeyPath__c":{}
    "vlocity_cmt__SupersededOrderItemId__c":{}
    "vlocity_cmt__RecurringTotal__c":{}
    "vlocity_cmt__SupplementalAction__c":{}
    "vlocity_cmt__Product2Id__c":{}
    "vlocity_cmt__OrderGroupId__c":{}
    "vlocity_cmt__Action__c":{}
    "Quantity":{}
    "vlocity_cmt__OneTimeManualDiscount__c":{}
    "OrderId":{}
    "vlocity_cmt__EffectiveQuantity__c":{}
    "vlocity_cmt__BillingAccountId__c":{}
    "vlocity_cmt__ProvisioningStatus__c":{}
    "vlocity_cmt__AssetReferenceId__c":{}
    "vlocity_cmt__InCartQuantityMap__c":{}
    "vlocity_cmt__FirstVersionOrderItemId__c":{}
    "PricebookEntryId":{}
    "vlocity_cmt__ProductHierarchyPath__c":{}
    "vlocity_cmt__RootItemId__c":{}
    "vlocity_cmt__CpqMessageData__c":{}
    "Id":{}
    "vlocity_cmt__RecurringCalculatedPrice__c":{}
    "vlocity_cmt__OneTimeCalculatedPrice__c":{}
    "productCategories":{}
    "vlocity_cmt__ServiceAccountId__r":{}
    "vlocity_cmt__BillingAccountId__r":{}
    }
    {
      "messages":[]
      "actions":{}
      "displaySequence":-1
      "productChildItemDefinition":{}
      "isVirtualItem":false
      "sequenceNumber":1
      "groupMinQuantity":0
      "productId":"01txx0000007CBoAAM"
      "Product2":{}
      "maxQuantity":99999
      "ProductCode":"Iphone16"
      "IsActive":true
      "hasChildren":true
      "defaultQuantity":1
      "groupMaxQuantity":99999
      "PricebookEntry":{}
      "Name":"Iphone16"
      "UnitPrice":{}
      "Product2Id":"01txx0000007CBoAAM"
      "productChildItemId":"a3Pxx0000004ni4EAA"
      "minQuantity":0
      "name":"Iphone16"
      "Pricebook2Id":"01sxx0000005qRhAAI"
      "action":"Add"
      "productHierarchyPath":"01txx0000007CBoAAM"
      "vlocity_cmt__RecurringPrice__c":50
      "orderActive":false
      "itemType":"lineItem"
      "SellingPeriod":"Present"
      "vlocity_cmt__ProductGroupKey__c":{}
      "vlocity_cmt__RecurringDiscountPrice__c":{}
      "vlocity_cmt__ParentItemId__c":{}
      "vlocity_cmt__ItemName__c":{}
      "vlocity_cmt__EffectiveOneTimeTotal__c":{}
      "vlocity_cmt__EffectiveRecurringTotal__c":{}
      "vlocity_cmt__CatalogItemReferenceDateTime__c":{}
      "ListPrice":{}
      "vlocity_cmt__CpqCardinalityMessage__c":{}
      "vlocity_cmt__RecurringManualDiscount__c":{}
      "vlocity_cmt__IsChangesAllowed__c":{}
      "vlocity_cmt__CpqPricingMessage__c":{}
      "vlocity_cmt__OneTimeTotal__c":{}
      "vlocity_cmt__FulfilmentStatus__c":{}
      "vlocity_cmt__LineNumber__c":{}
      "vlocity_cmt__ServiceAccountId__c":{}
      "vlocity_cmt__RecurringCharge__c":{}
      "vlocity_cmt__OneTimeCharge__c":{}
      "vlocity_cmt__SubAction__c":{}
      "vlocity_cmt__CurrencyPaymentMode__c":{}
      "vlocity_cmt__ProductHierarchyGroupKeyPath__c":{}
      "vlocity_cmt__SupersededOrderItemId__c":{}
      "vlocity_cmt__RecurringTotal__c":{}
      "vlocity_cmt__SupplementalAction__c":{}
      "vlocity_cmt__Product2Id__c":{}
      "vlocity_cmt__OrderGroupId__c":{}
      "vlocity_cmt__Action__c":{}
      "Quantity":{}
      "vlocity_cmt__OneTimeManualDiscount__c":{}
      "OrderId":{}
      "vlocity_cmt__EffectiveQuantity__c":{}
      "vlocity_cmt__BillingAccountId__c":{}
      "vlocity_cmt__ProvisioningStatus__c":{}
      "vlocity_cmt__AssetReferenceId__c":{}
      "vlocity_cmt__InCartQuantityMap__c":{}
      "vlocity_cmt__FirstVersionOrderItemId__c":{}
      "PricebookEntryId":{}
      "vlocity_cmt__ProductHierarchyPath__c":{}
      "vlocity_cmt__RootItemId__c":{}
      "vlocity_cmt__CpqMessageData__c":{}
      "Id":{}
      "vlocity_cmt__RecurringCalculatedPrice__c":{}
      "vlocity_cmt__OneTimeCalculatedPrice__c":{}
      "productCategories":{}
      "vlocity_cmt__ServiceAccountId__r":{}
      "vlocity_cmt__BillingAccountId__r":{}
      "lineItems":{}
    }
  ]
}
```

**note:** To validate or price a bundle, pass the rootItemId instead of the itemId.

## Enabling Trim Mode

**Option 1: Per-Request (Recommended for Controlled Adoption)**

Enable Trim Mode for specific API calls using a query parameter:
`/services/apexrest/vlocity_cmt/v2/cpq/carts/{cartId}/items?gciTrimMode=true`
`/services/apexrest/vlocity_cmt/v2/cpq/carts/{cartId}/items?gciTrimMode=true&fields=UnitPrice,vlocity_cmt\_\_OneTimeCost\_\_c`

Use this approach for:

- Targeted integrations
- Specific UI components
- Testing and gradual rollout

**Option 2: Org-Wide Configuration**

Enable Trim Mode globally via CPQ configuration:

- Set `gciTrimMode = true` in CPQ Configuration Setup. This applies to all GetCartItems API calls across the organization.
- Configure field set:
  - Product2.Name
  - UnitPrice
  - TotalPrice
  - Description
    All responses include default fields, field set fields, and additional fields via fields parameter (if provided).

**important:** Trim Mode removes fields from the API response. Any code, UI, or integration that depends on those fields will break unless the fields are explicitly requested.

### Precedence Rules

| API Parameter | Config Setting | Result   |
| ------------- | -------------- | -------- |
| TRUE          | any            | Trim ON  |
| FALSE         | any            | Trim OFF |
| not provided  | TRUE           | Trim ON  |
| not provided  | false / unset  | Trim OFF |

The API parameter always takes precedence. Use `gciTrimMode = false` to override org-wide settings per request.

### Default Fields (Always Included)

These 22 fields are always present when trim mode is on, without needing to request them:

Id, RootItemId, ParentItemId, AssetReferenceId, LineNumber, Product2Id, PricebookEntryId, OrderId, QuoteId, OpportunityId, Quantity, Status, Action, IsRootItem,
ProductHierarchyPath, ProductHierarchyGroupKeyPath, BillingAccountId, ServiceAccountId, InCartQuantityMap, CpqMessageData, CpqCardinalityMessage, CpqPricingMessage

## Usage Examples

### Minimal Cart (Mobile Optimization)

`/services/apexrest/vlocity_cmt/v2/cpq/carts/{cartId}/items?gciTrimMode=true&fields=Product2.Name,TotalPrice`

Returns a lightweight payload (~24 fields vs 150+).

### Cost Analysis Dashboard

`/services/apexrest/vlocity_cmt/v2/cpq/carts/{cartId}/items?gciTrimMode=true&fields=UnitPrice,vlocity_cmt__OneTimeCost__c,vlocity_cmt__RecurringCost__c,vlocity_cmt__OneTimeMargin__c`

### Override Org-Wide Trim Mode

`/services/apexrest/vlocity_cmt/v2/cpq/carts/{cartId}/items?gciTrimMode=false`

Returns full response regardless of org settings.
