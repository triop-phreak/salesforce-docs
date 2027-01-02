---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f85edf3efec13c668ad7898d93782a82ead44efbbf4b782388433838f502a9f
title: LearningEvaluationResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-enablement/learningevaluationresult/apex-class-sfdc-enablement-learningevaluationresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdc-enablement-learningevaluationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10ad04127c57ea0757c67033a98ae243237458b0a8f25c37c06af93832eff7f6
products:
  - Salesforce Platform
---

# LearningEvaluationResult Class

Represents a user’s progress and progress status of a custom exercise in an Enablement program.

## Namespace

[sfdc_enablement](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-enablement.md)

## Usage

To calculate the user’s progress through an exercise as a percentage and return the progress status, use the `sfdc_enablement.LearningEvaluationResult` class inside the [sfdc_enablement.LearningItemEvaluationHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/learningitemevaluationhandler/apex-class-sfdc-enablement-learningitemevaluationhandler.md#learningitemevaluationhandler-class). In your custom code, set the percentages to correspond to these [sfdc_enablement.LearningItemProgressStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/learningitemprogressstatus/apex-enum-sfdc-enablement-learningitemprogressstatus.md) enum values.

-   `NotStarted` is equal to 0.00
-   `InProgress` is from 0.01 through 99.99
-   `Completed` is equal to 100.00

## Example

See example code in [sfdc_enablement.LearningItemEvaluationHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/learningitemevaluationhandler/apex-class-sfdc-enablement-learningitemevaluationhandler.md#learningitemevaluationhandler-class).

-   **[LearningEvaluationResult Methods](#learningevaluationresult-methods)**  


## LearningEvaluationResult Methods

The following are methods for `LearningEvaluationResult`.

-   **[getLearningItemProgress()](#getlearningitemprogress)**  


    Returns the progress percentage of the learning item.

-   **[getLearningItemProgressStatus()](#getlearningitemprogressstatus)**  


    Retrieves the progress status of the learning item.

-   **[setLearningItemProgress(learningItemProgress)](#setlearningitemprogresslearningitemprogress)**  


    Sets the progress percentage of the learning item.

-   **[setLearningItemProgressStatus(learningItemProgressStatus)](#setlearningitemprogressstatuslearningitemprogressstatus)**  


    Sets the progress status of the learning item.


### `getLearningItemProgress()`

Returns the progress percentage of the learning item.

#### Signature

`public Double getLearningItemProgress()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

The progress percentage is formatted to two decimal places.

### `getLearningItemProgressStatus()`

Retrieves the progress status of the learning item.

#### Signature

`public sfdc_enablement.LearningItemProgressStatus getLearningItemProgressStatus()`



#### Return Value

Type: [sfdc_enablement.LearningItemProgressStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/learningitemprogressstatus/apex-enum-sfdc-enablement-learningitemprogressstatus.md)

### `setLearningItemProgress(learningItemProgress)`

Sets the progress percentage of the learning item.

#### Signature

`public void setLearningItemProgress(Double learningItemProgress)`



#### Parameters

-   **_learningItemProgress_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The progress in percentage formatted to two decimal places.


#### Return Value

Type: void

### `setLearningItemProgressStatus(learningItemProgressStatus)`

Sets the progress status of the learning item.

#### Signature

`public void setLearningItemProgressStatus(sfdc_enablement.LearningItemProgressStatus learningItemProgressStatus)`



#### Parameters

-   **_learningItemProgressStatus_**:

    Type: [Sfdc_enablement.LearningItemProgressStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/learningitemprogressstatus/apex-enum-sfdc-enablement-learningitemprogressstatus.md)


#### Return Value

Type: void

