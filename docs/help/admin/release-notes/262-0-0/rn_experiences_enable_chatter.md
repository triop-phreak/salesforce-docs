---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01805e7b6b10ef8dc100edd033e2ed53a7f4b5f889f4526d8f0846f2e3f7a45c
title: Enable Chatter for Chatter-Dependent Features in Aura and LWR Sites in New Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_enable_chatter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_enable_chatter.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2991ce7354d077bbfcff6283062245b8cd7233cc8fef029af75a2890e127ea92
description: Chatter is turned off by default in all Salesforce orgs created in Summer ’26 and later. To create an Aura site from the Customer Service template or add feeds to an Aura or LWR site in these orgs, enable Chatter. This change doesn’t affect orgs created before Summer ’26.
products:
  - Cross Cloud
release: "262"
---
# Enable Chatter for Chatter-Dependent Features in Aura and LWR Sites in New Orgs

Chatter is turned off by default in all Salesforce orgs created in Summer ’26 and later. To create an Aura site from the Customer Service template or add feeds to an Aura or LWR site in these orgs, enable Chatter. This change doesn’t affect orgs created before Summer ’26.

**Where:** This change applies to [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** To turn on Chatter, in Setup, search for and select **Chatter Settings**, click **Edit**, and select **Enable**. After you enable Chatter, the Customer Service template is available for selection when you create an Experience Cloud site, and you can add feeds to your Aura or LWR site.

#### See Also

- [Chatter Is Turned Off by Default in New Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_chatter_default_off.htm&release=262.0.0&type=5 "In Salesforce orgs that are created in Summer ’26 and later, Chatter is turned off by default. If you have features that require access to Chatter functionality or APIs, enable Chatter in Setup. For example, turn on Chatter to use Case Feed, include Chatter in an Experience Cloud site, or use Chatter in orgs where Slack is unsupported. This change doesn’t affect orgs created before Summer ’26.")
- [_Salesforce Help_: Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US)