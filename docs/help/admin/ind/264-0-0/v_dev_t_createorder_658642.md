---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2835325c6379c759bb736cf49824d10101210c8817be0e30e9f78078b320e04
title: CreateOrder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_createorder_658642.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_createorder_658642.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7ee2eaa4fa5b989decc92b1d30d9ad17adacefae39eecff36a92a00703034d5
description: CreateOrder is a virtual class that creates orders and order line items from the associated quotes and quote line items. The new order is associated with the account ID in the associated quote.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CreateOrder

CreateOrder is a virtual class that creates orders and order line items from the associated quotes and quote line items. The new order is associated with the account ID in the associated quote.

**Interface**

ConfigurePriceQuoteControllerInterfaceConfigurePriceQuoteControllerInterface

**Sample Code**

```
global with sharing class CreateOrder implements GlobalInterfaces.ConfigurePriceQuoteControllerInterface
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