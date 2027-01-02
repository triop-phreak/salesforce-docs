---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e25d1a784e18eef9f44879d0f139220bb30d823d8a200425001b4ac29151f38
title: Imperative Apex While Offline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-imperative-offline.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-imperative-offline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa8dbd6491c0be9060b456952701bb8d32c396233bc6a84782db08387ef0b7b0
products:
  - Mobile App
---

# Imperative Apex While Offline

**Imperative Apex calls always fail when the client device is offline.** When using imperative Apex in an offline-enabled mobile app, it’s essential to handle the possibility of a network failure error.

Treat errors as a normal, expected outcome, rather than a failure condition. Provide appropriate feedback to the user, and suggest alternative behavior, rather than treating the situation as unexpected.

```javascript
// apexImperativeMethod.js
import { LightningElement, track } from "lwc";
import getContactList from "@salesforce/apex/ContactController.getContactList";

export default class ApexImperativeMethod extends LightningElement {
  @track contacts;
  @track error;

  handleLoad() {
    getContactList()
      .then((result) => {
        this.contacts = result;
      })
      .catch((error) => {
        this.error = error;
      });
  }
}
```

Offline-savvy components _expect_ to be offline at times, and know what to do when that happens.
