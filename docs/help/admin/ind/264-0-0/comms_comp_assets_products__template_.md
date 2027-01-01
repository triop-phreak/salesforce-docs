---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8029d937ea28928fc5bd57c5dca820c16d893df51731e68dcde5e3efe9fb8c95
title: comp-assets-products (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_comp_assets_products__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e58154988311d261f1cd788344bc4c4d0fe602f8b3182d72aa0425c976abe40d
description: The comp-assets-products template renders the product assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# comp-assets-products (template)

The comp-assets-products template renders the product assets.

**Template Type**

Containers

**Code**

HTML, CSS/SCSS

**Image**

![This template is just a divider and looks like a horizontal line.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/assets_compassetsproductstemplate.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following change to the HTML in the Card Designer.

**First Change**

In CME Winter '18, keep the following:

```
<li class=""slds-tabs_default__item slds-text-heading_label"" title=""Item One"" role=""presentation"" ng-class=""{'slds-active' : tabSelected === 'Assets'}"" ng-click=""tabSelected = 'Assets'; importedScope.changeCustomView(1);"">
```

In CME Summer '18, replace the HTML above with the following HTML:

```
<li class="slds-tabs_default__item slds-text-heading_label" title="Item One" role="presentation" ng-class="{'slds-active' : tabSelected === 'Assets'}" ng-click="tabSelected = 'Assets'; importedScope.changeCustomView(1, true);">
```

**Second Change**

In CME Winter '18, keep the following:

```
<li class="slds-tabs_default__item slds-text-heading_label" title="Item One" role="presentation" ng-class="{'slds-active' : tabSelected === 'Promotions'}" ng-click="tabSelected = 'Promotions';  importedScope.changeCustomView(0)" ng-show="$root.customViews.cpqCustomViews.length >= 1 && attrs.promotionMode === 'on'">
```

In CME Summer '18, replace the above HTML with the following HTML:

```
<li class="slds-tabs_default__item slds-text-heading_label" title="Item One" role="presentation" ng-class="{'slds-active' : tabSelected === 'Promotions'}" ng-click="tabSelected = 'Promotions';  importedScope.changeCustomView(0, true)" ng-show="$root.customViews.cpqCustomViews.length >= 1 && attrs.promotionMode === 'on'">
```

**Third Change**

In CME Winter '18, keep the following:

```
<li class="slds-dropdown__item" role="presentation" ng-repeat="customView in $root.customViews.cpqCustomViews" ng-click="importedScope.changeCustomView($index)">
```

In CME Summer '18, replace the above HTML with the following HTML:

```
<li class="slds-dropdown__item" role="presentation" ng-repeat="customView in $root.customViews.cpqCustomViews" ng-click="importedScope.changeCustomView($index, false)">
```

**Fourth Change**

In CME Winter '18, keep the following:

```
<button class="slds-button slds-button_neutral" ng-click="importedScope.assetChangeToQuote(attrs.accountId, attrs.assetIncludeType)" ng-disabled="!$root.vlocityAssets.enableChangeToCartButton">
```

In CME Summer '18, replace the above HTML with the following HTML:

```
<button class="slds-button slds-button_neutral" ng-click="importedScope.assetChangeToQuote(attrs.accountId, attrs.assetIncludeType)" ng-disabled="!importedScope.enableAssetButtons.changeToCartButton">
```

**Fifth Change**

In CME Winter '18, keep the following:

```
<button class="slds-button slds-button_neutral" ng-click="importedScope.assetChangeToOrder()" ng-disabled="!$root.vlocityAssets.enableChangeToCartButton">
```

In CME Summer '18, replace the above HTML with the following HTML:

```
<button class="slds-button slds-button_neutral" ng-click="importedScope.assetChangeToOrder()" ng-disabled="!importedScope.enableAssetButtons.changeToCartButton">
```

**Sixth Change**

In CME Winter '18, keep the following:

```
<button class="slds-button slds-button_neutral" ng-click="importedScope.assetMove()" ng-disabled="!$root.vlocityAssets.enableMoveButton">
```

In CME Summer '18, replace the above HTML with the following HTML:

```
<button class="slds-button slds-button_neutral" ng-click="importedScope.assetMove()" ng-disabled="!importedScope.enableAssetButtons.moveButton">
```