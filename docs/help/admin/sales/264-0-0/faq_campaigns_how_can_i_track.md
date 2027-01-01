---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fadcfafa1730461e6fc031e99165c635b121ef1a065d943488e1df4cd1497f13
title: How can I track which opportunities resulted from campaigns?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_campaigns_how_can_i_track.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_campaigns_how_can_i_track.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c5bd4709d2d841530bef5605a3798613509c18880f4329ecfceed4802577019
description: One key benefit of campaigns is the ability to track how much business a campaign generated. The Opportunities related list on a campaign shows every opportunity that’s linked to that campaign. You can also run the Campaign Revenue report to track which opportunities are linked to your campaigns.
products:
  - Sales Cloud
release: "264"
---
# How can I track which opportunities resulted from campaigns?

One key benefit of campaigns is the ability to track how much business a campaign generated. The Opportunities related list on a campaign shows every opportunity that’s linked to that campaign. You can also run the Campaign Revenue report to track which opportunities are linked to your campaigns.

Set the Primary Campaign Source for an opportunity in these scenarios.

- When you create an opportunity, complete the Primary Campaign Source field to indicate that the opportunity resulted from a specific campaign.
- When you create an opportunity from the Opportunities related list on a contact, Salesforce automatically populates the Primary Campaign Source field with the contact’s most recent associated campaign.
- When you convert a lead that’s linked to a campaign, Salesforce automatically populates the Primary Campaign Source field with the contact's most recent associated campaign.
- If you use Campaign Influence, you can set the Primary Campaign Source settings and automation.