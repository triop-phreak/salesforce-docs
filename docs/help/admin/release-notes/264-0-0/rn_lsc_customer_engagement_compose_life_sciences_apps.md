---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4459f7cf95d3ced9c0532525b32aa154cb4c7be3e440c188237606578fcfda42
title: Combine Multiple Components in a Single LSC App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_compose_life_sciences_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_compose_life_sciences_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99851f35ba611527562ec8f979d36fde07c18805a1f4a68395dab3ab25f8c59a
description: Build richer, more complex Life Sciences Cloud (LSC) apps for your field reps without hitting the single-app limit in the Life Sciences Cloud mobile app. A single LSC app on the Home Page or on a tab in a Lightning record page can now contain multiple nested custom Lightning web components (LWCs). Design a component one time, such as a list, a card, or a menu, and reuse it across multiple LSC apps.
products:
  - Cross Cloud
release: "264"
---
# Combine Multiple Components in a Single LSC App

Build richer, more complex Life Sciences Cloud (LSC) apps for your field reps without hitting the single-app limit in the Life Sciences Cloud mobile app. A single LSC app on the Home Page or on a tab in a Lightning record page can now contain multiple nested custom Lightning web components (LWCs). Design a component one time, such as a list, a card, or a menu, and reuse it across multiple LSC apps.

**Where:** This feature is available in the Life Sciences Cloud mobile app for iOS (iPad) in Enterprise and Unlimited editions with Life Sciences Cloud and the Agentforce for Life Sciences Cloud add-on.

**When:** This feature is available starting the week of October 5, 2026.

**How:** Design one parent LWC that you add to the page, and then nest child components inside it. Only the parent component requires the `lscMobileInline_` prefix and a `targets` entry in its configuration file.

#### See Also

- [_Salesforce Help:_ Multiple Components in an LSC App](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_compose_components.htm&language=en_US)