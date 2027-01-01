---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cccf509fd5c0c7446518196cbcae85503b3257e0a16722bbb08af518c1eda0c5
title: Enable Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_enable_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_enable_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c153b9e518a3d18089903cdc7797675dab314ff262ba40229e0b3111bb1d925f
description: After you edit the Product Discovery and sales transaction context definitions, update the rule library and enable channels.
products:
  - Revenue Cloud
release: "264"
---
# Enable Channels

After you edit the Product Discovery and sales transaction context definitions, update the rule library and enable channels.

1. [Map the context tag to engagementChannelId mapping name in the rule library](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_create_rule_library.htm&release=264.0.0&type=5 "A rule library maps context definition tags to the fields used to define promotions and eligibility criteria. Create a rule library for your pricing designers to use when they create promotions.").
2. Populate the Engagement Channel Type field on account records.

After you turn on Promotions for Transactions, in the Promotion Context Mapping section of the Product Discovery Settings page, select your Product Discovery promotion mapping. See [Turn on Promotions in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on.htm&release=264.0.0&type=5 "Turn on promotions so your pricing designers can design promotions and define eligibility rules, and your users can apply promotions on transactions.").