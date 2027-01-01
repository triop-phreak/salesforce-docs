---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32e54d297c34b065396323759e3b1cfb2ba11d72773d93bb2d36700a2be81a7e
title: JavaScript Lightning Web Component Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-content-sync-panel__sample-javascript-file.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-content-sync-panel__sample-javascript-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de7b7fa850f44f875c1c8c9e974f4d09ae735683f19f3b6d187735dec557d67e
products:
  - Salesforce CMS
---
# JavaScript Lightning Web Component Sample

This sample shows the JavaScript portion of a Lightning web component for a content sync panel. When a user clicks a button on the content sync panel, the event triggers the JavaScript functions in this file.

The function calls the matching Apex method created in [Step 2: Write Apex to Send an HTTP Call to the Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-2__write-apex-to-send-an-http-call-to-the-connected-app.md).

```javascript
import { LightningElement, wire } from "lwc";

import rebuildHeroku from "@salesforce/apex/CmsControlPanelController.rebuildHeroku";

import refreshMarketingCloud from "@salesforce/apex/CmsControlPanelController.refreshMarketingCloud";

export default class CmsControlPanel extends LightningElement {
  waitingOnHeroku = false;
  waitingOnMarketingCloud = false;

  herokuResponse;
  mcResponse;

  async handleHerokuRebuildClick() {
    this.waitingOnHeroku = true;

    this.herokuResponse = await rebuildHeroku();

    this.waitingOnHeroku = false;
  }

  async handleMarketingCloudRebuildClick() {
    this.waitingOnMarketingCloud = true;

    this.mcResponse = await refreshMarketingCloud();

    this.waitingOnMarketingCloud = false;
  }

  get mcStatus() {
    let currentStatus = "";

    if (this.waitingOnMarketingCloud) {
      currentStatus = "Marketing Cloud is currently being refreshed";
    } else {
      currentStatus = "no actions in progress";
    }

    return currentStatus;
  }

  get herokuStatus() {
    let currentStatus = "";

    if (this.waitingOnHeroku) {
      currentStatus = "Heroku is currently being refreshed";
    } else {
      currentStatus = "no actions in progress";
    }

    return currentStatus;
  }
}
```

**See Also**

- [_Lightning Web Components_: Component JavaScript File](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_javascript)
