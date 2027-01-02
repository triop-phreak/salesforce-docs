---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fce48ffab58d7038b85b881b8e8374f66c492532cfe1026ebb32a958ea5f646
title: evaluateLearningItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-evaluate-learning-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-evaluate-learning-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d42529766aec0bc6a22f151bd8a04bef1314c4dfddf7c3c81af61c84d8c04789
products:
  - Salesforce Platform
---
# `evaluateLearningItem`

Use this wire adapter to check whether the criteria for completing a custom exercise in an Enablement program are satisfied.

## Syntax

```javascript
import { evaluateLearningItem } from 'lightning/uiLearningPlatformApi';

evaluateLearningItem({
    learningItemId: "04Qxx00000003AnEAI",
    details: {
        customComponent: "customComponent"
    }
}): Promise<LearningItemProgress>
```



## Parameters

| Parameter Name   | Type   | Description                                                                                                                                                                                                  | Required?                               |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `learningItemId` | String | The ID of the LearningItem record to evaluate.                                                                                                                                                               | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `details`        | Object | An optional `Map<String, Object>` that includes any additional information required for evaluating the learning item. The LearningItemType record that represents the custom exercise defines this criteria. |                                         |

## Returns

- A Promise object that resolves when the custom exercise's corresponding LearningItemProgress response is returned. The response includes:
  - `id`—The ID of the LearningItemProgress record.
  - `learningItemId`—The ID of the LearningItem record that was evaluated.
  - `completedPercent`—Percentage of the learning item that’s complete.
  - `completedDate`—The date when the user completed the learning item.
  - `isCompleted`—Whether the learning item is complete. The default value is false.
- `error`—A validation error for invalid fields.

## Usage

This example passes only the required `learningItemId`.

```javascript
import { evaluateLearningItem } from 'lightning/uiLearningPlatformApi';

class Example extends LightningElement {
   evaluateLearningItem({
        learningItemId: "04Qxx00000003AnEAI"
    }).then(() => {
        //handle success
    })
}
```

This example evaluates a user's progress through a custom exercise that uses a screen flow. The optional `details` parameter includes information about the user's current screen and the screens that the user has navigated already.

```javascript
import getScreenNames from '@salesforce/apex/ResourceController.getScreenNames';
import { evaluateLearningItem } from 'lightning/uiLearningPlatformApi';

class Example extends LightningElement {
    screenNames;
    evaluateLearningItem({
        learningItemId: "04Qxx00000003AnEAI",
        details: {
            status: event.detail.status,
            currentScreen: event.detail.locationName,
            allScreens: this.screenNames.join(',')
          }
    }).then(() => {
        //handle success
    })
}
```

**See Also**

- _Object Reference for the Salesforce Platform_: [LearningItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_learningitem.htm)
- _Object Reference for the Salesforce Platform_: [LearningItemProgress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_learningitemprogress.htm)

