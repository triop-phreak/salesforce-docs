---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71e2c25e00754d5c26baf37d3bf4ee26927a3910d07d72d8fe6832c4404d3b79
title: Constraint Modeling Language
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-what-is-constraint-modeling-language.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-what-is-constraint-modeling-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1467ac80d8b9c6a540b7fb3a3775080bc56de1318ccb48c67c96f425c8b3c0a9
products:
  - Revenue Cloud
---

# Constraint Modeling Language

Constraint Modeling Language (CML) is a domain-specific language that defines models for complex systems. For product configuration, constraint models describe real-world entities and their relationships to each other.

Constraint models enforce business logic declaratively, without the need for extensive code in a general-purpose programming language. In Product Configurator, a product designers or admin create a constraint model in CML, then Constraint Rules Engine compiles the CML code. The constraint model enforces requirements in a product configuration to comply with the specified constraints.

**note:** When you enable Constraint Rules Engine in Product Configurator, any rules you created using Business Rules Engine no longer execute. But, you can export rules from Business Rules Engine and convert them to CML code. For more information, see [Define Rules Engine with Transaction Processing Types](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&type=5) and [Convert Rules from Business Rules Engine into CML Code](https://help.salesforce.com/s/articleView?id=ind.product_configurator_convert_bre_rules_to_cml.htm&type=5).

To build a constraint model in CML, use this basic workflow.

-   Create global properties and settings that are header-level declarations in CML that define the foundational, fixed values for the entire constraint model. They’re crucial for setting up the core configuration environment and ensuring reusability across the model.
-   Create variables to define the properties or characteristics of a type. Variables can hold different kinds of data, such as strings, numbers, or lists, and can be calculated from other variables and values. In Revenue Management, variables represent product fields, product attributes, and sometimes context tags. See [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm) in Salesforce Help.
-   Define types, which represent entities or objects in the model. Types are the building blocks of CML. They're similar to classes in object-oriented programming. In Revenue Management, types represent standalone products, bundles, product components, and product classes.
-   Define relationships that describe how different types are associated with each other. In Revenue Management, relationships represent the product structure in a bundle. For example, the root product has a relationship with its components.
-   Apply constraints to define logical restrictions, and enforce rules and conditions on types, variables, and relationships.

In Product Configurator, use the Visual Builder and CML Editor in Constraint Builder to create constraint models with CML.

-   [Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm)
-   [Define Constraints and Rules with the Visual Builder](https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_visual_builder.htm)
-   [Use Code to Define Constraints and Rules in the CML Editor](https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_cml_editor.htm)

See the linked topics for information on working with CML, including detailed code examples.

-   **[Modeling a Generator Set](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-constraint-model-example-modeling-a-generator-set.md)**  


    The Constraint Model for a Generator Set examples use CML to define a technical power configuration, illustrating concepts such as calculated variables, enforcement of external standards, and component selection based on requirements.

-   **[Core Concepts](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-core-concepts.md)**  


    Constraint Modeling Language (CML) includes components that cover high-level global configurations to specific data types and constraints.

-   **[Core Concept Examples](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-core-concept-examples.md)**  


    These examples illustrate core Constraint Modeling Language (CML) concepts including type, relationships, constraints, and so on.

-   **[Annotation Examples](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-examples.md)**  


    Constraint Modeling Language (CML) annotations are labels that you add to parts of a model, such as types, variables, relationships, and constraints. Annotations control how these elements are shown and how they behave in the configurator. Annotations help fine-tune the configurator and the constraint engine without changing the actual structure of the model.

-   **[Constraint Modeling Language (CML) Best Practices](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-best-practices.md)**  


    To prevent performance degradation or unexpected behaviors when the constraint engine executes CML code, follow these practices when writing code.

-   **[Business-Centric Constraint Modeling Language (CML) Guidelines](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-business-centric-cml-guidelines-quantity-and-aggregation-fun.md)**  


    Constraint Modeling Language (CML) must accurately calculate the total sum or aggregate of specific attributes like quantity or userCount across child components, especially in complex configurations requiring group-level aggregation

-   **[Debugging Constraint Modeling Language (CML)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-debugging-cml.md)**  


    For optimal performance with CML, follow the performance guidelines and use debug logging to debug constraint models.

-   **[Model Structure](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-appendix-model-structure.md)**  


    The tables on the following pages show the structure for the constraint model in Core Concept Examples.


