---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19eff91f3aefed8b76ef05f1c829d37f7dc94c033f4c354d42419da1b8a375fd
title: Add a Partner Settings UI to Omni-Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-partner-settings-ui.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-partner-settings-ui.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d1df1bcb7e54007bd5c5974240a9d25aeb0cc866c69ab5fef10f87baec0c4e5
products:
  - Service Cloud Voice
---

# Add a Partner Settings UI to Omni-Channel

Partners can launch a Lightning component from the Omni-Channel widget with their own additional settings. This Lightning component is shown in the Additional Settings section along with other common rep settings.

![Parter settings UI](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_partner_settings_ui.png)

This Lightning web component (LWC) can show any available LWC elements, such as radio boxes, checkboxes, comboboxes, input boxes.

To make this feature available, Partners must provide the fully qualified name of the Lightning component from within Conversation Vendor Info, along with the LWC component in the published package. Salesforce reads the component name from the Conversation Vendor Info and displays the partner component from within the Omni-Channel widget.

To fully integrate the LWC component, partners must provide the mandatory hooks for Save and Cancel. The following diagram illustrates how the LWC component interacts with other components.

![Partner settings UI diagram](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_partner_settings_diagram.png)

**important:** In Conversation Vendor Info, set the `TelephonySettingsComponent` field to {namespace}:{componentName}.

Sample `agentConfig.html`:

```html
<template>
  <div class="slds-p-left_large slds-p-right_large">
    <lightning-input type="text" label="Caller Id" onchange={onCallerIdChange} value={callerId} placeholder="Enter your caller ID">
    </lightning-input>
    <lightning-input type="text" label="Queue Id" onchange={onQueueIdChange} value={queueId} placeholder="Enter your Queue ID">
    </lightning-input>
  </div>
</template>
```

Sample `agentConfig.js`:

```javascript
import { LightningElement, track, api } from 'lwc';
export default class AgentConfig extends LightningElement {
    @track queueId;
    @track callerId;
    _settings = {};

    onQueueIdChange(event) {
        this.queueId = event.detail.value;
    }

    onCallerIdChange(event) {
        this.callerId = event.detail.value;
    }

    @api
    save() {
        this._settings = {
            queueId: this.queueId,
            callerId: this.callerId
        };
    }

    @api
    cancel() {
        this.queueId = this._settings.queueId;
        this.callerId = this._settings.callerId;
    }
}
```

