---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efd0af5ea51d8ce49d6f68153b301470eba69e273c0cb04ca42351082864af6c
title: Optimize Large Constraint Models
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-large-models.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-large-models.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41558b6db69ce8f6aa24be45fde0839c884ec1fa1435b96da256e5109cb6844f
products:
  - Revenue Cloud
---

# Optimize Large Constraint Models

Optimize a constraint model when it nears its size limit, activates slowly, or configures slowly at run time.

When you activate a constraint model, the platform compiles it into a serialized model. By default, the maximum model size for an org is 25 MB. Only Salesforce can change this limit.

To improve run-time performance, also see [Constraint Modeling Language (CML) Best Practices](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-best-practices.md).

## What Affects Model Size and Activation Time

| Driver                           | Grows With                                                                            | Affects                                  |
| -------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------- |
| Types and relations              | The number of leaf types, one for each bundle product, that repeat the same relations | Model size and activation time           |
| Table constraints                | Table size multiplied by the number of leaf types that inherit the constraint         | Activation time and run-time performance |
| Constraints, rules, and messages | Product-specific logic repeated across products                                       | Activation time and run-time performance |
| Active models                    | The number and size of models that are active at the same time                        | Activation time of each additional model |

Most excess model size comes from repeated structure, not business logic. Removing repeated structure can reduce model size without changing the model's constraints, rules, messages, tables, or attributes.

## Choose an Optimization

Before you change a model, see [Roll Out Constraint Model Optimizations](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-rollout.md).

| If Your Model Has                                                              | Use                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Many bundle types that declare identical relations                             | [Shared Relations: Declare Identical Relations Once](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-share-relations.md)                                                                                                                                   |
| Many bundle types with a few distinct relation layouts                         | [Group Types: Group Bundles That Have Different Relation Layouts](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-group-bundles.md)                                                                                                                        |
| Types associated with whole product classifications, or many unused attributes | [Type Associations: Include Only the Products and Attributes the Model Needs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-type-associations.md), then [Type Generation: Map Products Directly to Declared Types](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-skip-type-generation.md) |
| Relations that no logic references                                             | [Relations: Declare Only the Relations Your Logic Uses](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-allow-missing-relations.md)                                                                                                                        |
| Large table constraints                                                        | [Table Constraints: Declare Tables on the Types That Use Them](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-scope-tables.md) and [Table Rows: Load Only the Rows the Model Needs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-filter-table-rows.md)                                    |
| Many active models                                                             | [Active Models: Limit the Number of Active Models](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-active-models.md)                                                                                                                                       |
| Many product-specific rules                                                    | [Rules: Review Repeated Rules as a Separate Change](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-repeated-rules.md)                                                                                                                                     |
