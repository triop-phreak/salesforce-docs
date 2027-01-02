---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb87590aa458fa9244df0661bcbc8ff86d6bf05dfc512729c7cd8fe1989987b4
title: EnclosingUtilityId Context Wire Adapter for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lwc-enclosingutilityid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enclosingutilityid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc7918266899c1f2e26f30a0cbad4c25f3647075bf51eb663be37285a660ae4b
products:
  - Service Cloud
---



# EnclosingUtilityId Context Wire Adapter for Lightning Experience

Determines if the component is within a utility. This wire adapter is available for Lightning Web Components (LWC) only.

To obtain the ID of the enclosing utility, use this context wire adapter. If a caller component isn’t using the wire adapter inside a panel, the enclosing utility ID is null.

## LWC Sample Code

This component minimizes a utility bar panel using the enclosing utility ID and the [minimize()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-minimize.md) method.

```javascript
import { LightningElement, wire } from 'lwc';
import { EnclosingUtilityId, minimizeUtility } from 'lightning/platformUtilityBarApi';

export default class MinimizeUtilityExample extends LightningElement {
  @wire(EnclosingUtilityId) utilityId;

  handleClick() {
    if (!this.utilityId) {
      return;
    }
    // Minimize the utility bar panel
    minimize(this.utilityId);
  }
}
```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Response

Returns the enclosing utility ID if the caller component is within a utility,  or `null` otherwise.

**See Also**  


-   [*LWC Dev Guide*: Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.html)

