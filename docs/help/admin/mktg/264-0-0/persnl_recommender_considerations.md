---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da40fe9a956b0e14f62576b3f4819ff56b1bdc4e328609bc27beb8a9faa833a6
title: Recommender Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf510148d6543947969d09bbad2acfb51ad12dde7474dcafb378bf563d694628
description: When configuring a recommender, keep these considerations in mind.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Recommender Considerations

When configuring a recommender, keep these considerations in mind.

- Recommenders use Data 360 data graphs to identify eligible profiles and available content.
- Recommenders require a profile data graph with a Profile-category Data Model Object (DMO) and a Unified Individual, Individual, or Account primary DMO.
- Recommenders return up to 12 recommendations for each personalization point.
- When recommenders receive duplicate items, they select one item and remove the others.
- Objective-based recommenders require at least three engagement activities across their referenced engagement objects before they provide recommendations.
- Objective-based recommenders support Offer Treatment Selection for predefined and custom objectives. Offer Treatment Selection uses machine learning to select a content variant from up to 10 variants for each recommended offer. Rule-based recommenders don’t support Offer Treatment Selection.
    - Offer Treatment Selection is available only when the item data graph uses the Offer DMO as its root object. The Content Variant DMO must directly relate to the Offer DMO.
    - Offer Treatment Selection excludes DMOs configured for localization.