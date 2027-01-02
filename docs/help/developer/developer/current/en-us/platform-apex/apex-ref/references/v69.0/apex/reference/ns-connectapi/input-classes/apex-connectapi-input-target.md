---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c0127c94bdf0d4bd438015f664caabdfcf2e13b25dac0523ca6c5545f86920b
title: ConnectApi.TargetInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-target.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 349ee7afdc8b8eb69ca7ff01b99581c72ef645a50785d23820b2c3471ce0fb52
products:
  - Salesforce Platform
---

# ConnectApi.TargetInput

Target to create.

| Property        | Type                                                                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| --------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `audienceId`    | String                                                                        | ID of the audience to assign to the target.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required             | 48.0              |
| `groupName`     | String                                                                        | Group name of the target. Groups bundle related target and audience pairs. You can have up to 2,000 groups and 500 targets per group. To determine the group name for targets of type `ExperienceVariation`, see [ Personalization Target Developer and Group Names ](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_personalization_names.htm) in the _Experience Cloud Developer Guide_.                                                                                       | Required             | 48.0              |
| `priority`      | Integer                                                                       | Priority of the target. Within a group, priority determines which target is returned if the user matches more than one audience.                                                                                                                                                                                                                                                                                                                                                                                                         | Optional             | 48.0              |
| `publishStatus` | [`ConnectApi.​PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus) | The publish status of the target. Values are:<ul><li>`Draft`</li><li>`Live`</li></ul>We recommend setting the publish status to `Draft`. If you specify `Live`, your changes revert after you publish the site.                                                                                                                                                                                                                                                                                                                          | Optional             | 48.0              |
| `targetType`    | String                                                                        | Type of target, indicating the nature of the data being targeted. Supported values include:<ul><li>`Draft`</li><li>`Live`</li></ul><br/>You can have up to 2,500 `ExperienceVariation` targets and 25,000 record targets.                                                                                                                                                                                                                                                                                                                | Required             | 48.0              |
| `targetValue`   | String                                                                        | Value of the target. If `targetType` is `ExperienceVariation`, `targetValue` is the developer name of the experience variation. If `targetType` is `CustomObjectName__c`, `targetValue` is the ID of the custom object. To determine the developer name for targets of type `ExperienceVariation`, see [ Personalization Target Developer and Group Names ](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_personalization_names.htm) in the _Experience Cloud Developer Guide_. | Required             | 48.0              |

**See Also**

- [ConnectApi.TargetCollectionInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-target-collection.md)
