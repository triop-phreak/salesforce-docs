---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03c74a858b27c4470860d09fcd0063f980ce4b265b9b73cad10f0b5dbf324ed8
title: ProductDefinitionInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_productdefinitioninterface_656358.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productdefinitioninterface_656358.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b77571aa8240bc733080a6a7b904bf0729431c2cdd91ff72e75b843d4ad32595
description: Updates, deletes, and adds line items in an Opportunity, Order, or Quote.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ProductDefinitionInterface

Updates, deletes, and adds line items in an Opportunity, Order, or Quote.

**Type**

Strongly typed

**Triggered When**

The ProductDefinitionInterface is triggered when a create, replace, update, or delete action is taken in the Opportunity Manager, Order Manager, or Quote Manager. It is not triggered in the review cart.

**Called In**

The handleAction method calls the ProductDefinitionInterface. The following is one possible data flow when a Product is deleted from the cart:

1. deleteProductFromCart (ProductConfigurationController)
2. handleLineItemAction (ProductLineItemEventHandler)
3. handleAction (DefaultProductDefinitionImplementation)
4. deleteProduct
5. priceLineItems
6. priceLineItems (DefaultPriceImplementation)
7. getCartsItems

The following is one possible data flow when a Product is added to the cart:

1. addProductToCart (ProductConfigurationController)
2. handleLineItemAction (ProductLineItemEventHandler)
3. handleAction (DefaultProductDefinitionImplementation)
4. addLineItems
5. getProductHierarchy
6. priceLineItems
7. priceLineItems (DefaultPriceImplementation)
8. getCartsItems

The following is one possible data flow when a Product is configured from the Product list:

1. getContextProductHierarchy (ProductConfigurationController)
2. handleLineItemAction (ProductLineItemEventHandler)
3. handleAction (DefaultProductDefinitionImplementation)
4. getProductHierarchy

The following is one possible data flow when a Product is configured from the cart:

1. configureProductFromCart (ProductConfigurationController)
2. handleLineItemAction (ProductLineItemEventHandler)
3. handleAction (DefaultProductDefinitionImplementation)
4. configureCart
5. savePostConfigure (after making changes, user clicks the Save button)
6. getCartsItems

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389928e366">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389928e372">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d389928e366 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d389928e372 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">void handleAction(ProductLineItemActionParam productLineItemActionParam, Map outputMap)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultProductDefinitionImplementationDefaultProductDefinitionImplementation is used for all update, delete, and add line item actions for Opportunity, Order, and Quote.

**Other Implementations**

None

**Input Parameters**

productLineItemActionParam

Input parameters based on PriceBookEntry ID, LineItemID, action, and other internal parameters

**Output Parameters**

outputMap

Type: Map <String, Object>

List of items added or merged

**Sample Implementation**

```
global with sharing class DefaultProductDefinitionImplementation implements GlobalInterfaces.ProductDefinitionInterface {
   SObject parentItem {
      get;
      set;
   }
   SobjectType parentObjectTypeForPage;
   SObjectType lineItemTypeForPage = null;
   ProductLineItemActionParam productLineItemActionParam;
   Map<String, Object> outputMap;
   Id lnItemId {
      get;
      set;
   }
   Map<Id, List<Id>> parentProductToChildProds = new Map<Id, List<Id>> ();
   Map<String, ProductChildItem_c> parentChildToProductChildItemMap = new Map<String, ProductChildItem_c> ();
   Map<Id, Map<String, Object>> offerProdIdToInfoMap = new Map<Id, Map<String, Object>> ();
   /**
      @description Entry method of interface. Decides which of 5 operations to call.<br>
      All these methods take no parameters and return void. They operate on the variables within the class<br>
      - addLineItems()<br>
      - deleteProduct()<br>
      - updateQuantityInCart()<br>
      - configureCart()<br>
      - savePostConfigure()<br>
      @param productLineItemActionParam (ProductLineItemActionParam)
      @param outputMap (Map<String, Object>)
      @return void
      */
   global void handleAction(ProductLineItemActionParam productLineItemActionParam, Map<String, Object> outputMap) {
      Logger.err('Inside New handleAction of DefaultProductDefinitionImplementation');
      this.productLineItemActionParam = productLineItemActionParam;
      this.outputMap = outputMap;
      if (productLineItemActionParam.action.equalsIgnoreCase('AddLineItems')) {
         addLineItems();
      } else if (productLineItemActionParam.action.equalsIgnoreCase('Delete')) {
         deleteProduct();
      } else if (productLineItemActionParam.action.equalsIgnoreCase('UpdateQuantityInCart')) {
         updateQuantityInCart();
      } else if (productLineItemActionParam.action.equalsIgnoreCase('ConfigureCart')) {
         configureCart();
      } else if (productLineItemActionParam.action.equalsIgnoreCase('SavePostConfigure')) {
         savePostConfigure();
      } else if (productLineItemActionParam.action.equalsIgnoreCase('implicitSaveProduct')) {
         implicitSaveProduct();
      } else if (productLineItemActionParam.action.equalsIgnoreCase('getProductHierarchy')) {
         getProductHierarchy();
      }
   }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The DefaultProductDefinitionImplementation is more than 750 lines long. For the complete implementation, see the DefaultProductDefinitionImplementation Apex class. For more information, see Explore ImplementationsExplore Implementations.