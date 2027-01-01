---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f830197937dd79705b174e56506c822a8281b285d43db4b29975d9e2c913ea
title: cpq-product-config-custom-action (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_config_custom_action__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d7db423f17c44447fd755b0b2a94cfcb4eba14b48348577fc0708be68acdc07
description: The cpq-product-config-custom-action template is associated with the cpq-product-config-custom-action layout. It provides a very basic structure on which you can base custom actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-config-custom-action (template)

The cpq-product-config-custom-action template is associated with the cpq-product-config-custom-action layout. It provides a very basic structure on which you can base custom actions.

In the example provided, any attribute in the Cat3 category uses the custom action to automatically generate a phone number or to look phone numbers up using a custom Visualforce page.

**Type**

Containers

**Code**

HTML, CSS/SCSS

**Example HTML**

```
<div class="slds-grid slds-grid--vertical cpq-product-cart-config">
   <div class="slds-col slds-no-flex cpq-product-cart-config-header">
      <div class="slds-grid slds-grid--align-end">
         <button class="slds-button slds-button--icon" ng-click="importedScope.close()">
            <slds-button-svg-icon sprite="'utility'" size="'large'" icon="'close'"></slds-button-svg-icon>
            <span class="slds-assistive-text">Close</span>
         </button>
      </div>
</div>
<!-- scroll class is added for ionic scroll-->
<div class="slds-col cpq-product-cart-config-form scroll">
   <div>
      <div ng-if="importedScope.attributesObj && importedScope.attributesObj.length > 0 && !importedScope.reRenderAttributesForm">
         <vlocity-dynamic-form name="productconfig" form-on-change="importedScope.getModifiedAttributes(e, null, true);"
            ng-model="importedScope.attributesObj" map-object="{{importedScope.mapObject()}}" class="slds-form--stacked" form-auto-save="true">
         </vlocity-dynamic-form>
      </div>
      <div ng-if="importedScope.attributesObj && importedScope.attributesObj.length === 0">
         No configurable attributes for this item.
      </div>
   </div>
   <div class="slds-m-top--x-large" ng-init="showInfo = true">
      <div class="slds-section" ng-class="{'slds-is-open': showInfo, 'slds-is-closed': !showInfo}">
         <h3 href="javascript:void(0);" class="slds-section__title" ng-click="showInfo = !showInfo">
            <button type="button" class="slds-button slds-section__title-action">
               <slds-button-svg-icon sprite="'utility'" icon="'switch'" extra-classes="'slds-section__title-action-icon slds-button__icon--left'"></slds-button-svg-icon>
            Additional Setting
         </button>
      </h3>
      <div class="slds-section__content">
         <div class="slds-form--stacked">
            <div class="slds-form-element" ng-repeat="lookupItem in importedScope.lookupItemList">
               <span class="slds-form-element__label slds-text-body--regular">{{::lookupItem.label}}</span>
               <div class="slds-form-element__control slds-input-has-fixed-addon">
                  <span class="slds-form-element__static">{{lookupItem.displayValue}}</span>
                  <span class="slds-form-element__addon">
                     <button type="button" class="slds-button slds-p-horizontal--xx-small" ng-click="importedScope.launchLineItemLookup(lookupItem)">
                     <slds-button-svg-icon sprite="'utility'" icon="'edit'"></slds-button-svg-icon>
                     <span class="slds-assistive-text">Display Lookup Values</span>
                     </button>
                </span>
            </div>
         </div>
         <div class="slds-form-element" ng-repeat="editableItem in importedScope.editableItemList">
            <label class="slds-form-element__label">{{::editableItem.label}}<span ng-if="editableItem.dataType === 'PERCENT'"> %</span></label>
            <div class="slds-form-element__control">
               <input ng-if="::editableItem.dataType === 'STRING'" type='text' class="slds-input" ng-model='editableItem.value' ng-model-options="{ updateOn: 'default blur', debounce: { 'default': 800, 'blur': 0 } }"
               ng-change="importedScope.refreshEditableField(editableItem , true);"/>
               <input ng-if="::(editableItem.fieldName === 'Quantity' || editableItem.dataType === 'CURRENCY' || editableItem.dataType === 'PERCENT')" type='number' step='any' class="slds-input" ng-model='editableItem.value'  ng-model-options="{ updateOn: 'default blur', debounce: { 'default': 800, 'blur': 0 } }"
               ng-change="importedScope.refreshEditableField(editableItem, true);"/>
               <span class="error-msg">{{editableItem.qtyValidationMessage}}</span>
            </div>
         </div>
      </div>
   </div>
</div>
</div>
<!--Display save button only when editable fields are available-->
<div class="slds-form-element cpq-product-cart-config-form-savebar" ng-if="importedScope.attributesObj && importedScope.attributesObj.length >0 || importedScope.lookupItemList && importedScope.lookupItemList.length >0 || importedScope.editableItemList && importedScope.editableItemList.length >0">
   <div class="slds-spinner_container" ng-show="importedScope.isConfigSubmit">
      <div class="slds-spinner--brand slds-spinner slds-spinner--small" aria-hidden="false" role="alert">
         <div class="slds-spinner__dot-a"></div>
         <div class="slds-spinner__dot-b"></div>
         </div>
      </div>
   </div>
</div>
```

**Example CSS**

```
/*** CPQ Theme VARIABLES ***/
@import "cpq-theme-variables";
/*** MIXINS ***/
@import "cpq-mixin";
/*** STYLES ***/
.vlocity {
   .cpq-product-cart-config {
      background-color: $cpq-product-container-bg-color;
      position: absolute;
      top: $cpq-cart-container-tabs-height + $cpq-cart-container-tabs-top-margin;
      right: $cpq-padding-large-horizontal/2;
bottom: 0;
      left: $cpq-padding-large-horizontal/2;
.cpq-product-cart-config-header {
         padding: $cpq-padding-large-vertical $cpq-padding-large-horizontal;
      }
      .cpq-product-cart-config-form {
         margin-bottom: 60px;
         overflow-y: scroll;
         margin-top: -$cpq-padding-large-vertical;
         padding: 0px $cpq-padding-large-horizontal $cpq-padding-large-vertical*2;
         .cpq-product-cart-config-form-savebar {
            position: absolute;
            bottom: 0px;
            left: 0px;
            right: 0px;
            padding: 15px 15px 18px;
            background: $white;
         }
         .error-msg {
            color: $error;
            font-size: $cpq-product-cart-config-error-font-size;
            margin-top: $cpq-product-cart-config-error-margin-top;
         }
      }
   }
}
```

**Image**

![Custom actions for Cat3A1, Cat3A2, and Cat3A3 fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_customaction.jpg)