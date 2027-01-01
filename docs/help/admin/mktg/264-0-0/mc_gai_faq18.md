---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 594fd3c772424e9abc21851b01c8e17b94c55630889b5b255c199acdd51b71f5
title: Can I Add the SubscriberID Parameter to a Link in Journey Builder?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gai_faq18.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gai_faq18.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a32f668ea9bc618d76e0ae69c4f88ef9a31fd7ae970a4ca18e4a938ff5fef29
description: Yes. You can manually append the sfmc_id=%%subscriberid%% parameter to a link, just like other UTM parameters. When you do, the subscriber is added to an audience, published to Marketing Cloud Engagement, and added back into a journey using the data extension for the audience.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Can I Add the SubscriberID Parameter to a Link in Journey Builder?

Yes. You can manually append the `sfmc_id=%%subscriberid%%` parameter to a link, just like other UTM parameters. When you do, the subscriber is added to an audience, published to Marketing Cloud Engagement, and added back into a journey using the data extension for the audience.

#### See Also

- [Use an Audience Data Extension in a Journey Entry Step](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_use_ga_audience_for_journey_entry.htm&release=264.0.0&type=5 "When you import a Google Analytics audience, Marketing Cloud Engagement creates a data extension based on the data associated with the audience. You can use the data extension to add an audience into a journey.")