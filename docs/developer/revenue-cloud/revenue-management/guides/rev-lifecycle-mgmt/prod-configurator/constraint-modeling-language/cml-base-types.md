---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d672fb218416db62f548e6d01bb4ba5085b70cf97073101605f9137df63effa
title: Base Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-base-types.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-base-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc629a70bed449b160167f89f9b291312f3c1949b8bd999af370542dfa98a3eb
products:
  - Revenue Cloud
---

# Base Types

Use a base type to define attributes, relations, and rules once and share them across many product types. A base type isn't linked to a product, so the constraint engine resolves its unlinked relations to specific products and product-related components at runtime.

## How Base Types Work

A type linked to a product with a `Product2` record creates a product type. A type that isn't linked is a base type. A relation on a base type can be unlinked, which means it isn't tied to a product-related component record at design time. The engine resolves an unlinked relation at runtime.

Product types inherit from the base type, so they get its variables, relations, and rules. For how inheritance and overriding work, see [Type Hierarchies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-type-hierarchies.md). When the user configures a product, the engine evaluates the inherited rules against that configuration. The engine places a component product in the relation when the rules match the configuration. If more than one product matches, the user selects the correct match. If none match, the engine throws a validation error. The configuration response returns the product ID and the product-related component ID for the placed product.

Rules defined on a base type apply to every type that inherits from it. To change a rule across a product series, update the rule once on the base type.

A base type uses the same declaration syntax as any other type.



```nolang
type ControlUnit : LineItem {
    string PanelType = ["Automated", "Manual"];
    string Voltage = ["120V", "240V", "400V"];
}
```

## Example: Share Rules Across a Generator Series with a Base Type

This example models a generator series. `Generator` is a base type with three unlinked relations and one rule. When a user configures `StandbyGenerator`, the engine applies the `Generator` rule. It then places a product whose type inherits from `ControlUnit`, such as `AutomatedControlPanel`, in the `controlUnit` relation. Pay attention to the relations on `Generator` that don't name a product, and to the single constraint that every product type inherits.



```nolang
// Base type for the generator series
type Generator : LineItem {
    string ControlPanel = ["Automated", "Manual", "None"];
    string Frequency = ["50Hz", "60Hz"];
    relation alternator : Alternator[1..1];
    relation engine : Engine[1..1];
    relation controlUnit : ControlUnit[1..1];

    // Defined once and applied to every generator in the series
    constraint(Frequency == "50Hz" -> ControlPanel != "Manual", "Manual control panels aren't available for 50Hz generators.");
}

// Base types for component relations
type ControlUnit : LineItem {
    string PanelType = ["Automated", "Manual"];
    string Voltage = ["120V", "240V", "400V"];
}

type Alternator : LineItem {}

type Engine : LineItem {}

// Product types
type StandbyGenerator : Generator {}

type AutomatedControlPanel : ControlUnit {
    string PanelType = "Automated";
}
```

When a user configures `StandbyGenerator`, the configuration response returns the placed products with their product IDs and product-related component IDs.

## See Also

- [Type Hierarchies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-type-hierarchies.md)
- [Relationships](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-relationships.md)
- [Configuration Details](https://developer.salesforce.com/docs/revenue/revenue-management/business-apis/responses/connect-responses-configurator-output.md)
- [Configurator Product Related Component](https://developer.salesforce.com/docs/revenue/revenue-management/business-apis/responses/connect-responses-configurator-product-related-component-output.md)
