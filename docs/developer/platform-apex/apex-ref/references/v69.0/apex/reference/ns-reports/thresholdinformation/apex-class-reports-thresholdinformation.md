---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a93b6092cc96fd5ebd0adc1b7cee1308be503bb6b4151e6eabfa607801b506f
title: ThresholdInformation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/thresholdinformation/apex-class-reports-thresholdinformation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-thresholdinformation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23dffc229cb6b522985d8d4b901b36be5245cadf5d7ebb011260e3f1c336ca1e
products:
  - Salesforce Platform
---

# ThresholdInformation Class

Contains a list of evaluated conditions for a report notification.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[ThresholdInformation Constructors](#thresholdinformation-constructors)**  

-   **[ThresholdInformation Methods](#thresholdinformation-methods)**  


## ThresholdInformation Constructors

The following are constructors for `ThresholdInformation`.

-   **[ThresholdInformation(evaluatedConditions)](#thresholdinformationevaluatedconditions)**  


    Creates a new instance of the `Reports.EvaluatedCondition` class.


### ThresholdInformation(evaluatedConditions)

Creates a new instance of the `Reports.EvaluatedCondition` class.

#### Signature

`public ThresholdInformation(List<Reports.EvaluatedCondition> evaluatedConditions)`



#### Parameters

-   **_evaluatedConditions_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.EvaluatedCondition](https://developer.salesforce.com/docs/platform/apex-ref/references/evaluatedcondition/apex-class-reports-evaluatedcondition.md#evaluatedcondition-class)\>

    A list of `Reports.EvaluatedCondition` objects.


## ThresholdInformation Methods

The following are methods for `ThresholdInformation`.

-   **[getEvaluatedConditions()](#getevaluatedconditions)**  


    Returns a list of evaluated conditions for a report notification.


### getEvaluatedConditions()

Returns a list of evaluated conditions for a report notification.

#### Signature

`public List<Reports.EvaluatedCondition> getEvaluatedConditions()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.EvaluatedCondition](https://developer.salesforce.com/docs/platform/apex-ref/references/evaluatedcondition/apex-class-reports-evaluatedcondition.md#evaluatedcondition-class)>

