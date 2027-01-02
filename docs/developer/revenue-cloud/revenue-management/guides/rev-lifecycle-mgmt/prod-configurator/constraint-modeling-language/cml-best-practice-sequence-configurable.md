---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c87ad69f355f41beb2becd09fc4d9e5e953b283ad1be5ea28f4dff1010d3a6f0
title: "Sequence and Configurable: Control Whether the Solver Overrides User Input"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-sequence-configurable.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-sequence-configurable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c1abfe3f8fe659c8fdf77b45460badb9437c219cba159857b50c2569a48afeb
products:
  - Revenue Cloud
---

# Sequence and Configurable: Control Whether the Solver Overrides User Input

Using the configurable property with the sequence variable affects how the solver handles attributes and whether it overrides user input.

Using the `configurable` property with the `sequence` variable affects how the solver handles attributes. When configurable is set to `true`, the user can set attribute values, and the solver doesn't override user input unless no other solution exists. When `configurable` is set to `false`, the solver sets attribute values.

In this example for type A, `attribute1` is set to `configurable = true`. The user can set the value, and the solver doesn't override the user input unless no other solution exists. When the left-hand side of the rule is true, the constraint doesn't change `attribute1` to "`Enum3`".



```nolang
type A : System {
    @(defaultValue = "Enum1", domainComputation = "true", configurable = true, sequence = 48)
    string attribute1 = ["Enum1", "Enum2", "Enum3"];

  @(configurable = false, defaultValue = "0", sequence = 30)
    decimal(2) attribute2 = f(x, y, z);
    constraint((attribute2 > 3 && attribute2 <= 5) -> attribute1 == "Enum3", "message");
}
```

In this example for type B, `attribute1` is set to `configurable = false`. The solver propagates values to satisfy constraints. When the left-hand side of the rule is true, the constraint automatically sets `attribute1` to "`Enum3`".



```nolang
type B : System {
    @(defaultValue = "Enum1", domainComputation = "true", configurable = false, sequence = 48)
    string attribute1 = ["Enum1", "Enum2", "Enum3"];

  @(configurable = false, defaultValue = "0", sequence = 30)
    decimal(2) attribute2 = f(x, y, z);
    constraint((attribute2 > 3 && attribute2 <= 5) -> attribute1 == "Enum3", "message");
```

Use mindful sequencing in CML to avoid backtracking by the solver when looking for a solution, as in this example.



```nolang
type LaptopProBundle {

    //relation mouse : Mouse[1..20];
    //The relation mouse has the highest sequence
    relation warranty : Warranty[0..10];
    relation software : Software;
    relation printerBundle : PrinterBundle;
    relation laptop : Laptop[1..10];
    relation mouse : Mouse[1..20];
    //Put highest sequence last to avoid backtracking

    int mouseQty = laptop[Laptop] + warranty[Warranty];


    constraint(mouse[Mouse] > 0 -> mouse[Mouse] == mouseQty,
               "mouse[Mouse] = laptop[Laptop] + warranty[Warranty]");
```
