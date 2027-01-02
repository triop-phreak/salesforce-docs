---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3123965bae188b8c36abd551a854aa1a97b971c4669ba21507cdecbd26e354b
title: Modeling a Generator Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-constraint-model-example-modeling-a-generator-set.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-constraint-model-example-modeling-a-generator-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f9f6078c7a62d2aae41445722a5de5c2d24284709ea73366e43250b3b3eecda
products:
  - Revenue Cloud
---

# Modeling a Generator Set

The Constraint Model for a Generator Set examples use CML to define a technical power configuration, illustrating concepts such as calculated variables, enforcement of external standards, and component selection based on requirements.

The [examples](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-core-concept-examples.md) correspond to the [CML core concepts](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-core-concepts.md) linked here. See the Generator Set examples for code samples that use the core concepts.

-   Global Properties and Settings—`VOLTAGE_REGEX` is a global constant that defines a fixed regular expression pattern used for validation or parsing throughout the model.
-   Types—`GeneratorSet` is the root type that represents the main entity. `GeneralModel` represents a related component type.
-   Variables—The `GeneratorSet` type defines variables like `requiredKW` (the user's power requirement), `Voltage`, and calculated variables like `surgeLoadKW` and `Voltage3` (derived from parsing the `Voltage` string).
-   Relationships—The `GeneralModels` relation connects the `GeneratorSet` type to its possible configurations (`GeneralModel`).
-   Constraints—Constraints enforce critical business rules and safety standards, such as ensuring the selected generator model's power meets the required threshold, or restricting configuration options (such as `Voltage`) based on the specified compliance standards (`Listing-UL 2200`).

