---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 399325b67118cc17b5ba8cd786c5aefa746af8aef6cb903a47cb9e1bec484706
title: Subscribe to Change Data Capture Event Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-presence-developer-guide/guides/omnichannel/source-files/omnichannel-external-routing-subscribe-to-change-data-capture-event-notificat.md
canonical_url: https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-subscribe-to-change-data-capture-event-notificat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aec829753ec9bd1776896a4d770c707eda7d40368f173e3b819bc14a43b5c026
products:
  - Service Cloud
---

# Subscribe to Change Data Capture Event Notifications

Select a subscription method to track Change Data Capture (CDC) event notifications and set up a listener for real-time routing data. Event notifications provide real-time updates to the partner routing application for data synchronization and routing decisions.

You have two options to subscribe to CDC event notifications and listen to case routing data:

-   Subscribe using Pub/Sub API
-   Subscribe using Apex Triggers

## Subscribe Using Pub/Sub API

With Pub/Sub API you can subscribe to event notifications in an external client to integrate your systems. You can create custom channels to receive event notifications specifically for create, update, and delete events necessary for external routing. To receive all updates about external routing:

-   Create a custom channel. The new channel’s name must follow this structure:

    ```nolang
    ExternalRoutingChannel__chn.platformEventChannel
    ```

    .

-   Define the channel members. This channel receives CDC event notifications for objects critical to external routing, such as `PendingServiceRouting`.
-   Configure the channel members. This example code provides a sample channel structure definition.

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
        <channelType>data</channelType>
        <label>External Routing Channel</label>
    </PlatformEventChannel>
    
    ```

-   Listen for event notifications.

To receive updates only when the records are ready for external routing:

-   Create a custom channel. Define a channel member record that subscribes to the `PendingServiceRoutingChangeEvent`. Use this filename structure for the channel member metadata:

    ```nolang
    ExtPSRChangeEvent.platformEventChannelMember
    ```

-   Define the channel members. The channel members must have (ExternalRoutingChannel__chn) as the destination channel , and `PendingServiceRoutingChangeEvent` as the monitored object.
-   Configure the channel members. This example code provides a sample channel filter logic:

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?> <PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata"> <eventChannel>ExternalRoutingChannel__chn</eventChannel> <selectedEntity>PendingServiceRoutingChangeEvent</selectedEntity> <filterExpression>RoutingModel = 'ExternalRouting' AND IsReadyForRouting = true</filterExpression> </PlatformEventChannelMember>
    ```

    This filter expression ensures that events are only delivered when the routing model is set to ExternalRouting and the IsReadyForRouting field is true.

-   Listen for event notifications.

To ensure the external routing system receives notificatons when a rep logs in, logs out, or changes status:

-   Create a custom channel. Define a channel member record that subscribes to the `UserServicePresenceChangeEvent`. Use this filename structure for the channel member metadata:

    ```nolang
    ExtUSPUpdateEvent.platformEventChannelMember
    ```

-   Define the channel members. The channel members must have (ExternalRoutingChannel__chn) as the destination channel , and `UserServicePresenceChangeEvent` as the monitored object.
-   Configure the channel members. The channel member record should include this configuration, which is critical for allowing the external routing system to monitor rep availability:

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
        <eventChannel>ExternalRoutingChannel__chn</eventChannel>
        <selectedEntity>UserServicePresenceChangeEvent</selectedEntity>
        <filterExpression>ChangeEventHeader.changeType = 'CREATE' OR (IsCurrentState = false)</filterExpression>
    </PlatformEventChannelMember>
    
    ```

-   Listen for event notifications.

To filter for updates to externally routed `AgentWork` records:

-   Create a custom channel. Define a channel member record that subscribes to the `AgentWorkChangeEvent`. Use this filename for the channel member metadata:

    ```nolang
    ExtAgentWorkChangeEvent.platformEventChannelMember
    ```

-   Define the channel members. The channel members must have (ExternalRoutingChannel__chn) as the destination channel , and `AgentWorkChangeEvent` as the monitored object.
-   Configure the channel members. The channel member record should include this configuration, which is necessary to monitor the real-time status and lifecycle of work items being managed by the partner routing application:

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
        <eventChannel>ExternalRoutingChannel__chn</eventChannel>
        <selectedEntity>AgentWorkChangeEvent</selectedEntity>
        <filterExpression>ChangeEventHeader.changeType = 'UPDATE' AND RoutingModel = 'ExternalRouting'</filterExpression>
    </PlatformEventChannelMember>
    
    ```


To receive the Pub/Sub API event notifications, the partner routing application must use the setting: `/data/ExternalRoutingChannel_chn`.

## Subscribe Using Apex Triggers

You can use Apex Triggers to capture event notifications. With Apex Triggers, it isn't possible to filter for specific events.

To implement a listener for real-time external routing, define an Apex trigger that runs whenever a change event is generated for a PSR record. This example shows an Apex trigger for the`PendingServiceRoutingChangeEvent`. This trigger identifies and prepares new work for processing by the partner routing application:

