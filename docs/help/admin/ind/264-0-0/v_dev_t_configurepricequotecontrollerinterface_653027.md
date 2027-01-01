---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8ce10a967e8d53fe3f8e0c1d99486af85b01175abcc763fcdd634ad841d0b7e
title: ConfigurePriceQuoteControllerInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_configurepricequotecontrollerinterface_653027.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_configurepricequotecontrollerinterface_653027.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30dadefcf6e1933942273d079c954ab74eec02f0844bfa86d9b54003d796554d
description: Create objects at run time depending on the parentItem type. It creates quotes, orders, or assets and also syncs a quote to an opportunity. Any future syncing operations between opportunity, quote, order, and asset must be done by implementing the ConfigurePriceQuoteControllerInterface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ConfigurePriceQuoteControllerInterface

Create objects at run time depending on the parentItem type. It creates quotes, orders, or assets and also syncs a quote to an opportunity. Any future syncing operations between opportunity, quote, order, and asset must be done by implementing the ConfigurePriceQuoteControllerInterface.

**Type**

Strongly typed

**Triggered When**

The ConfigurePriceQuoteControllerInterface is triggered when the user clicks the **Create Opportunity**, **Create Order**, **Create Quote**, **Create Asset**, or **Synchronize** button in the Opportunity Manager, Order Manager, Quote Manager, or Vlocity Cart.

**Called In**

When the header object type is determined, the DefaultObjectCopier class calls the ConfigurePriceQuoteControllerInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197858e81">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197858e86">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d197858e81 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d197858e86 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">ObjectCopier createCpq(Id parentItemId, SObject parentItem, List&lt;ItemWrapper&gt; displayItemsList)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

Multiple: the active implementation is selected from the following list, based on the header object type:

- CreateAssetCreateAsset
- CreateOrderCreateOrder
- CreateQuoteCreateQuote
- SyncToOpportunitySyncToOpportunity

**Other Implementations**

- CreateAsset is a virtual class.
- CreateOrder is a virtual class.
- CreateQuote is a virtual class.
- SyncToOpportunity clones a quote and its line items to an opportunity and its line items.

**Input Parameters**

parentItemId

Required

Type: Id

The header ID—opportunity, order, quote, or account

parentItem

Required

The header sObject—Opportunity, Order, Quote, or Account

displayItemsList

Required

List of child item wrappers

**Output Parameters**

ObjectCopier

Required

ObjectCopier object that holds the link to the newly created header object (`NewObjectId`) and a status message (`Status`).

**Sample Implementation**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following code does not include a namespace. You must change any referenced package component to refer to the appropriate namespace.

```
global class SampleCPQControllerImplementation implements GlobalInterfaces.ConfigurePriceQuoteControllerInterface
{
   global ObjectCopier createCpq(Id parentItemId, SObject parentItem, List<ItemWrapper> displayItemsList)
   {
   }
}
```