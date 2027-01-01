---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce8c701f4fae834f359c0d1c9a6b5f9dc06608b60812283eac69cd6d9318f3df
title: Use Business Units with Content Marketplace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_bu_and_marketplace.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_bu_and_marketplace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7ecab500dbd7b92b35df5ff11fd7b1c44632b534055912ec42422c066dd54f
description: Create content marketplaces that display Campaigns or Quick Send messages connected to journeys from a specific business unit by including its name in the marketplace’s filter criteria.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Use Business Units with Content Marketplace

Create content marketplaces that display Campaigns or Quick Send messages connected to journeys from a specific business unit by including its name in the marketplace’s filter criteria.

1. Add at least one Marketing Cloud Engagement business unit to your org.
2. Create a list view for Campaigns or Quick Send messages.
3. Under the Setup Cog, select **Edit List Filters**.
4. Select **Add Filter**.
5. Select **Linked Business Unit**.
6. Select an operator and type in the display name of the business unit.
7. Select **Done**.

#### See Also

- [Set Up Campaign Marketplace](https://help.salesforce.com/s/articleView?id=experience.networks_campaigns_marketplace_intro.htm&language=en_US)
- [Add Business Units to Your Org](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_configure_account_authentication.htm&release=264.0.0&type=5 "After installing the Distributed Marketing managed package, you can add up to 200 business units to your account. You can choose which users to share the business units with to control access to content. Distributed Marketing uses named principal authentication with the OAuth 2.0 protocol.")