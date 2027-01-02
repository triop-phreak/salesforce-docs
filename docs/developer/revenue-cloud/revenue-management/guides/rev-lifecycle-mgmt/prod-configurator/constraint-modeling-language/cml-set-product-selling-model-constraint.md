---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68d685e68fbf96323ce33ea7f67b1af69dd20ab60a55b7ab02d7ac86aca3559f
title: Set Product Selling Model in a Constraint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-set-product-selling-model-constraint.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-set-product-selling-model-constraint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a918200eea55d0ba860e7acc281da67f9a4bd525d4d1201cca0f80baaf1950c
products:
  - Revenue Cloud
---

# Set Product Selling Model in a Constraint

Use the productSellingModel tagname to write a constraint that sets the Product Selling Model (PSM) for a type. You can define a PSM as one time, time-deferred (subscription with end date), or evergreen (recurring subscription with no preset end date). The PSM is updated for new line items at runtime, based on the constraint.

You can't change the PSM on a quote's line items after the initial save, including by using a Constraint Modeling Language (CML) constraint. For more information on product selling models, see [Manage Product Selling Model](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm) in Revenue Cloud in Salesforce Help.

## Constraint Example

Using the `GeneratorSet` model, a constraint can be defined that sets the PSM based on a specific operational attribute chosen by the user, such as the `DutyRating`. This assumes that different duty ratings correspond to different billing models (for example, permanent installation versus temporary rental).

This example sets the PSM to a specific ID (for example, `PSM_EVERGREEN_ID`) if the user selects the "Continuous Power (COP)" duty rating.



```nolang
//Global variable PSM ID
define PSM_EVERGREEN_ID "a00Tx000000Qz1g"
type GeneratorSet {
// Use the productSellingModel tag from the context definition
@(tagName = "ProductSellingModel")
string productSellingModel;
string DutyRating = ["Prime Power (PRP)", "Continuous Power (COP)", "Emergency Standby Power (ESP)"];
// Set PSM based on Duty Rating
constraint(
DutyRating == 'Continuous Power (COP)' ->    productSellingModel == PSM_EVERGREEN_ID
);
}
```

## How the Configurator Handles a User-Set Product Selling Model (PSM)

When a constraint, preference, or require statement sets a PSM and a user then selects a different PSM, the configurator keeps the user's PSM. Whether it adds a line item or shows an error depends on the `split` annotation. A PSM that comes from a default value or a rule doesn't count as a user choice. Users and rules can change it without causing an error.

For information on how the `split` annotation changes a user-selected PSM, see [split Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-split.md).

- If `split` is `false`, and the rule needs a separate line item with a different PSM, the configurator shows a validation error.
- If `split` is `true`, the configurator keeps the user's PSM and adds a separate line item, with a quantity of 1, that has the PSM the rule specifies.
- If `split` isn't specified, the configurator keeps the user's PSM and adds a separate line item that has the PSM the rule specifies.
- If a require statement adds a product with a specific PSM and the user selects a different PSM or no PSM for that product, the configurator shows a validation error.
- If a PSM cascades from a bundle to its components and a user changes a component's PSM, the configurator keeps the user's choice. The configurator updates the bundle's PSM if that value came from a default or a rule. If the user also selected the bundle's PSM manually, the configurator shows a validation error.
