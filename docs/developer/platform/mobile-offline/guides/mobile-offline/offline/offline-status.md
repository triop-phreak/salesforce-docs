---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8a69189f6e1d00b543ea57473d1bb8c715a8328001a837cb240c353177b217d
title: Determine Online or Offline Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/offline/offline-status.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/offline-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2d81d30aeeb8c77dee707a6fb3a43bb5d68027f4fbc7508fa739e48d11aa8aa
products:
  - Mobile App
---

# Determine Online or Offline Status

The Salesforce Mobile app, Field Service Mobile app, and Lightning Web Components generally, don’t have a supported mechanism for detecting whether a device is online or not. **This is by design.**

Online vs. offline connectivity is dynamic, and the signal given to the app from the mobile operating system is notoriously unreliable. This lack of a clear signal is because the state of connectivity changes frequently. Connectivity isn’t a simple on/off switch. There’s a range, from totally offline, to spotty, to slow-but-solid, and all the way up to faster than wired speed in the best circumstances. There’s no good way to know if an action that requires a network connection will succeed or fail, except by attempting it.

In general, our design goal is that LWCs work offline first, and treat being offline as a normal condition, not a failure. When a network request doesn’t succeed, the condition is handled as gracefully as possible. We recommend your components adhere to this practice.
