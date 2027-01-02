---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbb48e3c93184f9030d1ae214e64fc23bbac200905dfd4537013c00ecb6033c2
title: EvaluatedCondition Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/evaluatedcondition/apex-class-reports-evaluatedcondition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-evaluatedcondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dedaa968993938653a72476993632511246bbd2c3cb325c509663d8e0e07121
products:
  - Salesforce Platform
---

# EvaluatedCondition Class

Contains the individual components of an evaluated condition for a report notification, such as the aggregate name and label, the operator, and the value that the aggregate is compared to.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[EvaluatedCondition Constructors](#evaluatedcondition-constructors)**  

-   **[EvaluatedCondition Methods](#evaluatedcondition-methods)**  


## EvaluatedCondition Constructors

The following are constructors for `EvaluatedCondition`.

-   **[EvaluatedCondition(aggregateName, aggregateLabel, compareToValue, aggregateValue, displayCompareTo, displayValue, operator)](#evaluatedconditionaggregatename-aggregatelabel-comparetovalue-aggregatevalue-displaycompareto-displayvalue-operator)**  


    Creates a new instance of the `Reports.EvaluatedConditions` class using the specified parameters.


### EvaluatedCondition(aggregateName, aggregateLabel, compareToValue, aggregateValue, displayCompareTo, displayValue, operator)

Creates a new instance of the `Reports.EvaluatedConditions` class using the specified parameters.

#### Signature

`public EvaluatedCondition(String aggregateName, String aggregateLabel, Double compareToValue, Double aggregateValue, String displayCompareTo, String displayValue, Reports.EvaluatedConditionOperator operator)`



#### Parameters

-   **_aggregateName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The unique API name of the aggregate.

-   **_aggregateLabel_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The localized display name of the aggregate.

-   **_compareToValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The value that the aggregate is compared to in the condition.

-   **_aggregateValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The actual value of the aggregate when the report is run.

-   **_displayCompareTo_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The value that the aggregate is compared to in the condition, formatted for display. For example, a display value for a currency is $20.00 or USD20.00 instead of 20.00.

-   **_displayValue_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The value of the aggregate when the report is run, formatted for display. For example, a display value for a currency is $20.00 or USD20.00 instead of 20.00.

-   **_operator_**:

    Type: [Reports.EvaluatedConditionOperator](https://developer.salesforce.com/docs/platform/apex-ref/references/evaluatedconditionoperator/apex-enum-reports-evaluatedconditionoperator.md)

    The operator used in the condition.


## EvaluatedCondition Methods

The following are methods for `EvaluatedCondition`.

-   **[getAggregateLabel()](#getaggregatelabel)**  


    Returns the localized display name of the aggregate.

-   **[getAggregateName()](#getaggregatename)**  


    Returns the unique API name of the aggregate.

-   **[getCompareTo()](#getcompareto)**  


    Returns the value that the aggregate is compared to in the condition.

-   **[getDisplayCompareTo()](#getdisplaycompareto)**  


    Returns the value that the aggregate is compared to in the condition, formatted for display. For example, a display value for a currency is $20.00 or USD20.00 instead of 20.00.

-   **[getDisplayValue()](#getdisplayvalue)**  


    Returns the value of the aggregate when the report is run, formatted for display. For example, a display value for a currency is $20.00 or USD20.00 instead of 20.00.

-   **[getOperator()](#getoperator)**  


    Returns the operator used in the condition.

-   **[getValue()](#getvalue)**  


    Returns the actual value of the aggregate when the report is run.


### getAggregateLabel()

Returns the localized display name of the aggregate.

#### Signature

`public String getAggregateLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getAggregateName()

Returns the unique API name of the aggregate.

#### Signature

`public String getAggregateName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getCompareTo()

Returns the value that the aggregate is compared to in the condition.

#### Signature

`public Double getCompareTo()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### getDisplayCompareTo()

Returns the value that the aggregate is compared to in the condition, formatted for display. For example, a display value for a currency is $20.00 or USD20.00 instead of 20.00.

#### Signature

`public String getDisplayCompareTo()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDisplayValue()

Returns the value of the aggregate when the report is run, formatted for display. For example, a display value for a currency is $20.00 or USD20.00 instead of 20.00.

#### Signature

`public String getDisplayValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getOperator()

Returns the operator used in the condition.

#### Signature

`public Reports.EvaluatedConditionOperator getOperator()`



#### Return Value

Type: [Reports.EvaluatedConditionOperator](https://developer.salesforce.com/docs/platform/apex-ref/references/evaluatedconditionoperator/apex-enum-reports-evaluatedconditionoperator.md)

### getValue()

Returns the actual value of the aggregate when the report is run.

#### Signature

`public Double getValue()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

