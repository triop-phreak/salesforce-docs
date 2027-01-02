---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08055ea386a9ad40afef33fafcdb0831be0a4ca5dfd37ea8fc8177a617c0d91f
title: Preference Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-preference-rule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-preference-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e44d98c08a59776dae4c1057e0eda88e9c8af219bfd3aada2c061862aa541f2e
products:
  - Revenue Cloud
---

# Preference Rule

The preference rule encourages the constraint solver to satisfy the condition, but doesn't enforce it if the condition can't be met.

The system tries to satisfy the condition in a preference rule, but if for some reason it can't, the system delivers a failure message to the user with `Info` severity.

**note:** If a preference rule auto-adds a product that has one or more Product Selling Model Options (PSMOs), set one PSMO on the product to Default. The system uses the default PSMO to determine which pricebook entry to use for the auto-added product. For more information, see [Manage Product Selling Model](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm) in Revenue Cloud in Salesforce Help.

The preference rule has this syntax.


```nolang
preference(logic expression, string literal | string variable, argument, .., argument);
preference(logic expression, string literal | string variable);
preference(logic expression);

```

A preference rule can include an optional explanation message for failure. The message is of `Info` severity, meaning it does not block the user from continuing with the action.

In this example, the preference rule encourages the user to mention the `dBMax` value as `90` and the `requiredKW` value as `500`.


```nolang
type GeneratorSet {
   int requiredKW = [101..10000];
   int dBMax = [0..140];
   preference(dBMax == 90, "90 preferred for dbMax");
   preference(requiredKW == 500,"50 preferred for requiredKW");
}
```

