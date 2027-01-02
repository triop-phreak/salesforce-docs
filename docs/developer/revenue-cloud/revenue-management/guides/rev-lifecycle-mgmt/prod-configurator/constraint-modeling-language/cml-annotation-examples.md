---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4aa1695c08f327cedd3c440e1e6ab33d0f8a4cc7b4c8758a5834eec3ff6706bf
title: Annotation Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-annotation-examples.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e35472d56d49bf65a4cad4b09f5d80be6eeaa87a97ef502875661af9a287cfbd
products:
  - Revenue Cloud
---

# Annotation Examples

Constraint Modeling Language (CML) annotations are labels that you add to parts of a model, such as types, variables, relationships, and constraints. Annotations control how these elements are shown and how they behave in the configurator. Annotations help fine-tune the configurator and the constraint engine without changing the actual structure of the model.

The examples explain what each annotation does, where it can be used in the model, what kinds of values it supports, and how it behaves when the configurator runs and evaluates constraints. CML code samples show how the annotation works in practice.

-   **[closeRelation Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-closerelation.md)**  


    closeRelation is a CML annotation that controls addition of new line items to the relationship by the engine.

-   **[configurable Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-configurable.md)**  


    `configurable` is a CML annotation that controls whether a model element can be configured.

-   **[defaultValue Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-defaultvalue.md)**  


    The `defaultValue` annotation is used on a variable to define the value it should start with when configuration begins.

-   **[domainComputation Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-domaincomputation.md)**  


    `domainComputation` is a CML annotation that specifies how the domain of a model element is determined, either by using a fixed domain or by computing the domain dynamically during configuration.

-   **[guardrails Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-guardrails.md)**  


    guardrails is a CML annotation that prevent the constraint engine from changing specified attributes or relations when it resolves the constraint.

-   **[peelable Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-peelable.md)**  


    The `peelable` annotation is used to create soft selection values and allow the engine to modify these selections to satisfy a constraint.

-   **[productField Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-productfield.md)**  


    productField is a CML annotation that defines the Product2 field on a variable. productField loads the value from Product Catalog Management (PCM) during constraint model activation.

-   **[propagateUp Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-propagateup.md)**  


    `propagateUp` is a Constraint Modeling Language (CML) annotation that controls aggregation propagation between children and parent elements.

-   **[relatedAttributes Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-relatedattributes.md)**  


    `relatedAttributes` is a Constraint Modeling Language (CML) annotation that resets the domain to the original one for domainComputation.

-   **[sequence Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-sequence.md)**  


    The `sequence` annotation defines the execution and configuration order of elements in a Constraint Modeling Language (CML) model.

-   **[split Annotation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-split.md)**  


    `split` is a Constraint Modeling Language (CML) annotation that specifies whether the instances of the type should be split or not.


