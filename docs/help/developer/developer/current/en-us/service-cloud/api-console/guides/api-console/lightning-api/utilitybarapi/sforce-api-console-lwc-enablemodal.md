---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc0bffc9b1d16534cfe35b713ea60bd4ea11ee100a1dd9978e40f2df7d3b58f4
title: enableModal() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-enablemodal.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enablemodal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1545efdd9b5e144b5279019d0153c69185a50b6cb4475ccfa87a46050fd79f16
products:
  - Service Cloud
---

# enableModal() for Lightning Experience

Toggles modal mode for a utility. While in modal mode, an overlay blocks users from using the console while the utility panel is visible. This method is available for Lightning Web Components (LWC) only.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility for which to toggle modal mode.|
|`enabled`|boolean|Specifies whether to enable the utility's modal mode.|

## LWC Sample Code

This component toggles modal mode in a utility bar.

```javascript
import { LightningElement, wire } from 'lwc';
import { enableModal, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class EnableModalExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;
    isModalEnabled = false;
    
    async handleToggle() {
        const enable = !this.isModalEnabled;
        this.isModalEnabled = enable;
        await enableModal(this.utilityId, enable);
    }
}
```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).

## Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

