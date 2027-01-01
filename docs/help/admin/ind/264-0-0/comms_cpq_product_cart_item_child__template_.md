---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf9dd8d47b00426ff2f8839c06587b0b8e696b7692489c575e3cd5da2850356
title: cpq-product-cart-item-child (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_cart_item_child__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a0db297f12d8059949a3ae46370b8ab337690cb21abae56f686dbfa8bf827ad
description: The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-cart-item-child (template)

The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The cpq-product-cart-item-child template was once named cpq-cart-item-product-children.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-product-cart-item-child has been changed:

- Provides multi-language support to translate Product Name and Promotion Name.
- Disables manual adjustment and payment choice buttons when an order is active.
- Disables the icons for manual adjustment, payment choice, and detail pricing information, using the new function `checkActionsAndCardinality` when viewing the line item in the dialog box.

**Template Type**

Layout

**Code**

Parent

**Image**

![A product with two child products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_productchilditem.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

**First Change**

```
<div ng-if="customField.name === 'Name'" class="cpq-item-child-product-name-wrapper">
  <button ng-click="childProdState.show = importedScope.determineChildProdOpenOrCloseAfterClick(childProd, childProdState.show); importedScope.fullScreen(attrs.ariaLevel, childProdState.show)" class="slds-button cpq-item-has-children" aria-controls="tree0-node1" ng-hide="importedScope.determineIfChildProdOpenOrCloseIconShouldBeHidden(childProd)" ng-init="childProdState.show = importedScope.determineChildProdOpenOrCloseInitially(childProd)">
	<slds-button-svg-icon sprite="'utility'" size="'small'" icon="'switch'" extra-classes="'slds-button__icon_left'" ng-class="{'cpq-fix-slds-close-switch' : !childProdState.show}"></slds-button-svg-icon>
	<span class="slds-assistive-text">Toggle</span>
	<span class="cpq-product-name js-cpq-cart-product-hierarchy-path-{{childProd.productHierarchyPath}}">{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</span>
	<span title="{{childProd[$root.nsPrefix+'Action__c'].value}}">
		<slds-button-svg-icon sprite="'utility'" size="'small'" icon="'bookmark'" extra-classes="'slds-button__icon_left'" class="cpq-product-item-bookmark-{{childProd[$root.nsPrefix+'Action__c'].value.toLowerCase() || 'null'}}"></slds-button-svg-icon>
	</span>
  </button>
  <div class="cpq-item-no-children" ng-show="!importedScope.checkIfChildProdHasChildren(childProd)">
{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}
	<span title="{{childProd[$root.nsPrefix+'Action__c'].value}}">
		<slds-button-svg-icon sprite="'utility'" size="'small'" icon="'bookmark'" extra-classes="'slds-button__icon_left'" class="cpq-product-item-bookmark-{{childProd[$root.nsPrefix+'Action__c'].value.toLowerCase() || 'null'}}"></slds-button-svg-icon>
	</span>
  </div>
</div>
<div ng-if="customField.name === 'Name'" class="cpq-product-name-block cpq-item-child-product-name-wrapper">
  <button ng-click="childProdState.show = importedScope.determineChildProdOpenOrCloseAfterClick(childProd, childProdState.show); importedScope.fullScreen(attrs.ariaLevel, childProdState.show)" class="slds-button cpq-item-has-children" aria-controls="tree0-node1" ng-hide="importedScope.determineIfChildProdOpenOrCloseIconShouldBeHidden(childProd)" ng-init="childProdState.show = importedScope.determineChildProdOpenOrCloseInitially(childProd)">
	<slds-button-svg-icon sprite="'utility'" size="'small'" icon="'switch'" extra-classes="'slds-button__icon_left slds-float_left'" ng-class="{'cpq-fix-slds-close-switch' : !childProdState.show}"></slds-button-svg-icon>
	<span class="slds-assistive-text">Toggle</span>
	<span class="cpq-product-name js-cpq-cart-product-hierarchy-path-{{childProd.productHierarchyPath}}" cpq-translate="Product2.Name">{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</span>
  </button>
  <div class="cpq-item-no-children" ng-show="!importedScope.checkIfChildProdHasChildren(childProd)" cpq-translate="Product2.Name">
{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}
</div>
  <!-- Icons -->
  <div class="cpq-product-icon-block">
	<div title="{{childProd[$root.nsPrefix+'Action__c'].value}}">
		<slds-button-svg-icon sprite="'utility'" size="'small'" icon="'bookmark'" class="cpq-product-item-bookmark-{{childProd[$root.nsPrefix+'Action__c'].value.toLowerCase() || 'null'}}"></slds-button-svg-icon>
	</div>
  </div>
</div>
```

**Second Change**

```
<button class="slds-button slds-button_icon-border" aria-haspopup="true"
title="{{::importedScope.customLabels.CPQPaymentChoice}}"
ng-if="childProd[customField.fieldName]['actions']['switchpaymentmode']"

<button class="slds-button slds-button_icon-border" aria-haspopup="true"
title="{{::importedScope.customLabels.CPQPaymentChoice}}"
ng-if="childProd[customField.fieldName]['actions']['switchpaymentmode']"
ng-disabled="obj.orderActive"
```

**Third Change**

```
<div class="slds-popover__body cpq-price-actions-popover__body">
  <div class="slds-button-group" role="group">
    <button class="slds-button slds-button_icon-border" ng-disabled="obj.orderActive"
title="{{::importedScope.customLabels.CPQChangePrice}}"
ng-if="childProd[customField.fieldName]['actions']['applyadjustment']"
ng-click="importedScope.openAdjustmentModal(childProd[customField.fieldName], 'applyadjustment', childProd)">
      <div class="slds-popover__body cpq-price-actions-popover__body">
	<div class="slds-button-group" role="group">
	  <button class="slds-button slds-button_icon-border"
title="{{::importedScope.customLabels.CPQChangePrice}}"
ng-if="childProd[customField.fieldName]['actions']['applyadjustment']"
ng-disabled="obj.orderActive"
```

**Fourth Change**

```
<button class="slds-button slds-button_icon-border" aria-haspopup="true"
title="{{::importedScope.customLabels.CPQPaymentChoice}}"
ng-if="childProd[customField.fieldName]['actions']['switchpaymentmode']"

<button class="slds-button slds-button_icon-border" aria-haspopup="true"
title="{{::importedScope.customLabels.CPQPaymentChoice}}"
ng-if="childProd[customField.fieldName]['actions']['switchpaymentmode']"
ng-disabled="obj.orderActive"
```

**Fifth Change**

```
<div ng-repeat="promoItem in childProd[customField.fieldName].records" ng-attr-title="{{promoItem.Name}}" class="cpq-promo-text-wrap"
ng-class="{'cpq-promo-name-strike': importedScope.isPromoActionDisconnect(promoItem)}">
{{promoItem.Name}}{{$last ? '' : ', '}}

  <div ng-repeat="promoItem in childProd[customField.fieldName].records" ng-attr-title="{{promoItem.Name}}" class="cpq-promo-text-wrap"
ng-class="{'cpq-promo-name-strike': importedScope.isPromoActionDisconnect(promoItem)}">
    <span cpq-translate="Promotion.Name">{{promoItem.Name}}
    </span>
{{$last ? '' : ', '}}
  </div>
```

**Sixth Change**

```
<button cpq-dropdown-handler="lineActions.show = false" aria-haspopup="true"
class="slds-button slds-button_icon-border-filled cpq-item-actions-dropdown-button"
title="{{::importedScope.customLabels.CPQShowActions}}"
ng-if="(childProd.actions.updateitems && !attrs.lineItemModal) || (childProd.actions.addtocart && importedScope.checkCardinalityForAdd(obj, childProd)) || (childProd.actions.cloneitem && importedScope.checkCardinalityForClone(obj, childProd)) || importedScope.checkCardinalityForDelete(obj, childProd)"

<button cpq-dropdown-handler="lineActions.show = false" aria-haspopup="true"
class="slds-button slds-button_icon-border-filled cpq-item-actions-dropdown-button"
title="{{::importedScope.customLabels.CPQShowActions}}"
ng-if="importedScope.checkActionsAndCardinality(obj, childProd, attrs.lineItemModal)"
```

**Seventh Change**

```
<button ng-click="childProdState.show = !childProdState.show; importedScope.fullScreen(attrs.ariaLevel, childProdState.show)" class="slds-button cpq-item-has-children" aria-controls="tree0-node1" ng-hide="!(childProd.lineItems.records || childProd.childProducts.records || childProd.productGroups.records)">
  <slds-button-svg-icon sprite="'utility'" size="'small'" icon="'switch'" extra-classes="'slds-button__icon_left'" ng-class="{'cpq-fix-slds-close-switch' : !childProdState.show}"></slds-button-svg-icon>
  <span class="slds-assistive-text">Toggle</span>
  <span class="cpq-product-name">{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</span>
</button>
<div class="cpq-item-no-children" ng-show="!(childProd.lineItems.records || childProd.childProducts.records || childProd.productGroups.records)">{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</div>
<button ng-click="childProdState.show = !childProdState.show; importedScope.fullScreen(attrs.ariaLevel, childProdState.show)" class="slds-button cpq-item-has-children" aria-controls="tree0-node1" ng-hide="!(childProd.lineItems.records || childProd.childProducts.records || childProd.productGroups.records)">
  <slds-button-svg-icon sprite="'utility'" size="'small'" icon="'switch'" extra-classes="'slds-button__icon_left'" ng-class="{'cpq-fix-slds-close-switch' : !childProdState.show}"></slds-button-svg-icon>
  <span class="slds-assistive-text">Toggle</span>
  <span class="cpq-product-name" cpq-translate="Product2.Name">{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</span>
</button>
<div class="cpq-item-no-children"
ng-show="!(childProd.lineItems.records || childProd.childProducts.records || childProd.productGroups.records)"
cpq-translate="Product2.Name">
{{(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}
</div>
```

**Eighth Change**

```
<span ng-class="{'cpq-item-no-children' : !importedScope.checkIfChildProdHasChildren(childProd)}">{{::(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</span>
<span ng-class="{'cpq-item-no-children' : !importedScope.checkIfChildProdHasChildren(childProd)}"
cpq-translate="Product2.Name">{{::(childProd.PricebookEntry.Product2.Name || childProd.Product2.Name)}}</span>
```