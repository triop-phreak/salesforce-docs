---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c881b402ba4261610e1f01ecd16ecab5138078e23deabe0053c5c5c6779b6a2
title: AutomationTaskInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/automationtaskinstance.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationtaskinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbb4bff2f63cba072a461d88de54b81b7f51b7f3b3f33def3790898afe9aaf34
products:
  - Marketing Cloud Engagement
---
# AutomationTaskInstance

An object that defines a specific instance of a task in an automation in Automation Studio.

## Properties

| Name                 | Data Type                                                                    | Description                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `Activities`         | Array of [AutomationActivity](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationactivity.md) objects                 | Identifies the activities associated with task.                                                             |
| `ActivityInstances`  | Array of [AutomationActivityInstance](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationactivityinstance.md) objects | Identifies specific instances of activies associated with task.                                             |
| `Automation`         | [Automation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automation.md) object                                           | Identifies automation associated with task.                                                                 |
| `AutomationInstance` | [AutomationInstance](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationinstance.md) object                           | Identifies the specific instance of an automation associated with task.                                     |
| `AutomationTaskType` | String                                                                       | Identifies type of activity associated with task.                                                           |
| `Client`             | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                                               | Defines which account owns the task.                                                                        |
| `CorrelationID`      | String                                                                       | Identifies calls involved in a specific asynchronous process.                                               |
| `CreatedDate`        | DateTime                                                                     | The date and time when the object was created.                                                              |
| `CustomerKey`        | String                                                                       | User-supplied unique identifier for an object within an object type.                                        |
| `Description`        | String                                                                       | Describes and provides information regarding the object.                                                    |
| `ID`                 | Int                                                                          | Read-only legacy identifier for an object. Not supported on all objects.                                    |
| `ModifiedDate`       | DateTime                                                                     | The date and time when the object was last modified.                                                        |
| `Name`               | String                                                                       | Name of the object or property.                                                                             |
| `ObjectID`           | String                                                                       | System-controlled, read-only text string identifier for object.                                             |
| `ObjectState`        | String                                                                       | Reserved for future use.                                                                                    |
| `Owner`              | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                                     | Describes account ownership of subscriber in an on-your-behalf account.                                     |
| `PartnerKey`         | String                                                                       | Unique identifier provided by partner for an object. This property is accessible only via API.              |
| `PartnerProperties`  | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects                               | A collection of metadata supplied by client and stored by system. This property is accessible only via API. |
| `Sequence`           | Int                                                                          | Indicates sequence number associated with instance.                                                         |
| `StepDefinition`     | [AutomationTask](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationtask.md) object                                   | Indicates step definition within automation task associated with instance.                                  |

## Related Items

- [AutomationTask](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationtask.md)
