---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f79080b22234efd2cd8473413a410336d2782f8c04cefb0ee29ea57c73286613
title: Create a Distributed Marketing Sender Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_create_distributed_marketing_sender_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_distributed_marketing_sender_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a12b3125b1018eef42d9d53f752c24ed4d29134d6aaa0243cbc024290e6a919
description: Create a sender profile in Marketing Cloud Engagement to control who emails are sent from. By default, Distributed Marketing messages are sent on behalf of the running, or logged in, user. To allow people to send on behalf of other team members, use custom Distributed Marketing personalization interactions and update this sender profile to reference that data.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Create a Distributed Marketing Sender Profile

Create a sender profile in Marketing Cloud Engagement to control who emails are sent from. By default, Distributed Marketing messages are sent on behalf of the running, or logged in, user. To allow people to send on behalf of other team members, use custom Distributed Marketing personalization interactions and update this sender profile to reference that data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Marketing Cloud Engagement requires that all email addresses used as the From Email Address for sends are verified. The From Email Address is populated with the email address initiating the send in Distributed Marketing by default.

1. In Email Studio, navigate to **Email**.
2. Click **Admin**.
3. Under Send Management, click **Sender Profiles**.
4. Create a sender profile.
5. Under Sender Information, select **Use the specified information:** and enter the following.
    1. From Name: %%sendFromName%%
    2. From Email: %%sendFromEmail%%

#### See Also

- [Add Custom Personalization Interactions](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_custom_personalization_interactions.htm&release=264.0.0&type=5 "The Distributed Marketing personalization flow includes these interaction tabs: Edit and Send Settings. Add one or more interaction tabs for more complex use cases, such as carbon copying or sending to alternate email addresses. To extend Distributed Marketing interactions, create a custom external integration Lightning component, register it with Distributed Marketing, and name the new tab in Distributed Marketing Administration.")
- [Sender Profile](https://help.salesforce.com/s/articleView?id=mktg.mc_es_sender_profile.htm&language=en_US)
- [Domain Verification for Marketing Cloud Engagement Email](https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_verification.htm&language=en_US)