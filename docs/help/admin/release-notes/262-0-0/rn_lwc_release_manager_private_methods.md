---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 455aea5be5e8a5a4651ff1ecc1b2c2a33339be17c38146818fc5063fca3ea863
title: Improve Encapsulation in Base Components with Internal Method Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lwc_release_manager_private_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_private_methods.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1057b20b5246b524ace26d5785def4473a52930147233360a86f57cd26c6046c
description: Salesforce is updating the internal implementation of several base Lightning components to use private methods. This effort aligns with modern web standards and doesn't impact the public API of the base components.
products:
  - Cross Cloud
release: "262"
---
# Improve Encapsulation in Base Components with Internal Method Changes

Salesforce is updating the internal implementation of several base Lightning components to use private methods. This effort aligns with modern web standards and doesn't impact the public API of the base components.

**Where:** This change applies to Lightning Experience, Experience Builder sites, and all versions of the mobile app in all editions. This change is available only to organizations that have opted in to the Dev channel in Salesforce Release Manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The Dev Channel provides access to features that are not generally available and have been designated as pilot, beta, limited release, or developer preview. Their use is at the Customer’s sole discretion and is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/).

**How:** To use or test base components that include this change, opt in to the Dev channel in [Salesforce Release Manager](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager.htm&release=262.0.0&type=5 "With Salesforce Release Manager, your organization can preview and test upcoming features in sandboxes by using the Development (Dev) channel. Salesforce Release Manager accelerates innovation, improves long-term quality, and provides you with greater control over feature consumption. Your feedback helps us improve the feature quality and shape the future of the product.").

In Summer '26, these components have adopted private methods:

- `lightning-progress-indicator`
- `lightning-progress-ring`
- `lightning-progress-step`
- `lightning-spinner`

Salesforce may at any time redesign the internals of our components to improve performance, enhance functionality, and support accessibility. We recommend that you use only the methods and attributes documented in the [Lightning Component Reference](http://developer.salesforce.com/docs/platform/lightning-component-reference/guide/).