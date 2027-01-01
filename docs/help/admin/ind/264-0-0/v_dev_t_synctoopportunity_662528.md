---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1bc6e4e9139b7383f8a583605fe530d29b3c0cb52c6b847f71717790d36da2e
title: SyncToOpportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_synctoopportunity_662528.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_synctoopportunity_662528.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8398e79d65d573732f7de490a2d7884dfb5a8d6cbed3a776a6f72e8205b5d1a6
description: Synchronize the line items of a quote to its parent opportunity, deleting existing opportunity line items and copying existing quote line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# SyncToOpportunity

Synchronize the line items of a quote to its parent opportunity, deleting existing opportunity line items and copying existing quote line items.

**Interface**

[ConfigurePriceQuoteControllerInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_configurepricequotecontrollerinterface_653027.htm&release=264.0.0&type=5 "Create objects at run time depending on the parentItem type. It creates quotes, orders, or assets and also syncs a quote to an opportunity. Any future syncing operations between opportunity, quote, order, and asset must be done by implementing the ConfigurePriceQuoteControllerInterface.")

**Sample Code**

```
/***
* @group Implementations
*
* @description strongly typed interface: ConfigurePriceQuoteControllerInterface <br>
* <1>Intro and Purpose: Synchronize quote back to parent oppty. <br>
*   This code is a wrapper to call the SyncQuoteToOpptyInterface which is where customer modifications would likely happen<br>
* <2>Triggering the Interface: Sync to Opportunity button on Quote > Review Cart <br>
* <3> Other Implementations: There are other uses of this wrapper class.  For example CreateOrders.cls. <br>
*  But there are no additional implementations for Syncing a Quote to an Oppty
**/
global with sharing class SyncToOpportunity implements GlobalInterfaces.ConfigurePriceQuoteControllerInterface
{
   /**
   * @description  Entry method of interface. Called by button on Quote: "Sync To Opportunity"
   * @param parentItemId (Id) ie QuoteId
   * @param parentItem (SObject) ie Quote
   * @param displayItemsList (List<ItemWrapper>) ie LineItems from quote
   * @return ObjectCopier which contains the page reference to the Oppty that you are syncing to.
   */
   global ObjectCopier createCpq(Id parentItemId, SObject parentItem, List<ItemWrapper> displayItemsList)
   {
      ObjectCopier oc = new  ObjectCopier();
      Savepoint sp = Database.setSavepoint();
      system.debug(':::parentItemId:' + parentItemId + ' displayItemsList: ' + displayItemsList);
      try
      {
         string ae = CustomSettingsUtilities.getCustomClassImplemenationName('SyncQuoteToOppty');
         Type t = Type.forName(ae);
         system.debug(':::t in SyncToOpportunity:' + t);
         //Use interface so customers can modify logic
         try
         {
            GlobalInterfaces.SyncQuoteToOpptyInterface syncQuoteInterface = (GlobalInterfaces.SyncQuoteToOpptyInterface)t.newInstance();
            oc = syncQuoteInterface.createCpq(parentItemId, parentItem, displayItemsList);
         }
         catch(Exception e)
         {
            string message = 'Invalid implementation: SyncQuoteToOptyInterface';
            Logger.err(new  InvalidImplementationException(message));
            ApexPages.addMessages(new  InvalidImplementationException(message));
            return oc;
         }
         return oc;
      }
      catch(Exception e)
      {
         Database.rollback(sp);
         oc.NewObjectId = '';
         oc.Status = e.getMessage();
         return oc;
      }
   }
   public class InvalidImplementationException extends Exception
   {
   }
}
```

**Related Implementations**

- CreateAssetCreateAsset
- CreateOrderCreateOrder
- CreateQuoteCreateQuote