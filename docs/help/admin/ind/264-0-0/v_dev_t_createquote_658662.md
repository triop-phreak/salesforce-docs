---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aebe08fb9aa04debc3891e00848eb6cb46cc55438e1e6a8195ecb655a0c67ed5
title: CreateQuote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_createquote_658662.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_createquote_658662.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a323e46393e3ea6ab8643ca222c05302aff31bb47edd6c75c74553d53118f21f
description: CreateQuote is a virtual class that creates quotes and quote line items from the associated opportunity and opportunity line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CreateQuote

CreateQuote is a virtual class that creates quotes and quote line items from the associated opportunity and opportunity line items.

**Interface**

ConfigurePriceQuoteControllerInterfaceConfigurePriceQuoteControllerInterface

**Sample Code**

```
global with sharing class CreateQuote implements GlobalInterfaces.ConfigurePriceQuoteControllerInterface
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

- CreateAssetCreateAsset
- CreateOrderCreateOrder
- SyncToOpportunitySyncToOpportunity