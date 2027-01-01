---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ab221406f9ac95b392cc2ef728ac9a1b420260182a160e6bb8c4c903275a14f
title: Chatter Features in Aura and Visualforce Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_setup_chatter_aura_vf.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_setup_chatter_aura_vf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab4ea5b75bf79ee3294b25b24b53ad6b8267c2484f712f2aa68b4f9213b82a61
description: Chatter is available in sites built using Aura and Salesforce Tabs + Visualforce templates. While many features that support customer and partner site are available only in Aura sites, some features are available in both types of templates.
products:
  - Experiences
release: "264"
---
# Chatter Features in Aura and Visualforce Sites

Chatter is available in sites built using Aura and Salesforce Tabs + Visualforce templates. While many features that support customer and partner site are available only in Aura sites, some features are available in both types of templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura and Visualforce sites</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

- **[Add Rich Publisher Apps to Your Feeds](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_rich_publisher_apps.htm&release=264.0.0&type=5)**  
    Customize the Chatter publisher with payloads that are unique to your business process. Add a form to a post; choose from a selection of branding images; add inspiration to your feed with profound quotations. Select from the custom apps your team creates or acquires from AppExchange. Add up to five apps to the Chatter publisher.
- **[Enable Chatter Questions in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_enable_chatter_questions.htm&release=264.0.0&type=5)**  
    Chatter Questions helps you promote engagement by giving users the ability to ask and answer questions in their Chatter feed, in groups, and in records. Members in your users’ groups and Experience Cloud sites can answer questions in Chatter just as they would comment on a Chatter post. Users in sites built on the Customer Service template can also attach files to questions.
- **[Data Model for Peer-to-Peer Conversations in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_convo_data_model.htm&release=264.0.0&type=5)**  
    Experience Cloud uses Chatter behind the scenes for peer-to-peer conversations in Experience Cloud sites. To keep conversations in your internal org separate from the ones in an external-facing site, each Chatter post or conversation is tied to the Experience Cloud site that it belongs to. If you have more than one external-facing site, the same is true for conversations in each site—each one is tied to the site that it belongs to.