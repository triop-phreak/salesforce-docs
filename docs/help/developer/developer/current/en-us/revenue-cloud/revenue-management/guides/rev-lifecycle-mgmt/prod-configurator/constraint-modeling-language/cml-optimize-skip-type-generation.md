---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbe3ff3a90ea79c460c7c5ceb96a906060426bd65181d7c6e377c33ca9a73c78
title: "Type Generation: Map Products Directly to Declared Types"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-skip-type-generation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-skip-type-generation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90491b57ca491a454c1efe683fb7da1418f3860cf09f615806a1a98ab6b28f91
products:
  - Revenue Cloud
---

# Type Generation: Map Products Directly to Declared Types

To stop the platform from creating a hidden type for each product at activation, set `skipTypeGeneration` to `true`. All associated products then map directly to the declared type.

By default, when several products are associated with the same CML type, or a product classification is associated with a CML type, the platform creates a hidden child type for each product at activation. For a classification, the platform creates a child type for each product in the classification. Each child type inherits everything from the parent type, including its attributes, relations, constraints, and table constraints. Model size and activation time then grow with the number of products multiplied by the parent type's logic.

When `skipTypeGeneration` is `true`, the platform creates no child types. Instead, it applies each product's field values when the product is configured.

In this example, 50 generator products are associated with one type that has a table constraint.



```nolang
property skipTypeGeneration = true;

type Generator : LineItem { // Associated with 50 generator products
    string voltage = ["120V", "240V"];
    string sku;
    relation battery : Battery[1];
    constraint(table(productCode, voltage, sku,
        SalesforceTable("Generator_SKU__c", "Model_Code__c,Voltage__c,Sku__c")));
}
```

| Setting                     | Types Created at Activation                           | Copies of the Table Constraint |
| --------------------------- | ----------------------------------------------------- | ------------------------------ |
| Default                     | 50, one `Generator_<productId>` type for each product | 50                             |
| `skipTypeGeneration = true` | 1, `Generator`                                        | 1                              |

Before you set `skipTypeGeneration` to `true`, check these requirements:

- Every product that the model configures has a type association. Products without a type association aren't included in the model. See [Type Associations: Include Only the Products and Attributes the Model Needs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-type-associations.md).
- Every non-virtual leaf type in the CML has a type association. Otherwise, activation fails with the error "Type 'X' has no type association."
- Every type association points to a type that exists in the CML.

**tip:** Constraint models created in Constraint Studio include this property by default. Check older models to see whether they include it.

For more information, see [Relationships](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-relationships.md).
