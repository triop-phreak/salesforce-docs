---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97eb64c8efe84f51b29d5439fd83efe190fcb5fa2c84c741029604fd4cdf6c66
title: open() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-open.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-open.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4431ef2671b86a93236dcea23182eb5f60fd84fa2b996369be6114d5574ec12d
products:
  - Service Cloud
---



# open() for Lightning Experience

Opens a utility. If the utility is already open, this method has no effect. Only one utility can be open at a time. If another utility is already open, `open()` minimizes the utility. This method is available for Lightning Web Components (LWC) only.

## Arguments

Optional parameters are passed into an object as the last argument of the method.

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to open.|
|`autoFocus`|object|Optional. Specifies whether the utility item to open has focus.|

## LWC Sample Code

This component opens a utility using the enclosing utility ID.

```javascript
import { LightningElement, wire } from 'lwc';
import { open, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class EnablePopoutExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;

    async handleOpen() {
        if (!this.utilityId) {
            return;
        }
        await open(this.utilityId, { autoFocus: true });
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

