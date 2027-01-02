---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d399eab81666d058b1d30077b23d4c76ba39558e52fb95e5cc1f0aa0e3a755
title: AutomationActivityInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/automationactivityinstance.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationactivityinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffe74c6619df40bca1b40fd02145f002034575cf42c2d90ab6058ccc310f32dc
products:
  - Marketing Cloud Engagement
---
# AutomationActivityInstance

Defines a specific instance of an activity in an automation in Automation Studio.

| Name                     | Data Type                                                  | Description                                                                                                     |
| ------------------------ | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `ActivityDefinition`     | [AutomationActivity](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationactivity.md) object         | Identifies the activity definition associated with activity.                                                    |
| `ActivityID`             | String                                                     | The unique ID of the activity.                                                                                  |
| `ActivityObject`         | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                           | Indicates activity associated with automation instance.                                                         |
| `Automation`             | [Automation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automation.md) object                         | The automation that’s associated with the activity.                                                             |
| `AutomationID`           | String                                                     | The ID of the automation that’s associated with the activity.                                                   |
| `AutomationInstance`     | [AutomationInstance](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationinstance.md) object         | Identifies the specific instance of an automation associated with activity.                                     |
| `AutomationTask`         | [AutomationTask](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationtask.md) object                 | Identifies task within automation.                                                                              |
| `AutomationTaskInstance` | [AutomationTaskInstance](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automationtaskinstance.md) object | Identifies instance of automation task associated with activity.                                                |
| `Client`                 | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                             | Defines which account owns the automation.                                                                      |
| `CompletedTime`          | DateTime                                                   | Indicates time instance of activity completed.                                                                  |
| `CorrelationID`          | String                                                     | Identifies calls involved in a specific asynchronous process.                                                   |
| `CreatedDate`            | DateTime                                                   | The date and time when the object was created.                                                                  |
| `CustomerKey`            | String                                                     | User-supplied unique identifier for an object within an object type.                                            |
| `Definition`             | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                           | Indicates definition associated with automation instance.                                                       |
| `Description`            | String                                                     | A description of the activity instance.                                                                         |
| `ID`                     | Int                                                        | A read-only identifier for the object.                                                                          |
| `IsActive`               | Boolean                                                    | Specifies whether the object is active.                                                                         |
| `ModifiedDate`           | DateTime                                                   | The date and time when the object was last modified.                                                            |
| `Name`                   | String                                                     | Name of the object or property.                                                                                 |
| `ObjectID`               | String                                                     | System-controlled, read-only text string identifier for object.                                                 |
| `ObjectState`            | String                                                     | Reserved for future use.                                                                                        |
| `Owner`                  | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                   | Describes account ownership of subscriber in an on-your-behalf account.                                         |
| `PartnerKey`             | String                                                     | Unique identifier provided by partner for an object. This property is accessible only via API.                  |
| `PartnerProperties`      | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects             | A collection of metadata supplied by client and stored by system. This property is accessible only via the API. |
| `ScheduledTime`          | DateTime                                                   | Indicates time scheduled for this instance of an activity.                                                      |
| `Sequence`               | Int                                                        | Indicates sequence number for instance.                                                                         |
| `SequenceID`             | Int                                                        | Identifies sequence associated with instance.                                                                   |
| `StartTime`              | DateTime                                                   | The date and time when the instance of an activity started.                                                     |
| `Status`                 | Int                                                        | Indicates status for this instance of an activity.                                                              |
| `StatusLastUpdate`       | DateTime                                                   | The date and time when the status of the automation activity was last updated.                                  |
| `StatusMessage`          | String                                                     | Indicates message associated with status.                                                                       |

## Related Items

- [Automation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/automation.md)
