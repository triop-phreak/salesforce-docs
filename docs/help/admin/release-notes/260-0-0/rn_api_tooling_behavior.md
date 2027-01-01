---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b3af1250602ffb8d36b2d67eff69b90279aab3267d4946eb9c97983aeeb5849
title: Tooling API Changed Calls and Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_tooling_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_tooling_behavior.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 653175a843860893ccc0a3c277dd6dceb2c6fa182318d9a31ce2f3a36b3511c5
description: These resources are new or have changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Tooling API Changed Calls and Resources

These resources are new or have changes.

## Changed REST Resources

Filter Test Discovery API results by test category

Make a GET request to the existing `/services/data/v66.0/tooling/tests` resource.

The new query parameter is `category`. Existing categories are `apex` and `flow`.

#### See Also

- [Filter Test Discovery API Results by Test Category](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_unified_testing_category.htm&release=260&type=5 "To retrieve only flow tests or only Apex tests, use the new category query parameter in calls to the Test Discovery API endpoint. Previously, you could filter tests only by namespace prefix and test method visibility. Filtering by test category is helpful in orgs with large test suites across different namespaces.")