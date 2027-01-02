---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61db0b8db16ff91aafd4a2d5fa3e0b0fda06733653731a185d92456e76cc4d98
title: updateUtility() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-updateutility.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updateutility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 116ff579afc11ed6ef9792d16e7b8232c9ca912c7545de5488383e6684034785
products:
  - Service Cloud
---



# updateUtility() for Lightning Experience

Specifies a label and icon on the utility bar, and sets a utility as highlighted. This method is available for Lightning Web Components (LWC) only.

## Arguments

Optional parameters are passed into an object as the last argument of the method.

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to update.|
|`utilityAttrs`|object|Optional. Attributes that specify the appearance of the icon.<ul><li>`label`—The label of the utility that’s displayed in the utility bar.</li><li>`icon`—The Lightning Design System (SLDS) name of the icon in the format `einstein`, where `einstein` is the name of the SLDS utility icon. The icon is displayed in the utility bar. See a full list of utility icon keys at the [SLDS reference site](https://www.lightningdesignsystem.com/icons/). SLDS doctype, standard, custom, and action icons aren’t supported.</li><li>`iconVariant`—The variant changes the color of the utility bar. Available variants are `success` (![green success color](https://developer.salesforce.com/media/api-console/success_green.png)), `warning` (![yellow warning color](https://developer.salesforce.com/media/api-console/warning_yellow.png)), and `error` (![red error color](https://developer.salesforce.com/media/api-console/error_red.png)).</li><li>`highlighted`—Applies a different background color.</li></ul>|

## LWC Sample Code

This component opens a utility using the enclosing utility ID.

```javascript
import { LightningElement, wire } from 'lwc';
import { updateUtility, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class UpdatePanelExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;

    utilityAttrs = {
        label: 'Account Insights',
        icon: 'einstein',
        iconVariant: 'success',
        highlighted: true
    }

    handleUpdate() {
        if (this.utilityId) {
            return updateUtility(this.utilityId, this.utilityAttrs);
        }
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

