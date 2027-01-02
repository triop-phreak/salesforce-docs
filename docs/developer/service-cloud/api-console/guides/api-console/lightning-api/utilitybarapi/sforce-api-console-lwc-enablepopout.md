---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 651077c6fad92be72a846c8e3ae375fcb3ef13ee24ce006c7bb845fb2543dea2
title: enablePopout() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-enablepopout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enablepopout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bea76205f6b444e199f6041d6609b65c9f9340062ddd6bf79bc64aa950b58975
products:
  - Service Cloud
---



# enablePopout() for Lightning Experience

Toggles pop-out mode on a utility. Enabling pop-out mode on a utility displays the utility in a separate child window. This method is available for Lightning Web Components (LWC) only.

## Arguments

Optional parameters are passed into an object as the last argument of the method.

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility for which to toggle pop-out mode.|
|`enabled`|boolean|Specifies whether to enable the utility's modal mode.|
|`disabledText`|string|Optional. Hover text for pop-out button when the utility is not enabled for pop-out mode.|

## LWC Sample Code

This component toggles modal mode in a utility bar.

```javascript
import { LightningElement, wire } from 'lwc';
import { enablePopout, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class EnablePopoutExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;
    enable = true;
    
    async handleToggle() {
        const enable = !this.isPopoutEnabled;
        await enablePopout(this.utilityId, enable, { disabledText: 'disabled' });
        this.isPopoutEnabled = enable;
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

