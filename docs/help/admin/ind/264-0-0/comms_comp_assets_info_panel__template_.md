---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6856215f1756d648a32ad9dba3d8dad6b7f91ff62f73bc768dfd26e7f7cc682
title: comp-assets-info-panel (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_comp_assets_info_panel__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62491eb034068f08b0a3ababbd4c04f9bdf73bf1d5400c13150e613b13db460
description: The comp-assets-info-panel template renders the information panel in the cards-based Assets and Review Cart Visualforce pages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# comp-assets-info-panel (template)

The comp-assets-info-panel template renders the information panel in the cards-based Assets and Review Cart Visualforce pages.

The comp-assets-info-panel template provides multi-language support translation for Attribute Category Name, Attribute Name, and Attribute Value for attribute types.

**Template Type**

Containers

**Code**

HTML, CSS/SCSS

**Image**

![The panel has an X for closing, a scrollbar, and an Additional Setting header below the main canvas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/reviewcart_compassetsinfopaneltemplate.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

**First Change**

In CME Winter '18, keep the following:

```
<h3>{{attributeObj.Name}}</h3>
```

In CME Summer '18, replace the HTML above with the following HTML to use translation features:

```
<h3 cpq-translate="AttributeCategory.Name">{{attributeObj.Name}}</h3>
```

**Second Change**

In CME Winter '18, keep the following:

```
<span class="slds-form-element__label slds-text-body_regular">{{attribute.label}}:</span>
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<span class="slds-form-element__label slds-text-body_regular" cpq-translate="Attribute.Name"> {{attribute.label}}
</span>
```

**Third Change**

In CME Winter '18, keep the following:

```
<span ng-if="attribute.inputType !== 'dropdown' && attribute.inputType !=='radio' && attribute.inputType !=='checkbox' && attribute.inputType !=='date'">
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<span ng-if="attribute.inputType !== 'dropdown' && attribute.inputType !=='radio' && attribute.inputType !=='checkbox' && attribute.inputType !=='date'" cpq-translate="Attribute.Value">
```

**Fourth Change**

In CME Winter '18, keep the following:

```
<span ng-repeat="valueObj in attribute.values" ng-if="valueObj.value === attribute.userValues">
{{valueObj.label}}
</span>
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<span ng-repeat="valueObj in attribute.values" ng-if="valueObj.value === attribute.userValues">
{{valueObj.label | CPQTranslateFilter:'Attribute.Name' }}
</span>
```

**Fifth Change**

In CME Winter '18, keep the following:

```
<span ng-if="!$first">, </span>{{valueObj.label}}
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<span ng-if="!$first">, </span>
<span cpq-translate="Attribute.Name">{{valueObj.label}}</span>
```

**Sixth Change**

In CME Winter '18, keep the following:

```
<span  ng-if="!$first">, </span>{{valueObj.label}}
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<span  ng-if="!$first">, </span><span cpq-translate="Attribute.Name">{{valueObj.label}}</span>
```

**Seventh Change**

In CME Winter '18, keep the following:

```
<span ng-if="!attribute.multiselect && attribute.inputType ==='checkbox'">
```

In CME Summer '18, replace the above HTML with the following HTML to use translation features:

```
<span ng-if="!attribute.multiselect && attribute.inputType ==='checkbox'" cpq-translate="Attribute.Value">"
```