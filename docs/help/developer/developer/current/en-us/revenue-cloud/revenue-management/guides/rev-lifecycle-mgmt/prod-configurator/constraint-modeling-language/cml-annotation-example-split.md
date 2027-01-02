---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 571974de880722ee09b2f57c77e925e3e5e4345a3e38439467d65fdcd20c9eb9
title: split Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-annotation-example-split.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-split.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65a4fa23cea99c7e9ad97da7b5652cb847c3db2d12ff7be70f0b826d3b7fe92a
products:
  - Revenue Cloud
---

# split Annotation

`split` is a Constraint Modeling Language (CML) annotation that specifies whether instances of a type are split into separate line items. You can set it on a type, on a relationship, or both.

| Annotation        | `split`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Applicable to     | Type, Relationship                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Value Type/Values | true, false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Description       | If split isn’t specified, there are multiple instances of the same type in the relationship with different quantities. If the split is specified as `true`, there can be multiple instances of the type, and the quantity of each instance is always 1. If the split is specified as `false`, there is only one instance in the relationship. If the user adds more instances, the engine adds more quantity to the existing instance. A relationship's `split` setting overrides the type's setting. See [Example 4: Apply split to a Relationship](#example-4-apply-split-to-a-relationship). |

**note:** The split operation creates line items before constraint and message rules evaluate. Validation rules can’t prevent the split. To restrict quantity, use cardinality constraints or the `@(singleton)` annotation instead.

## Example 1

In this example, the split annotation isn’t specified for the type (Model).



```nolang
type FESBAGeneratorSet {
    relation models : Model;
}
type Model;
```

## Example Description and Configurator Result

In this example, the system allows the multiple instances of the Model type with different quantities defined by the user.

## Example 2

In this example, the split annotation is specified as `true` for the type (Model).



```nolang
type FESBAGeneratorSet {
    relation models : Model;
}
@(split = true)
type Model;
```

## Example Description and Configurator Result

In this example, the annotation `split = true` specifies that the multiple Model instances are split into individual items with fixed quantity 1.

## Example 3

In this example, the split annotation is specified as `false` for the type (Model).



```nolang
type FESBAGeneratorSet {
    relation models : Model;
}
@(split = false)
type Model;
```

Use `@(split=false)` when the line item record must persist across configuration changes and record continuity matters for your business process. The `@(split=false)` annotation prevents the configurator from deleting and recreating existing line item records when the quantity or selection changes. When you apply `@(split=false)`, the configurator updates the quantity on the existing record instead of replacing it with a new one. This preserves the record ID and any data associated with it.

## Example Description and Configurator Result

In this example, the system allows one instance of the Model type with different quantity defined by the user.

**note:** If there are multiple products of type Model (for example, `FESBA 900kW` and `FESBA 1500kW`), the user can add both models to the configuration and adjust the quantity for each one. However, the user can’t add additional separate instances of the same product (for example, to configure unique instances with different variable values).

## Example 4: Apply split to a Relationship

When you set `split` on a relationship, it overrides the type's `split` setting for that relationship only. For example, the same `Mouse` type can be split in one relationship and not in another. If the relationship doesn't specify `split`, the type's setting applies. If neither specifies it, the configurator uses the behavior for an unspecified `split`, as in Example 1. For more information, see [Relationship Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-relationship-annotations.md).

This example sets `split` on a type and on a relationship. `Mouse` is `split = false`, but the `mouse` relationship in `Quote` is `split = true`. The `mouse` relationship in `LaptopProBundle` has no `split` annotation. Compare how the same type behaves in each relationship.

`Quote` is a virtual type that represents the quote header. For information on the `virtual` annotation, see [Type Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-type-annotations.md).



```nolang
type LineItem;

@(virtual = true)
type Quote {
    @(split = true)
    relation mouse : Mouse;
}

type LaptopProBundle : LineItem {
    relation mouse : Mouse;
}

@(split = false)
type Mouse;
```

## Example Description and Configurator Result

In `Quote`, the relationship annotation applies. When a user adds mice directly to the quote, each mouse is a separate instance with a quantity of 1. In `LaptopProBundle`, the `mouse` relationship doesn't have a `split` annotation, so the type's setting applies. The bundle has one `Mouse` instance, and its quantity increases when the user adds more.

## How split Affects User-Set Quantities

When a constraint, preference, or require statement sets a product's quantity and a user then sets a different quantity, the configurator keeps the user's quantity. How the configurator then satisfies the conflict rule depends on the `split` annotation.

- If `split` is `true`, each instance of the type always has a quantity of 1, and users can't change it. Users change the total quantity by adding or removing instances instead.
- If `split` isn't specified, the configurator keeps the user's quantity and adds another instance of the type as a separate line item, with the quantity the rule still needs.
- If `split` is `false`, the type has only one instance, so the configurator can't add another for the remaining quantity. It shows the constraint's error message instead.

A quantity that comes from a default value or from the constraint engine doesn't count as a user choice. Users and rules can change it without causing an error.

This example extends Example 1 with a `Site` attribute and a constraint that sets the `Model` quantity for a data center. The constraint line carries the rule.



```nolang
type FESBAGeneratorSet {
    string Site = ["Data Center", "Office"];
    relation models : Model;
    constraint(Site == "Data Center" -> models[Model] == 5, "Data centers require five generator models.");
}
type Model;
```

### Example Description and Configurator Result

When the user sets `Site` to `"Data Center"`, the constraint sets the `Model` quantity to 5. If the user then changes the quantity to 4, the configurator keeps the user's quantity and adds a second `Model` line item with a quantity of 1. The two line items total 5, so the constraint is satisfied. If `@(split = false)` is set on `Model`, the configurator keeps the quantity of 4 and shows the error message "Data centers require five generator models."

## split Configuration Settings

| Product Group Structure | "split" annotation | Engine Action         | user Action                                             | UI Behavior                                                                                                               |
| ----------------------- | ------------------ | --------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Product Classification  | TRUE               | Add multiple products | N/A                                                     | N/A                                                                                                                       |
| Product Classification  | TRUE               | N/A                   | Selecting or adding the product multiple times manually | Multiple instances created (qty = 1 each). User can add more instances, but can't change quantity per instance.           |
| Product Classification  | FALSE              | Add multiple products | N/A                                                     | One instance created with qty > 1. User can change the quantity of this instance, but can't add more instances.           |
| Product Classification  | FALSE              | N/A                   | Selecting or adding the product multiple times manually | One instance created with qty = 1. User can change the quantity of this instance, but can't add more instances.           |
| Product Classification  | (empty)            | Add multiple products | N/A                                                     | One instance created with qty > 1. User can change quantity and can add more instances.                                   |
| Product Classification  | (empty)            | N/A                   | Selecting or adding the product multiple times manually | One instance created with qty = 1. User can change quantity and can add more instances.                                   |
| Individual Product      | TRUE               | Add multiple products | N/A                                                     | Multiple line items created, but Configurator displays only one instance. Users cannot modify quantity for that instance. |
| Individual Product      | TRUE               | N/A                   | Selecting or adding the product manually                | One instance created with qty = 1. Users cannot change quantity.                                                          |
| Individual Product      | FALSE              | Add multiple products |                                                         | One instance created with qty > 1. Users can't modify quantity for that instance.                                         |
| Individual Product      | FALSE              | N/A                   | Selecting or adding the product manually                | One instance created with qty = 1. Users can modify quantity for that instance.                                           |
| Individual Product      | (empty)            | Add multiple products |                                                         | One instance created with qty > 1. Users can't modify quantity for that instance.                                         |
| Individual Product      | (empty)            | N/A                   | Selecting or adding the product manually                | One instance created with qty = 1. Users can modify quantity for that instance.                                           |

## See Also

- [Relationship Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-relationship-annotations.md)
- [Type Annotations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-type-annotations.md)
