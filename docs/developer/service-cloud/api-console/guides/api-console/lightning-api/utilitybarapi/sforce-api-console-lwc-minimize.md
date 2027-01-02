---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd5cce2cdb21bda0d0eca952087c27a4b4b8d70f79b68ab0bbe419b19d7711c9
title: minimize() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-minimize.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-minimize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6e0608cd1eff88d60f868dd15cdb6f7762102d5f79cfca23f1b6a6b66d5db15
products:
  - Service Cloud
---



# minimize() for Lightning Experience

Minimizes a utility. This method is available for Lightning Web Components (LWC) only.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility for which to minimize.|

## LWC Sample Code

This component minimizes a utility.

```javascript
import { LightningElement, wire } from 'lwc';
import { minimize, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class MinimizeUtilityExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;
    
    async handleMinimize() {
        try {
            if (!this.utilityId) {
                return;
          }
        // Minimize the utility bar panel
        const isMinimized = await minimize(this.utilityId);
        console.log(`Minimize utility ${isMinimized ? 'successfully' : 'failed'}`);
        }
        catch (error) {
            // handle error
        }
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

**See Also**  


-   [*LWC Dev Guide*: Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.html)

