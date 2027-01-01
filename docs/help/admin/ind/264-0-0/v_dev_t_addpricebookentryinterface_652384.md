---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 813575e696801c13dd0a7fe058b9073f0aaa3e7335e5b032433559f4ddce836d
title: AddPricebookEntryInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_addpricebookentryinterface_652384.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_addpricebookentryinterface_652384.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19aba330a2b089ffb39c1949a378cd61595954fcf2e47a82f7ed7c6699c4fce
description: AddPricebookEntryInterface prevents an error from occurring when a child product, which has already been added as part of a parent product, does not have a price book entry. It is used especially for bundled child products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AddPricebookEntryInterface

AddPricebookEntryInterface prevents an error from occurring when a child product, which has already been added as part of a parent product, does not have a price book entry. It is used especially for bundled child products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The parent product has a price book entry, but the child product does not.

**Type**

Strongly typed

**Triggered When**

If a product is not associated with a price book entry, the AddPricebookEntryInterface is triggered when bundles are created and when bundles are added to a line item.

**Called In**

The `LineItemUtility` class calls AddPricebookEntryInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360503e67">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360503e72">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d360503e67 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d360503e72 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">static PricebookEntry addPricebookEntry(Id product2Id, Id pricebook2Id)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultAddPricebookEntryImplementationDefaultAddPricebookEntryImplementation adds necessary price book entries with a $0.00 price for the product when the `PricebookEntry` value is null.

**Other Implementations**

None

**Input Parameters**

product2Id

Required

Type: Id

The ID of the child product to add to the price book

Pricebook2Id

Required

Type: Id

The ID of the Price Book to which the child Product should be added

**Output Parameters**

PricebookEntry

Resulting new price book entry, passed back to the calling process

**Sample Implementation**

```
global class DefaultAddPricebookEntryImplementation implements GlobalInterfaces.AddPricebookEntryInterface
{
   public static PricebookEntry addPricebookEntry(Id product2Id, Id pricebook2Id)
   {
      ID stdId;
      if(Test.isRunningTest())
      {
         Pricebook2 stdBook = new  Pricebook2(Id = Test.getStandardPricebookId(), Name = 'TestPricebook', IsActive = true);
         stdId = Test.getStandardPricebookId();
         System.debug(':::stdId: ' + stdId);
      }
      else
      {
         LIST<Pricebook2> stdBook = [SELECT
            Id
         FROM
            Pricebook2
         WHERE
            isStandard = true
         LIMIT 1];
         stdId = stdBook[0].Id;
      }
      LIST<PricebookEntry> standardQuery = [SELECT
            Id,
            UnitPrice,
            RecurringPrice__c
      FROM
         PricebookEntry
      WHERE
         Pricebook2Id = : stdId AND Product2Id = : product2Id
      LIMIT 1];
      /* you will usually need to create an entry in the Standard Pricebook as well
      *as the Pricebook that was passed into the implementation
      */
      PricebookEntry stdEntry = new  PricebookEntry();
      stdEntry.Pricebook2Id = stdId;
      stdEntry.Product2Id = product2Id;
      stdEntry.IsActive = true;
      stdEntry.UseStandardPrice = false;
      if(standardQuery.size() == 0)
      {
         System.debug(':::Std.size:0');
         stdEntry.UnitPrice = 0;
         stdEntry.RecurringPrice__c = 0;
         Insert stdEntry;
      }
      else
      {
         stdEntry.UnitPrice = standardQuery[0].UnitPrice;
         stdEntry.RecurringPrice_c = standardQuery[0].RecurringPrice_c;
      }
      System.debug(':::UnitPrice: ' + stdEntry.UnitPrice);
      PricebookEntry pricebookEntry = new  PricebookEntry(Pricebook2Id = pricebook2Id, Product2Id = product2Id, UnitPrice = stdEntry.UnitPrice, RecurringPrice_c = stdEntry.RecurringPrice_c, IsActive = true, UseStandardPrice = false);
      Insert pricebookEntry;
      return (pricebookEntry);
   }
}
```