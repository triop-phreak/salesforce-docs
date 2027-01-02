---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ec769f1bf097e29bb51dadb4cbf34a857740c89ad575012167910c89053025b
title: Mobile App Development with Lightning Web Components and LWC Offline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/intro/intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77add5ef90203c7a03b8703cac0d0e8455902d6f9cdc5f1f494ee1a649bc7aed
products:
  - Mobile App
---

# Mobile App Development with Lightning Web Components and LWC Offline

Customize Salesforce mobile apps with features built with Lightning web components, and deploy your customizations to mobile users. Create components and apps that work even when mobile devices are offline while in the field. Optimize your features to handle low- and no-network connectivity situations with grace.

LWC Offline is an advanced runtime environment for Lightning web components. Available only for mobile devices, it replaces the standard Lightning components runtime, and augments it with features designed specifically for mobile and offline use.

- Briefcase Builder lets you define advanced data priming strategies, customized for the objects and records that your users need access to while offline.
- A new priming engine preloads records when you prepare to go offline.
- A durable on-device cache holds primed records for offline access, including changes made while offline.
- Lightning Data Service (LDS) is enhanced to work seamlessly with primed records. While online, LDS uses the cache as a performance enhancer. While offline, LDS allows transparent access to existing, changed, and even new records.

There are many, many other changes that you (mostly) don’t need to worry about. The overall goal for LWC Offline is to let you develop Lightning web components that “just work” whether you’re online or offline.

- **[About This Developer Guide](https://developer.salesforce.com/docs/platform/mobile-offline/guide/intro-about-this-dev-guide.md)**


    Documentation for LWC Offline is a work in progress, and will improve continuously throughout the pilot and beta programs. The initial release of the program documentation is shared across several LWC Offline-enabled mobile apps. Use this developer guide for the purpose of evaluating LWC Offline in your own orgs.

- **[LWC Offline Enabled Apps](https://developer.salesforce.com/docs/platform/mobile-offline/guide/intro-enabled-apps.md)**


    LWC Offline is available as an optional, opt-in enhancement to existing Salesforce mobile apps.

- **[Learn Lightning Web Components](https://developer.salesforce.com/docs/platform/mobile-offline/guide/intro-get-started-with-lwc.md)**


    To create Lightning web components for use in LWC Offline-enabled mobile apps, you must learn the basics of Lightning web components.
