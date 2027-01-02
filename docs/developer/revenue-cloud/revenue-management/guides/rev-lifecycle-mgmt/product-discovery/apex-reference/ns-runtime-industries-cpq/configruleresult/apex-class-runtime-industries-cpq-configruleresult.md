---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efe7586dc128964c18285b3352225661aa2767e6ec9af00ace1a0d896b224ec4
title: ConfigRuleResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/configruleresult/apex-class-runtime-industries-cpq-configruleresult.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-configruleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aff40c2effc87147f5f805b8781c8de1e1728d64793ba35de50e06755502613
products:
  - Revenue Cloud
---

# ConfigRuleResult Class

Contains the results of configuration rule evaluation, including message rules, product recommendation rules, and visibility rules that are applied during product configuration.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ConfigRuleResult Constructor](#configruleresult-constructor)**  


    Learn more about the constructor that's available with the ConfigRuleResult class.

-   **[ConfigRuleResult Properties](#configruleresult-properties)**  


    Contains properties to store configuration rule evaluation results.


## ConfigRuleResult Constructor

Learn more about the constructor that's available with the ConfigRuleResult class.

The `ConfigRuleResult` class includes this constructor.

-   **[ConfigRuleResult(transactionContextId, messageRules, productRecommendationRules, visibilityRules, errors)](#configruleresulttransactioncontextid-messagerules-productrecommendationrules-visibilityrules-errors)**  


    Constructor to create a ConfigRuleResult instance with configuration rule evaluation results.


### `ConfigRuleResult(transactionContextId, messageRules, productRecommendationRules, visibilityRules, errors)`

Constructor to create a ConfigRuleResult instance with configuration rule evaluation results.

#### Signature

`public ConfigRuleResult(String transactionContextId, List<runtime_industries_cpq.MessageRule> messageRules, List<runtime_industries_cpq.ProductRecommendationRule> productRecommendationRules, List<runtime_industries_cpq.VisibilityRule> visibilityRules, List<String> errors)`



#### Parameters

**_transactionContextId_**

Type: String

The ID of the transaction context for this configuration rule evaluation.

**_messageRules_**

Type: List\<runtime_industries_cpq.MessageRule>

List of message rules that were evaluated during configuration.

**_productRecommendationRules_**

Type: List\<runtime_industries_cpq.ProductRecommendationRule>

List of product recommendation rules that were evaluated during configuration.

**_visibilityRules_**

Type: List\<runtime_industries_cpq.VisibilityRule>

List of visibility rules that were evaluated during configuration.

**_errors_**

Type: List\<String>

List of error messages from the configuration rule evaluation, if any.

## ConfigRuleResult Properties

Contains properties to store configuration rule evaluation results.

The `ConfigRuleResult` class includes these properties.

-   **[errors](#errors)**  


    Get the list of error messages.

-   **[messageRules](#messagerules)**  


    Get the list of messagerule.

-   **[productRecommendationRules](#productrecommendationrules)**  


    Get the list of productrecommendationrule.

-   **[transactionContextId](#transactioncontextid)**  


    Get the ID of the transactioncontext.

-   **[visibilityRules](#visibilityrules)**  


    Get the list of visibilityrule.


### `errors`

Get the list of error messages.

#### Signature

`public List<String> errors {get; set;}`



#### Property Value

Type: List\<String>

### `messageRules`

Get the list of messagerule.

#### Signature

`public List<runtime_industries_cpq.MessageRule> messageRules {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.MessageRule](https://developer.salesforce.com/docs/revenue/revenue-management/messagerule/apex-class-runtime-industries-cpq-messagerule.md#messagerule-class)>

### `productRecommendationRules`

Get the list of productrecommendationrule.

#### Signature

`public List<runtime_industries_cpq.ProductRecommendationRule> productRecommendationRules {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductRecommendationRule](https://developer.salesforce.com/docs/revenue/revenue-management/productrecommendationrule/apex-class-runtime-industries-cpq-productrecommendationrule.md#productrecommendationrule-class)>

### `transactionContextId`

Get the ID of the transactioncontext.

#### Signature

`public String transactionContextId {get; set;}`



#### Property Value

Type: String

### `visibilityRules`

Get the list of visibilityrule.

#### Signature

`public List<runtime_industries_cpq.VisibilityRule> visibilityRules {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.VisibilityRule](https://developer.salesforce.com/docs/revenue/revenue-management/visibilityrule/apex-class-runtime-industries-cpq-visibilityrule.md#visibilityrule-class)>

