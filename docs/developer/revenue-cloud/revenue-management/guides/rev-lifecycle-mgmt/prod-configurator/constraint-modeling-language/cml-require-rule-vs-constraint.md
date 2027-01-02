---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee07295bd12e58aef0d48f5ca2caafd726f24746f8b791d12e2da6b76bbc8294
title: Require Rule vs Constraint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-require-rule-vs-constraint.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-require-rule-vs-constraint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e8720b3b9670541ef6a705984137eb9411d59528856908103d4db995a58012f
products:
  - Revenue Cloud
---

# Require Rule vs Constraint

In Constraint Modeling Language (CML), constraint() and require() can both enforce behavior, but they operate differently: constraint focuses on logical consistency, require focuses on physical presence of products.

Here's a comparison between `constraint()` and `require()`.

|Feature|constraint()|require()|
|-------|------------|---------|
|Primary goal|Validates if a condition is met (LHS) and operates on the result (RHS).|Forces a product to be present.|
|Engine action|Resolves the constraint or displays an error if there are no options to resolve.|Adds the required product to the quote.|

