---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79449ade0fd36f52df2203f59c8cde4eb74ee54f481b506a5312d80f3a48b317
title: LearningItemEvaluationHandler Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-enablement/learningitemevaluationhandler/apex-class-sfdc-enablement-learningitemevaluationhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdc-enablement-learningitemevaluationhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34bd40839717eb4297ab6ea4032f8c1f596185526a27a2fcffd211111c033b47
products:
  - Salesforce Platform
---

# LearningItemEvaluationHandler Class

Contains methods to customize the evaluation process of a learning item.

## Namespace

[sfdc_enablement](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-enablement.md)

## Usage

Extend this class and implement your custom progress evaluation method. Then link this class to a [LearningItemType metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_learningitemtype.htm) record by passing the Apex class name to the `ApexEvaluationHandler` field.

## Example

This code updates a user’s progress when they take a custom screen flow exercise in an Enablement program. The code updates the progress by checking the number of screens the user has navigated, calculating the progress percentage, and returning the progress status. See [Track a User's Progress in a Custom Exercise](https://developer.salesforce.com/docs/sales/enablement/guide/custom-exercise-track-progress.html) from *Salesforce Developer Guide*: Sales Programs and Partner Tracks with Enablement.


```apex
global with sharing class ScreenFlowEvaluationHandler extends sfdc_enablement.LearningItemEvaluationHandler {
    global override sfdc_enablement.LearningEvaluationResult evaluate(sfdc_enablement.LearningEvaluation learningEvaluation) {
        sfdc_enablement.LearningEvaluationResult result = new sfdc_enablement.LearningEvaluationResult();
        Double percentage = 100.0d;

        Map<String, Object> details = learningEvaluation.getDetails();

        String currentScreen = (String) details.get('currentScreen');

        String allScreensString = (String) details.get('allScreens');
        List<String> allScreens = allScreensString.split(',');
        
        String status = (String) details.get('status');
        if (status == 'FINISHED') {
            percentage = 100;
        } else {
            Integer index = 0;
            for (Integer i = 0; i < allScreens.size(); i++) {
                if (allScreens.get(i).equals(currentScreen)) {
                    index = i + 1;
                    break;
                }
            }

            if (index == allScreens.size()) {
                percentage = 99.0d;
            } else {
                percentage = (Double.valueOf(index) / Double.valueOf(allScreens.size())) * 100.0d;
            }
        }

        result.setLearningItemProgress(percentage);
        
        if (percentage == 100.0d) {
            result.setLearningItemProgressStatus(sfdc_enablement.LearningItemProgressStatus.Completed);            
        } else if (percentage == 0.0d) {
            result.setLearningItemProgressStatus(sfdc_enablement.LearningItemProgressStatus.NotStarted);            
        } else {
            result.setLearningItemProgressStatus(sfdc_enablement.LearningItemProgressStatus.InProgress);
        }
        
        return result;
    }
}
```

-   **[LearningItemEvaluationHandler Methods](#learningitemevaluationhandler-methods)**  


## LearningItemEvaluationHandler Methods

The following are methods for `LearningItemEvaluationHandler`.

-   **[evaluate(learningEvaluation)](#evaluatelearningevaluation)**  


    Contains the custom logic for evaluating a learning item.


### `evaluate(learningEvaluation)`

Contains the custom logic for evaluating a learning item.

#### Signature

`public Sfdc_enablement.LearningEvaluationResult evaluate(Sfdc_enablement.LearningEvaluation learningEvaluation)`



#### Parameters

-   **_learningEvaluation_**:

    Type: [Sfdc_enablement.LearningEvaluation](https://developer.salesforce.com/docs/platform/apex-ref/references/learningevaluation/apex-class-sfdc-enablement-learningevaluation.md#learningevaluation-class)

    The details of the learning item record to be evaluated.


#### Return Value

Type: [Sfdc_enablement.LearningEvaluationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/learningevaluationresult/apex-class-sfdc-enablement-learningevaluationresult.md#learningevaluationresult-class)

The result of the evaluation, including progress and status details.

