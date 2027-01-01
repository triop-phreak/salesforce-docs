---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 643eff2576d51ee8824a8114bba2351c48d88dffc73a7bcd143fa065a3633a7f
title: Filter Recommendations Using Date and Numeric Placeholders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_persnl_dynamic_context_variables_date_numeric_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_dynamic_context_variables_date_numeric_filters.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b479defabe2472808858990732f6dd89c1b8f4578182aa7a30fc57ce75d03b
description: Recommender filter conditions for number and date fields now accept Salesforce merge field placeholders, so the filter value is resolved at runtime instead of being set at design time. Use placeholders like {!MinDate} or {!MaxAge} to build flexible recommenders that respond to the context of each personalization request.
products:
  - Cross Cloud
release: "262"
---
# Filter Recommendations Using Date and Numeric Placeholders

Recommender filter conditions for number and date fields now accept Salesforce merge field placeholders, so the filter value is resolved at runtime instead of being set at design time. Use placeholders like `{!MinDate}` or `{!MaxAge}` to build flexible recommenders that respond to the context of each personalization request.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions with the Salesforce Personalization add-on.

#### See Also

- [_Salesforce Help:_ Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm&language=en_US)