---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab54e08c445c2c316a11b0ed443b93c4b81ddfe2b8a0de5115fd572ba2cbcf50
title: ObjectCopierInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_objectcopierinterface_655377.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_objectcopierinterface_655377.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34eceb7e02bcad87127e8fd11f4abcb9ec2bc513f025ff343df9523b9f94a7d4
description: Initiate creating or updating the header record and its child items in the quote process.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ObjectCopierInterface

Initiate creating or updating the header record and its child items in the quote process.

ObjectCopierInterface supports the following scenarios:

- Creating a quote and its line items from an opportunity and its line items
- Creating an order and its line items from a quote and its line items
- Updating an account and its assets from an order and its line items
- Synchronizing a quote and its line items with an existing opportunity

ObjectCopierInterface operates dynamically on multiple objects for multiple purposes. You typically will not need to customize or modify the standard ObjectCopierInterface functionality.

## Type

Strongly typed

## Triggered When

The ObjectCopierInterface is triggered when creating a quote from an opportunity, an order from a quote, or an asset from an Order. It is also triggered when synchronizing a quote with an opportunity.

## Called In

When Vlocity Cart, Opportunity Manager, Order Manager, or Quote Manager initiates any of the triggering events, ConfigurePriceQuoteEventHandler calls the ObjectCopierInterface.

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159573e101">Access</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159573e103">Signature</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d159573e101 ">
              <p style="margin-bottom:0;">global</p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d159573e103 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">ObjectCopier copyObject(Id parentItemId, String action)</code></pre>
            </td>
          </tr>
        </tbody>
      </table>

## Default Implementation

The DefaultObjectCopierImplementation copies over objects and their children. The input is a parentItemId and an action that must be taken on the parentItemId. It returns an ObjectCopier object that has the newObjectId and the status of the copy.

**Other Implementations**

None

## Input Parameters

parentItemId

Required

Type: Id

The ID of the parent item to clone

action

Required

Type: String

The action to perform or the string can be empty

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

When calling ObjectCopierInterface to sync a quote to an opportunity, the value of action parameter must be `SyncToQuote`.

## Output Parameters

ObjectCopier

Object information

## Sample Implementation

The following code does not include a namespace. You must change any referenced package component to refer to the appropriate namespace.

```
global with sharing virtual class SampleObjectCopierImplementation implements GlobalInterfaces.ObjectCopierInterface {
   global ObjectCopier copyObject(Id parentItemId, String action) {
      SobjectType parentObjectType = parentItemId.getSObjectType();
      Sobject parentItem = getParentItem(parentObjectType, parentItemId);
      try {
         if (parentObjectType == Opportunity.SObjectType) {
            //Create header object
            Quote quote = new Quote();
            quote.name = (String) parentItem.get('Name');
            quote.OpportunityId = (Id) parentItem.get('Id');
            quote.Pricebook2Id = (Id) parentItem.get('Pricebook2Id');
            upsert quote;
            //Add code to clone the line items
            ObjectCopier objectCopierInstance = new ObjectCopier();
            objectCopierInstance.NewObjectId = new PageReference('/' + quote.Id).getURL();
            return objectCopierInstance;
         } else if (parentObjectType == Quote.SObjectType) {
            //Replicate desired behavior
         } else if (parentObjectType == Order.SObjectType) {
         }
      } catch (Exception e) {
         ObjectCopier objectCopierInstance = new ObjectCopier();
         objectCopierInstance.NewObjectId = '';
         objectCopierInstance.Status = e.getMessage();
         return objectCopierInstance;
      }
   }
   private SObject getParentItem(SobjectTyoe objectType, Id objectId) {
      String query = 'Select ' + String.join(new List<String> (objectType.getDescribe().fields.getMap().keyset()), ',');
      query += ' FROM ' + objectType;
      query += ' WHERE Id = :objectId';
      query += ' LIMIT 1';
      return Database.query(query);
   }
}
```