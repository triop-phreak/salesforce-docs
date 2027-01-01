---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63aa59680ccc73db81be1313f82d1227d5648bf886674f3621de318e7816183f
title: Campaign Inheritance and Distributed Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_campaign_inheritance_and_distributed_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_campaign_inheritance_and_distributed_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67705fd23a7234a56a9e46d8bff744975ec4332b79a60a5cbcb5216a39e3606b
description: Use campaign hierarchies to manage content distribution when multiple individuals must use the same general marketing activity. For example, use a Welcome drip campaign instead of giving everyone access to the same campaign record.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Campaign Inheritance and Distributed Marketing

Use campaign hierarchies to manage content distribution when multiple individuals must use the same general marketing activity. For example, use a Welcome drip campaign instead of giving everyone access to the same campaign record.

For most use cases, you create a parent campaign for each unique marketing activity owned and managed by corporate marketing. You also create a unique child campaign owned and managed by individual business users.

For example, a retail bank creates a parent campaign for Open Checking Account. This campaign is owned and managed by a corporate marketing team. Each financial advisor receives their own child campaign to add individuals from their book of business.

When you use campaign hierarchies and Distributed Marketing, the child campaign automatically inherits the connected journey of the parent campaign. Consider these examples when using campaign inheritance with Distributed Marketing and the rules for each scenario.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example You connect a campaign to a journey and assign it as a parent to a child campaign. No campaign members are added to the campaign yet.

- The child campaign inherits the connected journey.
- You can’t connect the parent campaign to a different journey.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example A child campaign is connected to a journey through a parent campaign. No campaign members are added to the child campaign yet. You have administrator permissions and update the child campaign reference to a different parent campaign.

- The child campaign remains connected to the original journey.
- You can’t modify the parent campaign’s existing journey connection or add a journey.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important We don’t recommend updating a child campaign to connect to a different parent campaign. Changing the parent campaign creates a disconnect between the journeys associated with the child and parent campaigns.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example You connect a child campaign or a parent campaign to a journey and add campaign members.

- You can’t connect the parent campaign to a different journey.
- You can’t connect the child campaign to a different journey.