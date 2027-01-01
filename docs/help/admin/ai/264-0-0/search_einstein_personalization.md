---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34b86ee7fce4f0c8ca6d99731e2560e6ebc85e3f37a5c89f7cd2ec41b332032a
title: Get Personalized Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_einstein_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_einstein_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcd543f245f0ae2c169625e80be34b49cf0ed9d04447e152e18e0e8eee2bfcb2
description: Personalization is an AI feature that reorders search results based on the objects and records you work with most. Each time you search, personalization learns more about your preferences, which improves your search results.
products:
  - Cross Cloud
release: "264"
---
# Get Personalized Results

Personalization is an AI feature that reorders search results based on the objects and records you work with most. Each time you search, personalization learns more about your preferences, which improves your search results.

To learn about your preferences, personalization looks at the last 200 records that you interact with. As it learns what’s most important to you, personalization continues to deliver you unique results. The order of search results differs for each individual, but no results are filtered away. You can see personalized search results for Accounts, Cases, Contacts, Leads, and Opportunities.

When you search for Accounts, Cases, Contacts, Leads, or Opportunities, you see results based on:

- Activity—records that you work with most frequently and most recent.
- Location—records that are related to a city, state, or country that you work with often.
- Ownership—records that you interact with frequently and that are owned by or modified by other people.
- Industry or Product specialization—records that are related to an industry or product area you prefer, or have a status or stage that interests you.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_example.png)

Example For example, two sales representatives work in different states and focus on different industries. Bailey works with healthcare accounts in California, and Avery covers retail accounts in Connecticut. Einstein Search promotes the records that Bailey and Avery interact with most. Bailey’s search results list healthcare accounts in California ahead of other states. And Avery’s results promote Connecticut accounts in the retail industry. Also, if Bailey frequently visits records owned by John, even if Bailey doesn’t know John, those records owned by John are ordered higher in Bailey’s search results.

To make personalization even more useful, your admin can customize the search results layouts to include what’s critical to you. The layouts influence how Einstein Search learns your preferences. For each object’s layout, your admin can select which fields, including custom fields, are shown.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note User search profiles are constructed when you enter a search query. To preserve your data privacy, the profiles are never stored.

#### See Also

- [Einstein Global Models and Data Usage](https://help.salesforce.com/articleView?id=xcloud.admin_einstein_features_data_usage.htm&type=5&language=en_US)
- [Manage Einstein Search Settings](https://help.salesforce.com/s/articleView?id=ai.search_es_settings.htm&type=5&language=en_US)