```nolang
trigger PSR_CDC_Trigger on PendingServiceRoutingChangeEvent (after insert) {

  	// Iterate through each event message.
  	for (PendingServiceRoutingChangeEvent event : Trigger.New) {
    // Get some event header fields
        EventBus.ChangeEventHeader header = event.ChangeEventHeader;
        // All the PSR records that were updated in this transaction. Could be multiple at once - e.g. when updating due to User going offline with multiple work items assigned.
        List<String> recordIds = event.ChangeEventHeader.getRecordIds();
        System.debug('Received change event for ' + header.entityName + ' for ' + header.recordIds + ' of type ' + header.changeType + ' operation.');
        if (header.changetype == 'CREATE')
        {
            // New PSR record - check model is of type external & isReadyForRouting = true before proceeding
            System.debug('event.IsReadyForRouting: ' + event.IsReadyForRouting);
            System.debug('event.RoutingModel: ' + event.RoutingModel);
            if (event.IsReadyForRouting && event.RoutingModel == 'ExternalRouting')
            {
                // Process new work - remember to iterate all record Ids
                // Likely want to send this to your routing engine to determine who to route it to.
            }
        }
        
        // For update operations, we can get a list of changed fields
        else if (header.changetype == 'UPDATE') {
			// Updated record details. Updates we care about are:
			// 		if 'IsReadyForRouting' updated to true - means it is now ready for routing, and needs an owner. Edge case - this is only where custom routing is used
            // 		'LastDeclinedAgentSession' is set/updated - indicates work was declined
            // 		if 'IsPushed' becomes true - means it was assigned. External system should know about this already as they create the AgentWork so can likely ignore.
			// 		if 'IsPushed' becomes false - means it was released by assigned Agent. Either due to a decline (manual or push timeout), or they went offline (unavailable).
            System.debug('List of all changed fields:');
            // Process the update based on what changed - remember to iterate all record Ids
            for (String field : header.changedFields) {
                if (null == event.get(field)) {
                    System.debug('Deleted field value (set to null): ' + field);
                } else {
                    System.debug('Changed field value: ' + field + '. New Value: '
                        + event.get(field));
                }
            }
        }
        else if (header.changetype == 'DELETE') {
			// Indicates that either the work was accepted, or is no longer needed (i.e. canceled). Either way, no longer need to track this work
			// Remember to iterate all record Ids
        }
}
}

```

To allow the partner routing application to monitor agent status changes in real time, define an Apex trigger that executes automatically after an event is inserted into the event stream for the `UserServicePresence` object. This example shows an Apex trigger for the `UserServicePresenceChangeEvent`. This trigger monitors the presence status of reps and conveys them to the partner routing application:

```nolang
trigger USP_CDC_Trigger on UserServicePresenceChangeEvent (after insert) {

  	// Iterate through each event message.
  	for (UserServicePresenceChangeEvent event : Trigger.New) {
    // Get some event header fields
        EventBus.ChangeEventHeader header = event.ChangeEventHeader;
        // All the USP records that were updated in this transaction. Would only ever expect 1 per event
        List<String> recordIds = event.ChangeEventHeader.getRecordIds();
        System.debug('Received change event for ' + header.entityName + ' for ' + header.recordIds + ' of type ' + header.changeType + ' operation.');
        if (header.changetype == 'CREATE')
        {
            // New USP record - indicates either a first login to Omni-Channel or a Presence Status change to a new presence status
            // Will want to call out to the 3rd party service to let them know about the state of this user (e.g. Busy/Away v Online etc.)

        }
        // For update operations, we can get a list of changed fields
        else if (header.changetype == 'UPDATE') {
            // Updated record. Updates we care about are:
            // 		IsCurrentState - Will get updated to false when the user changes status or logs out.
            // Will also get events about 'AverageCapacity' changes as work is accepted & completed, but isn't relevant for External Routing so can be ignored
            System.debug('List of all changed fields:');
            for (String field : header.changedFields) {
                if (null == event.get(field)) {
                    System.debug('Deleted field value (set to null): ' + field);
                } else {
                    System.debug('Changed field value: ' + field + '. New Value: '
                        + event.get(field));
                }
            }
        }
        else if (header.changetype == 'DELETE') {
            // Should never get here for UserServicePresence
            
        }
  	}
}

```

To help synchronize the state of assigned work items between Salesforce and the partner routing application, define an Apex trigger to capture and process CDC events for the `AgentWork `object. This example shows an Apex trigger for the `AgentWorkPresenceChangeEvent`. This trigger identifies when a new `AgentWork` record has been created:

```nolang
trigger AgentWork_CDC_Trigger on AgentWorkChangeEvent (after insert) {
	// Iterate through each event message.
  	for (AgentWorkChangeEvent event : Trigger.New) {
    	// Get some event header fields
        EventBus.ChangeEventHeader header = event.ChangeEventHeader;
        // All the AgentWork records that were updated in this transaction. Could be multiple when updating due to User going offline with multiple work items assigned.
        List<String> recordIds = event.ChangeEventHeader.getRecordIds();
        System.debug('Received change event for ' +
          header.entityName +
          ' for ' + header.recordIds + ' of type ' + header.changeType + ' operation.');
        if (header.changetype == 'CREATE')
        {
            // New AgentWork record - only care about this if mixing External and Omni-Channel routed work, as for external work
            // the external 3rd party application will have created the AgentWork record so already knows about it.
			
        }
        // For update operations, we can get a list of changed fields
        else if (header.changetype == 'UPDATE') {
            // Updated record. Updates we care about are:
            // 		Status - main updates you care about are: 'Opened' - means it was accepted. Any other state update is an end state and will indicate capacity has been released for the user.
            // If mixing External and Internal work, you will get here for both. Need to ensure it is an AgentWork Id that you care about
            // to determine that an externally routed work item is completed. If it is internally routed, you will need to query the DB
            // to get the capacity that the work item consumed and therefore released (both 'CapacityWeight' and 'CapacityPercentage').
            System.debug('List of all changed fields:');
            // Process work - remember to iterate all record Ids
            for (String field : header.changedFields) {
                if (null == event.get(field)) {
                    System.debug('Deleted field value (set to null): ' + field);
                } else {
                    System.debug('Changed field value: ' + field + '. New Value: '
                        + event.get(field));
                }
            }
        }
        else if (header.changetype == 'DELETE') {
            // Shouldn't ever get here for AgentWork
        }
  	}
}

```

