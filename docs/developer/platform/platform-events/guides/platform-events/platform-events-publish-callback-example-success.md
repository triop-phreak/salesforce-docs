---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0904c5e115c349745d5b273b10fd6f75b82c5529f023f5d5ad3353c7aa7c62e7
title: "Example: Publish Callback Class That Creates Follow-Up Tasks for Failed and Successful Publishes"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-publish-callback-example-success.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-example-success.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cae1e447465d1c63c80b248b7326a9c5faf1c9a70d553841a869dce7fc07e025
products:
  - Salesforce Platform
---

# Example: Publish Callback Class That Creates Follow-Up Tasks for Failed and Successful Publishes

This publish callback class is a modification of the previous example—it also implements the `EventBus.EventPublishSuccessCallback` interface and processes both success and failure cases. It creates a task when event publishing fails or succeeds. The inserted task includes the number of failed events and the event UUIDs.

Before running this example, change the email address in the example to an email address of a user who has permission to create tasks in your org. To view debug logs for the `FailureCallback` class, make sure that you set up user trace flags for the Automated Process user. For more information, see [Callback Running User and Debug Logs](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-user.md).

```apex
public class FailureAndSuccessCallback implements EventBus.EventPublishFailureCallback,
    EventBus.EventPublishSuccessCallback {
    
    public void onFailure(EventBus.FailureResult result) {
        List<String> eventUuids = result.getEventUuids();
        System.debug(eventUuids.size() + ' events failed to publish.');      
        System.debug('Callback eventUuids to match with event objects: ' + eventUuids);

        // Create a follow-up task for failed events.
        insertTask(eventUuids, false);
    }

    public void onSuccess(EventBus.SuccessResult result) {
        List<String> eventUuids = result.getEventUuids();
        System.debug(eventUuids.size() + ' events were published successfully.');
        System.debug('Callback eventUuids to match with event objects: ' + eventUuids);

        // Create a follow-up task for successful events.
        insertTask(eventUuids, true);
    }
    
    private void insertTask(List<String> eventUuids, Boolean isSuccess) {
        String eventIdString = '';
        for (String evtId : eventUuids) {
            eventIdString += evtId + ' ';
        }
        Task t = new Task();
        if (isSuccess == true) {
            t.Subject = 'Follow up on successful event publishing.';
            t.Description = eventUuids.size() + 
                ' events published successfully. Event UUIDs: '
            + eventIdString;
        } else {
            t.Subject = 'Follow up on event publishing failures.';
            t.Description = eventUuids.size() + 
                ' events failed to publish. Event UUIDs: '
            + eventIdString; 
        }

        // Set the due date
        t.ActivityDate = Date.today().addDays(3);
        // Set owner ID explicitly. 
        // Otherwise, the task assignee is the Automated Process User.
        // ---
        // CHANGE EMAIL ADDRESS to the email of a valid user in your org.
        // ---
        User myUser = [SELECT Id from User WHERE Email='user@example.com'];
        t.OwnerId = myUser.Id;
        // Insert task
        Database.SaveResult sr = Database.insert(t);
        if (!sr.isSuccess()) {
            for(Database.Error err : sr.getErrors()) {
                System.debug('Error returned: ' +
                             err.getStatusCode() +
                             ' - ' +
                             err.getMessage());
            }
        }
    }
}


```

To publish events with the callback class, use the code snippet in [Example: Publish Events with a Callback Instance](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-publish.md) and change the callback instance name in the `EventBus.publish` method to `FailureAndSuccessCallback`.

```apex
// Publish events with an instance of the callback.
List<Database.SaveResult> results = EventBus.publish(eventList,
    new FailureAndSuccessCallback());

```

