---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9a3f1de14152c3004626cb126ce1a9bfe446432c1dd0adc47ee558596b25ed2
title: "Rules: Review Repeated Rules as a Separate Change"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-repeated-rules.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-repeated-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea183f3965d4eb3f64ec39f7153249803734070e046ee37f0b0630a82f619b96
products:
  - Revenue Cloud
---

# Rules: Review Repeated Rules as a Separate Change

Keep the business logic that your model requires. If a model is large because it repeats product-specific rules, review those rules separately from structural optimizations.

Models that already share relations but are still large often contain many product-specific rules.

You can sometimes combine near-identical rules if they have identical behavior.



```nolang
// Separate rules with identical behavior
rule(productCode == "A100", "hide", "attribute", "plant");
rule(productCode == "A200", "hide", "attribute", "plant");
rule(productCode == "A300", "hide", "attribute", "plant");

// Combined rule
rule(productCode == "A100" || productCode == "A200" || productCode == "A300",
    "hide", "attribute", "plant");
```

When you review rules, follow these guidelines:

- Don't delete rules only because they look alike. Each rule can have a product-specific effect.
- Look for duplicate table rows, unused declarations, and rules that you can combine or move into a table.
- Make each change separately and test it. Confirm that product cases, messages, domains, and priorities don't change.

For more information, see [Hide or Disable Rule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-hide-disable-rule.md).
