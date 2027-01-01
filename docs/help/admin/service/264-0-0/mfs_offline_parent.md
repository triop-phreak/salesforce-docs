---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e2cf85347a1401eb6b41fa64a4bdf26cd323d12e2a8f0061f0d5c4be0664b95
title: Work with Offline Priming in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_offline_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_offline_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e866029f9c81c3900608fc2ec298daf412837f8faf0cd922536337bd82b88b12
description: Equip your workforce with the Field Service mobile app’s offline capability so that they can complete tasks regardless of network availability.
products:
  - Field Service
release: "264"
---
# Work with Offline Priming in the Field Service Mobile App

Equip your workforce with the Field Service mobile app’s offline capability so that they can complete tasks regardless of network availability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## Key Offline Capabilities

- Create, edit, and delete records even with limited or no connectivity. When devices reconnect to the internet, the app automatically syncs changes to Salesforce and alerts users to any conflicts that require resolution.
- Lightning Data Service works with primed records. When online, it uses the cache to enhance performance, and when offline, it provides access to all records whether existing, changed, or new.
- Performance Priming uses offline briefcases to sync the data mobile users need to the Field Service mobile app.
- Briefcase Builder allows you to define and augment the specific objects and records that users can download for offline access.
- High Volume Briefcase extends offline capabilities to include a greater number of records and their related data.

- **[Recommendations and Considerations](https://help.salesforce.com/s/articleView?id=service.mfs_offline_recs_considerations.htm&release=264.0.0&type=5)**  
    Before you set up and use the Field Service mobile app, learn about the differences between the offline and online experience and considerations for use.
- **[Offline Behaviors in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_offline_behaviors.htm&release=264.0.0&type=5)**  
    See what gets primed and what is available offline with the Field Service mobile app.
- **[Offline Priming Frequently Asked Questions for Field Service](https://help.salesforce.com/s/articleView?id=service.mfs_offline_questions.htm&release=264.0.0&type=5)**  
    Review solutions to frequently asked questions about offline priming of the Field Service mobile app.
- **[Get Started with Performance Priming for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_intro.htm&release=264.0.0&type=5)**  
    Learn about the advanced offline capabilities of Performance Priming for the Field Service mobile app.
- **[Maximize Offline Productivity with High-Volume Briefcase for Field Service](https://help.salesforce.com/s/articleView?id=service.mfs_hvb_intro.htm&release=264.0.0&type=5)**  
    Improve data access even with low or no internet connectivity. High-Volume Briefcase supports up to 400,000 records, far surpassing Standard Briefcase capacity.

#### See Also

- [Field Service Mobile App Limitations](https://help.salesforce.com/s/articleView?id=service.mfs_limits.htm&release=264.0.0&type=5 "Review limitations and considerations for the Field Service mobile app for Android and iOS.")
- [Briefcase Builder](https://help.salesforce.com/articleView?id=briefcase_builder_overview.htm&language=en_US)
- [Download the Field Service Connected App](https://help.salesforce.com/s/articleView?id=service.mfs_prepare.htm&release=264.0.0&type=5 "Before you configure user access and customize the Field Service mobile app, download the connected app.")