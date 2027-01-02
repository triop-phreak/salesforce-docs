---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14a7e21e499fd11f942e96c02063fa3b8d61e8775ef68e7c90002ceccbf6fbe8
title: Semantic Query API Quick Start Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/semantic-layer/guides/quick-start-query-api.md
canonical_url: https://developer.salesforce.com/docs/data/semantic-layer/guide/quick-start-query-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49369d842ccb7f3331544fb275362dcf65a6a9f3efacf97a217424a1242bce8a
products:
  - Salesforce Platform
---
# Semantic Query API Quick Start Guide

Learn how to quickly get started with the Semantic Query API for the Tableau Semantics. Use the Semantic Query API to send Semantic SQL Queries.

The Query Generator API allows you to leverage your data in Data 360 through the Tableau Semantics in order to answer a variety of business questions.

## Send a Semantic Query

Use the following POST command to send a Semantic Query.

`<POST> /services/data/v59.0/semantic-engine/gateway`

## Permissions

To use the Semantic Query API, your organization must have CDP Semantic Query Permissions enabled. Learn more about [Permission Sets](https://help.salesforce.com/s/articleView?id=perm_sets_overview.htm&type=5).

## See Also

- [Salesforce Analytics SAQL Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_saql.meta/bi_dev_guide_saql/bi_saql_intro.htm)
