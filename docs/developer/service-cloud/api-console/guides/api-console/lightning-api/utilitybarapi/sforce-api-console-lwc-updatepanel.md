---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2711a9a777491c2dcfdd1f814d5fe252e6f1955bfadaa4d0f9820ba0282c7ad8
title: updatePanel() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-updatepanel.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updatepanel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7a2596c9540f99c426a6bc9a11a311e0f5f9d7598d127ee96155249b72ba0b4
products:
  - Service Cloud
---



# updatePanel() for Lightning Experience

Specifies a label and icon on the utility panel, and provides a height and width for the panel. This method is available for Lightning Web Components (LWC) only.

## Arguments

Optional parameters are passed into an object as the last argument of the method.

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility panel to update.|
|`panelAttrs`|object|Optional. Attributes that specify the appearance of the panel.<ul><li>`label`—The label of the utility that’s displayed in the panel header.</li><li>`icon`—The Lightning Design System (SLDS) name of the icon in the format `einstein`, where `einstein` is the name of the SLDS utility icon. The icon is displayed in the utility panel header. See a full list of utility icon keys at the [SLDS reference site](https://www.lightningdesignsystem.com/icons/). SLDS doctype, standard, custom, and action icons aren’t supported.</li><li>`iconVariant`—The variant changes the color of the utility panel icon. Available variants are `success` (![green success color](https://developer.salesforce.com/media/api-console/success_green.png)), `warning` (![yellow warning color](https://developer.salesforce.com/media/api-console/warning_yellow.png)), and `error` (![red error color](https://developer.salesforce.com/media/api-console/error_red.png)).</li><li>`height`—The height of the utility panel in pixels.</li><li>`heightTransition`—An object that describes the CSS transition for the utility panel's height. See the **heightTransition** section.</li><li>`width`—The width of the utility panel in pixels.</li><li>`widthTransition`—An object that describes the CSS transition for the utility panel's width. See the **widthTransition** section.</li></ul>|

## heightTransition

An optional object that describes the CSS transition for the utility panel's height. Pass this object to `panelAttrs` and use with `height`. Optional arguments include:

-   `durationMs`—The time in milliseconds. It takes for the height transition to complete. The default value is 0.
-   `timingFunction`—The transition timing function that sets the rate for panel height changes. Applies any CSS easing function that’s supported by your target browser. The default value is `ease`.
-   `delayMs`—The wait time in milliseconds before the height transition starts. The default value is 0.

## widthTransition

An optional object that describes the CSS transition for the utility panel's width. Pass this object to `panelAttrs` and use with `width`. Optional arguments include:

-   `durationMs`—The time in milliseconds. It takes for the width transition to complete. The default value is 0.
-   `timingFunction`—The transition timing function that sets the rate for panel width changes. Applies any CSS easing function that’s supported by your target browser. The default value is `ease`.
-   `delayMs`—The wait time in milliseconds before the width transition starts. The default value is 0.

## LWC Sample Code

This component opens a utility using the enclosing utility ID.

```javascript
import { LightningElement, wire } from 'lwc';
import { updatePanel, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class UpdatePanelExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;

    panelAttrs = {
        label: 'Account Insights',
        icon: 'einstein',
        iconVariant: 'success',
        height: 600,
        width: 600
    }

    handleUpdate() {
        if (this.utilityId) {
            return updatePanel(this.utilityId, this.panelAttrs);
        }
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

