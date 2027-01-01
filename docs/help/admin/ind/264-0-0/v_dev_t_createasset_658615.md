---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42c628d691a729dcea95790ea8202aba1885ddeb540900ca23dc961d0d086d34
title: CreateAsset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_createasset_658615.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_createasset_658615.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67848cd4f643603422269a6ed52f0ff245931e723150efeaf69ff435cb5164b2
description: CreateAsset is a virtual class that creates an order with the listed account ID.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CreateAsset

CreateAsset is a virtual class that creates an order with the listed account ID.

If the context ID is an asset ID, then CreateAsset adds it to the list of assets in a quote or an order. If the account ID is defined, CreateAsset shows all assets from this account to select. If the order ID is present in the inputMap, then CreateAsset adds the order item to this order. The output is `OrderId`—the newly created order ID—and `OrderNumber`.

**Interface**

ConfigurePriceQuoteControllerInterfaceConfigurePriceQuoteControllerInterface

**Sample Code**

```
global with sharing virtual class CreateAsset implements GlobalInterfaces.ConfigurePriceQuoteControllerInterface
{
   public ObjectCopier createCpq(Id parentItemId, SObject parentItem, List<ItemWrapper> displayItemsList)
   {
      string ns = ApplicationUtilities.getNamespacePrefix();
      List<SObject> clonedObjects;
      ObjectCopier oc = new  ObjectCopier();
      oc.NewObjectId = '';
      oc.Status = '';
      return oc;
   }
}
```

**Related Implementations**

- CreateOrderCreateOrder
- CreateQuoteCreateQuote
- SyncToOpportunitySyncToOpportunity