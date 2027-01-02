---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cf97e5f293b039f1a294c7de2364f33281fca9d4e847eb02670c28ef64c0182
title: ConsumptionCard Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdw/consumptioncard/apex-class-sfdw-consumptioncard.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdw-consumptioncard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b1432ef7fe13cc9c8c9ba74a2cc3fcff307bb2ab1b3b11d2950f98767aa1e96
products:
  - Salesforce Platform
---

# ConsumptionCard Class

Represents a Digital Wallet consumption card, including its consumption, total entitlement, and related consumption alerts.

## Namespace

[sfdw](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdw.md)

-   **[ConsumptionCard Constructors](#consumptioncard-constructors)**  

-   **[ConsumptionCard Properties](#consumptioncard-properties)**  


## ConsumptionCard Constructors

The following are constructors for `ConsumptionCard`.

-   **[ConsumptionCard(cardDefinitionDeveloperName, businessEnvType, usageModel, unitsConsumed, totalEntitlement, consumptionAlerts)](#consumptioncardcarddefinitiondevelopername-businessenvtype-usagemodel-unitsconsumed-totalentitlement-consumptionalerts)**  


    Creates a new instance of the ConsumptionCard class using the specified card details and alerts.


### `ConsumptionCard(cardDefinitionDeveloperName, businessEnvType, usageModel, unitsConsumed, totalEntitlement, consumptionAlerts)`

Creates a new instance of the ConsumptionCard class using the specified card details and alerts.

#### Signature

`public ConsumptionCard(String cardDefinitionDeveloperName, String businessEnvType, String usageModel, Double unitsConsumed, Double totalEntitlement, List<sfdw.ConsumptionAlert> consumptionAlerts)`



#### Parameters

- _cardDefinitionDeveloperName_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The developer name for the consumption card.

- _businessEnvType_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The environment type of the org containing the card’s entitlement.

- _usageModel_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The buying model for the consumption card.

- _unitsConsumed_

    - : Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

      The number of units consumed for the consumption card.

- _totalEntitlement_

    - : Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

      The total entitlement available for the consumption card.

- _consumptionAlerts_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-methods) \<sfdw.ConsumptionAlert>

      The consumption alerts already triggered for the consumption card.

## ConsumptionCard Properties

The following are properties for `ConsumptionCard`.

-   **[businessEnvType](#businessenvtype)**  


    The environment type of the org containing the card’s entitlement.

-   **[cardDefinitionDeveloperName](#carddefinitiondevelopername)**  


    The developer name for the consumption card.

-   **[consumptionAlerts](#consumptionalerts)**  


    The consumption alerts already triggered for the consumption card.

-   **[totalEntitlement](#totalentitlement)**  


    The total entitlement available for the consumption card.

-   **[unitsConsumed](#unitsconsumed)**  


    The number of units consumed for the consumption card.

-   **[usageModel](#usagemodel)**  


    The buying model of the consumption card.


### `businessEnvType`

The environment type of the org containing the card’s entitlement.

#### Signature

`public String businessEnvType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `cardDefinitionDeveloperName`

The developer name for the consumption card.

#### Signature

`public String cardDefinitionDeveloperName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `consumptionAlerts`

The consumption alerts already triggered for the consumption card.

#### Signature

`public List<sfdw.ConsumptionAlert> consumptionAlerts {get; set;}`



#### Property Value

Type: List\<sfdw.ConsumptionAlert>

### `totalEntitlement`

The total entitlement available for the consumption card.

#### Signature

`public Double totalEntitlement {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `unitsConsumed`

The number of units consumed for the consumption card.

#### Signature

`public Double unitsConsumed {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `usageModel`

The buying model of the consumption card.

#### Signature

`public String usageModel {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

