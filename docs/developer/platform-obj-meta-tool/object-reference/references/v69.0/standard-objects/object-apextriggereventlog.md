---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb29d54edf464e421afc732badca441b59a129e19ac1b16cf4ea87484fa323c
title: ApexTriggerEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextriggereventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextriggereventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 611b91e277b039d442e83b33db8ac1de6cbfa00262b775cb3d108e14ca9cdaa9
products:
  - Salesforce Platform
---

# ApexTriggerEventLog

An Apex Trigger event is emitted one time per trigger execution, after the trigger has executed. The event contains trigger execution details, including the trigger name and the target object.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### BotIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The ID of the bot.

### BotSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The bot session ID.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that is using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. For example: `96.43.144.26`.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DatabaseTotalTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Time (in milliseconds) spent waiting for database processing in aggregate for all operations in the request. Compare this field to `CpuTime` to determine whether performance issues are occurring in the database layer or in your own code.

### ExecutionTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The end-to-end Apex execution time (in milliseconds).

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### ObjectName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the object affected by the trigger.

### PlannerIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The ID of the agent planner.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### RequestStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The status of the request for a page view or user interface action.

For example:

- `S`—Success. Salesforce handled the request successfully. If an Apex controller throws an exception, this status is also returned.
- `F`—Failure. Typically 4xx or 5xx HTTP codes, such as no permission to view page, page took too long to render, page is read-only.
- `U`—Undefined
- `A`—Authorization Error
- `R`—Redirect. Typically a 3xx HTTP code, possibly initiated by an Apex controller in a Visualforce page.
- `N`—Not Found. 404 error.

This field can have a blank value.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

Requests with a value over five seconds are considered long-running requests for the purposes of the Concurrent Long-Running Apex Limit.

HTTP callout processing time isn't included when calculating the 5-second limit. We pause the timer for the callout and resume it when the callout completes.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started. For example: `d7DEq/ANa7nNZZVD`.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The end of the execution time in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### TriggerIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the trigger that was fired.

### TriggerName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For triggers coming from managed packages, `TriggerName` includes a namespace prefix separated with a `.` character. If no namespace prefix is present, the trigger is from an unmanaged trigger. For example:

- `examplePackage.managedExampleTrigger`—Managed trigger from the examplePackage namespace
- `unmanagedExampleTrigger`—Unmanaged trigger

### TriggerType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of this trigger.

Possible values are:

- AfterInsert
- AfterUpdate
- BeforeInsert
- BeforeUpdate

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URI of the page that’s receiving the request. For example: `/home/home.jsp`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who is using Salesforce services through the UI or the API. For example: `00530000009M943`.

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license.

Possible values are:

- `CsnOnly`—Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
- `CspLitePortal`—CSP Lite Portal license. Users whose access is limited because they’re organization customers and access the application through a customer portal or an Experience Cloud site.
- `CustomerSuccess`—Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal.
- `Guest`—Users whose access is limited so that your customers can view and interact with your site without logging in.
- `PowerCustomerSuccess`—Power Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
- `PowerPartner`—Power Partner license. Users whose access is limited because they’re partners and typically access the application through a partner portal or site.
- `SelfService`—Users whose access is limited because they’re organization customers and access the application through a self-service portal.
- `Standard`—Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses, and admins for this org.

