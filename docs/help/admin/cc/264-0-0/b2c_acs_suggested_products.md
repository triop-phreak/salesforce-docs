---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71fadac135f5a175b87eaf6e596a0ff7ac6d6b15c3c6b890f1c0bf2c48b39a42
title: Suggested Products in Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_suggested_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_suggested_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ea091f4c3df643224293712dfaafc560fb800631626f0f20d635a9d6e8f9f95
description: Agentic Commerce Search for B2C Commerce includes a built-in capability that gives shoppers AI-driven product recommendations directly in the search bar. Suggested products activate automatically after provisioning.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Suggested Products in Agentic Commerce Search

Agentic Commerce Search for B2C Commerce includes a built-in capability that gives shoppers AI-driven product recommendations directly in the search bar. Suggested products activate automatically after provisioning.

As a shopper enters text in the search bar, suggested products appear based on shopper behavior. Suggestions improve over time as shopper data accumulates. New sites, and sites with low traffic, have limited suggestion quality in the first few weeks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

Suggested products don't support Einstein personalized suggestions.

Suggested products don't include a "Did you mean?" correction banner for misspelled queries. Instead, the AI model returns relevant products for misspellings through fuzzy matching, so shoppers see correct results without an explicit correction prompt.