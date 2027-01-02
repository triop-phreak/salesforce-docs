---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d2e73ddbee1d01d6e6d1726f33ec58e1f33fecaa3a5972a0aae0cf29ceefc13
title: LearningEvaluation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-enablement/learningevaluation/apex-class-sfdc-enablement-learningevaluation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdc-enablement-learningevaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d980765ca011345e8348101da72d82b324a3e1229030ce2fcee081012a09b1f
products:
  - Salesforce Platform
---

# LearningEvaluation Class

Contains methods to retrieve and update details that are required to evaluate a learning item.

## Namespace

[sfdc_enablement](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-enablement.md)

## Usage

Pass this class as input to the [ sfdc_enablement.LearningEvaluationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/learningevaluationresult/apex-class-sfdc-enablement-learningevaluationresult.md#learningevaluationresult-class) class.

## Example

See example code in [sfdc_enablement.LearningItemEvaluationHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/learningitemevaluationhandler/apex-class-sfdc-enablement-learningitemevaluationhandler.md#learningitemevaluationhandler-class).

-   **[LearningEvaluation Methods](#learningevaluation-methods)**  


## LearningEvaluation Methods

The following are methods for `LearningEvaluation`.

-   **[getDetails()](#getdetails)**  


    Retrieves the details associated with the learning evaluation instance.

-   **[getLearningItemId()](#getlearningitemid)**  


    Retrieves the record ID of the learning item that's associated with this learning evaluation instance.

-   **[setDetails(details)](#setdetailsdetails)**  


    Sets or updates the details of the learning item record for this learning evaluation instance.

-   **[setLearningItemId(learningItemId)](#setlearningitemidlearningitemid)**  


    Sets or updates the learning item record ID for this learning evaluation instance.


### `getDetails()`

Retrieves the details associated with the learning evaluation instance.

#### Signature

`public Map<String,Object> getDetails()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Object](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/object/apex-class-system-object.md#object-class)>

### `getLearningItemId()`

Retrieves the record ID of the learning item that's associated with this learning evaluation instance.

#### Signature

`public String getLearningItemId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `setDetails(details)`

Sets or updates the details of the learning item record for this learning evaluation instance.

#### Signature

`public void setDetails(Map<String,Object> details)`



#### Parameters

-   **_details_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Object](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/object/apex-class-system-object.md#object-class)\>

    The details of the learning item record that you get by calling [evaluateLearningItem API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-evaluate-learning-item.html).


#### Return Value

Type: void

### `setLearningItemId(learningItemId)`

Sets or updates the learning item record ID for this learning evaluation instance.

#### Signature

`public void setLearningItemId(String learningItemId)`



#### Parameters

-   **_learningItemId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

