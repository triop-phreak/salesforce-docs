---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cebdbc8950323fc8e72a7f5d86e28ddbd579dfebec2cb28ee2be8b79400409a3
title: Preview Features with Salesforce Release Manager (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lwc_release_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3399419129009a81a91ebb0c9262a8ae600864c6e51ee12468d3ea86924beab5
description: With Salesforce Release Manager, your organization can preview and test upcoming features in sandboxes by using the Development (Dev) channel. Salesforce Release Manager accelerates innovation, improves long-term quality, and provides you with greater control over feature consumption. Your feedback helps us improve the feature quality and shape the future of the product.
products:
  - Cross Cloud
release: "262"
---
# Preview Features with Salesforce Release Manager (Beta)

With Salesforce Release Manager, your organization can preview and test upcoming features in sandboxes by using the Development (Dev) channel. Salesforce Release Manager accelerates innovation, improves long-term quality, and provides you with greater control over feature consumption. Your feedback helps us improve the feature quality and shape the future of the product.

**Where:** This change applies to Lightning Experience, Experience Builder sites, and all versions of the mobile app in all editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Salesforce Release Manager is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** To view available channels, from Setup, in the Quick Find box, enter Salesforce Release Manager, and then select **Settings**. On the Salesforce Release Manager Settings page, select one of these channels:

- Development (Dev) channel: Preview and test features that are in active development. The Dev channel is available in sandboxes only. Features in this channel can lack accessibility requirements and documentation. Features that are released in the Dev channel will be available in the Standard channel when they are stable. You can override the default enablement state for individual features in the Salesforce Release Manager Settings page.
- Standard channel: An org uses the Standard channel by default. The production environment receives a major update every four months and weekly patch updates.

After you select the Dev channel, follow the on-screen instructions and then refresh your browser to start using the features. You can switch back to the Standard channel at any time.

When you’re on the Dev channel, your org shows a different Salesforce logo.

![Dev channel logo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/srm_dev_channel_logo.png)

## Dev Channel Features

These features are available in the Dev channel.

[Load Large Lists Dynamically (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_dynamic_list.htm&release=262.0.0&type=5 "Handle massive amounts of data without slowing down your web browser. Whether you’re showing 50 or 5,000 items, dynamic lists offer a smooth user experience by using virtualization to render items as you scroll.")

Handle massive amounts of data without slowing down your web browser. Whether you’re showing 50 or 5,000 items, dynamic lists offer a smooth user experience by using virtualization to render items as you scroll.

[Get Better Right-to-Left Support](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_rtl.htm&release=262.0.0&type=5 "Enjoy better right-to-left (RTL) support in Lightning Experience for orgs that use an RTL language like Arabic or Hebrew. Improvements include corrections to a wide range of layout, spacing, icon mirroring, border direction, and text alignment.")

Enjoy better right-to-left (RTL) support in Lightning Experience for orgs that use an RTL language like Arabic or Hebrew.

[Improve Encapsulation in Base Components with Internal Method Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_private_methods.htm&release=262.0.0&type=5 "Salesforce is updating the internal implementation of several base Lightning components to use private methods. This effort aligns with modern web standards and doesn't impact the public API of the base components.")

Salesforce is updating the internal implementation of several base Lightning components to use private methods. This effort aligns with modern web standards and doesn't impact the public API of the base components.

#### See Also

- [_Salesforce Help_: Salesforce Release Manager (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.release_manager.htm&language=en_US)