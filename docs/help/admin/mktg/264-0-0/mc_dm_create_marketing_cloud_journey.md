---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aff59eabff2f0d23ac99526dfdb9dcab6fc95018e3dc1a4003fb6847a1782d6a
title: Set Up Journeys for Distributed Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_create_marketing_cloud_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_marketing_cloud_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20a22d6493f76a19694267188d61a01c6c5a2da8fdedc39d58fc5bb1bff77d2d
description: All messages in Distributed Marketing are sent using Marketing Cloud Engagement’s Journey Builder. Create single-message journeys to provide business users individual assets such as birthday emails, knowledge articles, or world event updates. Or create multi-message journeys to empower users with more involved engagements such as welcome series, drip campaigns, or event outreach campaigns. You create a unique journey for each asset or multi-step engagement, then share the journey with business users using Distributed Marketing’s Campaign or Quick Send Workflows.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Journeys for Distributed Marketing

All messages in Distributed Marketing are sent using Marketing Cloud Engagement’s Journey Builder. Create single-message journeys to provide business users individual assets such as birthday emails, knowledge articles, or world event updates. Or create multi-message journeys to empower users with more involved engagements such as welcome series, drip campaigns, or event outreach campaigns. You create a unique journey for each asset or multi-step engagement, then share the journey with business users using Distributed Marketing’s Campaign or Quick Send Workflows.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important When creating a child campaign from a parent campaign, the child inherits the connected journey of the parent. The parent's connected journey can’t be modified, even if the child is reconnected to another parent.

1. In Marketing Cloud Engagement, navigate to **Journey Builder**.
2. Create a journey.
3. Drag **API Event** entry source onto the journey canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note You can also use a data extension entry source, but the recommendation is to use an API entry source.
4. Configure the entry source with the unique event data extension you created for this marketing activity.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)
    
    Important
    
    - To avoid adding campaign members to multiple journeys at the same time, use a unique entry source per journey.
    - A contact filter isn’t required for Distributed Marketing, but use it as needed for more audience management.
5. To create your journey, drag journey activities onto the canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Distributed Marketing allows users to view and send **Send Email** and **Send SMS** activities, and personalize Send Email activities. You can use other activity types on your journey, but users can’t view or personalize these activities within other Salesforce clouds.
6. Configure the activity with the content and sender profile you created for Distributed Marketing setup.
7. Define the contact entry mode.
8. Name the journey and add a description.
9. Activate the journey.

- **[Create Entry Event Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_entry_event_data_extension.htm&release=264.0.0&type=5)**  
    Create a standard, sendable data extension that captures information from the approved contacts that you use for journey messaging. For example, capture the sender email address and ID.
- **[Journeys for Campaign Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_journeys_for_campaign_sends.htm&release=264.0.0&type=5)**  
    To create a unique journey for marketing activities when using the Distributed Marketing Campaign Send workflow in Marketing Cloud Engagement, follow these steps.
- **[Journeys for Quick Send Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_journeys_for_qs.htm&release=264.0.0&type=5)**  
    To create a unique journey for marketing activities when using the Distributed Marketing Quick Send workflow in Marketing Cloud Engagement, follow these steps

#### See Also

- [Set Up Campaign Marketplace](https://help.salesforce.com/s/articleView?id=experience.networks_campaigns_marketplace_intro.htm&language=en_US)
- [Allow Users to Create Campaign Hierarchies](https://help.salesforce.com/s/articleView?id=sales.campaigns_hierarchy_setup.htm&language=en_US)