---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebac74f321b600be73b18d156d612c2c07642c1afb80d6f8f5d498d5209dda9a
title: Offline Environment Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/offline/offline-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/offline-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab705941ac136e8346d09ef24d9fafd0e9e7398a18d0da919e8593ce6afa8b62
products:
  - Mobile App
---

# Offline Environment Details

The offline environment presents a number of technical challenges for LWC Offline-enabled mobile apps, and for your Lightning web components.

Salesforce mobile apps are heavily optimized for offline use. These optimizations are enabled by our complete understanding of how the built-in features are implemented, including code, data, and metadata relationships. The app contains or loads the information it needs for built-in features to perform well, online and offline. See the following topics in Salesforce Help for application-specific details.

- Salesforce Mobile App Plus: [Offline Behaviors](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_behavior.htm&type=5)
- Field Service Mobile App: [Offline Priming in the Field Service Mobile App](https://help.salesforce.com/articleView?id=service.mfs_offline_parent.htm&type=5)

Salesforce mobile apps don’t, and can’t, have this same level of knowledge about your custom features built with Lightning web components. Instead, the app analyzes your custom objects, page layouts, components, and other metadata, and then loads the data and metadata it thinks you need. To improve the quality of this analysis, and thus the performance of your components, you must follow a number of guidelines when developing your Lightning web components.

- **[What Happens When Something Isn’t Primed (Preloaded)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/offline-not-primed.md)**


    Priming for offline use is a “best effort” mechanism. Salesforce mobile apps are resilient in situations where resources are required by a mobile client but weren’t primed.

- **[Create Components with Offline Analysis In Mind](https://developer.salesforce.com/docs/platform/mobile-offline/guide/offline-static-analysis.md)**


    To use a feature implemented with Lightning web components while offline, it must be preloaded, or primed, **before** you go offline.

- **[Determine Online or Offline Status](https://developer.salesforce.com/docs/platform/mobile-offline/guide/offline-status.md)**


    The Salesforce Mobile app, Field Service Mobile app, and Lightning Web Components generally, don’t have a supported mechanism for detecting whether a device is online or not. **This is by design.**
