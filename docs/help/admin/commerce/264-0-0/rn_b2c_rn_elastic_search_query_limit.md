---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a7500f8eb7803b1bc31e4e37a8f6123517de7ed4cad4eddae15e10f4ef7c6c
title: Insulate B2C Commerce Against Rogue Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_elastic_search_query_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_elastic_search_query_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f228d1795f7844a1b0d5adbe9403bc6aa36ee7deb092aa6d985961e9334c90
description: Elastic search queries configured in Business Manager or using the customer_search and order_search APIs are now limited to 200 thousand results. Queries for results greater than 200 thousand time out. Limiting the elastic search results helps insulate your B2C Commerce Instance from rogue queries. If you use the APIs, run queries with a smaller offset to avoid a timeout.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Insulate B2C Commerce Against Rogue Queries

Elastic search queries configured in Business Manager or using the `customer_search` and `order_search` APIs are now limited to 200 thousand results. Queries for results greater than 200 thousand time out. Limiting the elastic search results helps insulate your B2C Commerce Instance from rogue queries. If you use the APIs, run queries with a smaller offset to avoid a timeout.