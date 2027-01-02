---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6c13a24c7cd9f180af3a6b3704c11dacdfc592b19eed88dd69a95adb70bd2cb
title: Methods for Console Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-presence-developer-guide/guides/omnichannel/source-files/sforce-api-console-presence-methods-events.md
canonical_url: https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/sforce-api-console-presence-methods-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 189637f72636adf0bb1e7c5e35622fddd6d5666cfb1df5749a70396798d6297f
products:
  - Service Cloud
---

# Methods for Console Events

JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. In addition to the standard methods for console events, there are a few events that are specific to Omni-Channel. These events apply to Salesforce Classic only.

## Standard Console Events

|Event|Description|Payload|
|-----|-----------|-------|
|`sforce.console.ConsoleEvent.​OPEN_TAB`|Fired when a primary tab or subtab is opened. Available in API version 30.0 or later.|<ul><li>`id`—the ID of the opened tab</li><li>`objectId`—the object ID of the opened tab, if available</li></ul>|
|`sforce.console.ConsoleEvent.​CLOSE_TAB`|Fired when a primary tab or subtab with a specified ID in the `additionalParams` argument is closed. Or, fired when a primary tab or subtab with no specified ID is closed. Available in API version 30.0 or later.|<ul><li>`id`—the ID of the closed tab</li><li>`objectID`—the object ID of the closed tab, if available</li></ul>|
|`sforce.console.ConsoleEvent.​CONSOLE_LOGOUT`|Delays the execution of logging out of a console when a user clicks **Logout**. When **Logout** is clicked:<ol><li>An overlay appears, which tells a user that logout is in progress.</li><li>Callbacks are executed that have been registered by using `sforce.console.ConsoleEvent.CONSOLE_LOGOUT`.</li><li>Console logout logic is executed.</li></ol><br/>If the callback contains synchronous blocking code, the console logout code isn’t executed until the blocking code is executed. As a best practice, avoid synchronous blocking code or long code execution during logout.<br/>Available in API version 31.0 or later.|None|

## Omni-Channel Console Events

|Event|Description|Payload|
|-----|-----------|-------|
|`sforce.console.ConsoleEvent.​PRESENCE.LOGIN_SUCCESS`|Fired when an Omni-Channel user logs into Omni-Channel successfully.<br/>Available in API version 32.0 or later.|<ul><li>`statusId`—the ID of the agent’s current presence status.</li></ul>|
|`sforce.console.ConsoleEvent.​PRESENCE.STATUS_CHANGED`|Fired when a user changes his or her presence status.<br/>Available in API version 32.0 or later.|<ul><li>`statusId`—the ID of the agent’s current presence status.</li><li>`channels`—[channel](#channel)JSON string of channel objects.</li><li>`statusName`—the name of the agent’s current presence status.</li><li>`statusApiName`—the API name of the agent’s current presence status.</li></ul>|
|`sforce.console.ConsoleEvent.​PRESENCE.LOGOUT`|Fired when a user logs out of Salesforce.<br/>Available in API version 32.0 or later.|None|
|`sforce.console.ConsoleEvent.​PRESENCE.WORK_ASSIGNED`|Fired when a user is assigned a new work item.<br/>Available in API version 32.0 or later.|<ul><li>`workItemId`—the ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.</li><li>`workId`—the ID of a work assignment that’s routed to an agent.</li></ul>|
|`sforce.console.ConsoleEvent.​PRESENCE.WORK_ACCEPTED`|Fired when a user accepts a work assignment, or when a work assignment is automatically accepted.<br/>Available in API version 32.0 or later.|<ul><li>`workItemId`—the ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.</li><li>`workId`—the ID of a work assignment that’s routed to an agent.</li></ul>|
|`sforce.console.ConsoleEvent.​PRESENCE.WORK_DECLINED`|Fired when a user declines a work assignment.<br/>Available in API version 32.0 or later.|<ul><li>`workItemId`—the ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.</li><li>`workId`—the ID of a work assignment that’s routed to an agent.</li></ul>|
|`sforce.console.ConsoleEvent.​PRESENCE.WORK_CLOSED`|Fired when the status of an AgentWork object is changed to Closed.<br/>Available in API version 32.0 or later.|<ul><li>`workItemId`—the ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.</li><li>`workId`—the ID of a work assignment that’s routed to an agent.</li></ul>|
|`sforce.console.ConsoleEvent. PRESENCE.WORKLOAD_CHANGED`|Fired when an agent’s workload changes. This includes receiving new work items, declining work items, and closing items in the console. It’s also fired when there’s a change to an agent’s capacity or Presence Configuration or when the agent goes offline in the Omni-Channel widget.|<ul><li>`ConfiguredCapacity`—the configured capacity for the agent.</li><li>`PreviousWorkload`—the agent’s workload before the change.</li><li>`NewWorkload`—the agent’s new workload after the change.</li></ul>|

## `channel`

The `channel` object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`channelId`|String|Retrieves the ID of a service channel that’s associated with a presence status.|
|`developerName`|String|Retrieves the developer name of the the service channel that’s associated with the `channelId`.|

## Methods for Console Events

|Method|Description|
|------|-----------|
|[addEventListener()](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_addeventlistener.htm)|Adds a listener for a custom event type or a standard event type when the event is fired. This method adds a listener for custom event types in API version 25.0 or later; it adds a listener for standard event types in API version 30.0 or later.|
|[fireEvent()](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_fireevent.htm)|Fires a custom event. This method is only available in API version 25.0 or later.|
|[removeEventListener()](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_removeeventlistener.htm)|Removes a listener for a custom event type or a standard event type. This method removes a listener for custom event types in API version 25.0 or later; it removes a listener for standard event types in API version 30.0 or later.|

