---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0221babe96fdd4cb8f0ed44a43137e1cd03588342fea9deeec7f88740c9a14c6
title: "Type Associations: Include Only the Products and Attributes the Model Needs"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-type-associations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-type-associations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1d8cc20658756919b0ee5e479ff3ffba842ecf80f7c9e3be635015ea9e03b3b
products:
  - Revenue Cloud
---

# Type Associations: Include Only the Products and Attributes the Model Needs

Every product associated with a CML type, and every attribute declared on that type, increases model size. Associate only the products the model configures, and declare only the attributes the model uses.

If you associate a product classification with a type, every product in the classification is added to the model, including products that the model never configures.

In this example, a generator needs a starter battery. The Batteries classification contains 100 products, including batteries for generators, solar systems, and forklifts, and has 25 attributes. The generator model's constraints use only two batteries and one attribute, `voltage`.



```nolang
type Generator : LineItem {
    string engineSize = ["Small", "Large"];
    relation battery : Battery[1];
    exclude(engineSize == "Large", battery[Battery12V], "Large engines need a 24V battery");
}

type Battery : LineItem {
    string voltage = ["12V", "24V"]; // The only attribute that constraints use
    // Not declared: chemistry, weight, dimensions, warranty, terminalType, and 20 more
}

type Battery12V : Battery;
type Battery24V : Battery;
```

| Type Association                                                                                          | Products in the Model |
| --------------------------------------------------------------------------------------------------------- | --------------------- |
| Not recommended: The Batteries classification is associated with `Battery`                                | 100                   |
| Recommended: `BAT-12V-G` is associated with `Battery12V`, and `BAT-24V-G` is associated with `Battery24V` | 2                     |

## Products

- Associate the specific products that the model configures, not their whole classification. Classification membership and type association are separate settings.
- When you remove or replace a type, associate its products with the replacement type.
- After you update the type associations, make sure the number of resolved products is what you expect.

## Attributes

- Declare only the attributes that constraints, rules, messages, or the configuration UI use. Other attributes stay on the product record.
- Keep each attribute's picklist values consistent with its catalog values.
