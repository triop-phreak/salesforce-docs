---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 922c81ec3e186e65ff1f5597c452377c2cd4527c8db96146a7f23814068d56a8
title: Rate Complex Quotes Faster by Processing Quote Line Items in Parallel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_quote_line_items_parallel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_quote_line_items_parallel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fce405c76a3eb1e01b8822a6af4cce4d56aac256333c930d2b06784e7e71ca84
description: Determine which products in a bundle can be priced independently by generating a dependency graph. The graph identifies groups of products that have no cross-dependencies. When your users rate a quote that includes the bundle, the rating engine processes each group simultaneously and then rolls up the prices to determine the net unit price. For example, on an auto policy with three vehicles, the rating engine prices each vehicle and its associated coverages as independent groups at once, instead of sequentially.
products:
  - Cross Cloud
release: "264"
---
# Rate Complex Quotes Faster by Processing Quote Line Items in Parallel

Determine which products in a bundle can be priced independently by generating a dependency graph. The graph identifies groups of products that have no cross-dependencies. When your users rate a quote that includes the bundle, the rating engine processes each group simultaneously and then rolls up the prices to determine the net unit price. For example, on an auto policy with three vehicles, the rating engine prices each vehicle and its associated coverages as independent groups at once, instead of sequentially.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.