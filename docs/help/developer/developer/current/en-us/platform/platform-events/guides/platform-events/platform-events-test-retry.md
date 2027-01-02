---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ee4960136a0df0332c29c4cb018b6236f938403b37ee40fffa8bec6145ca460
title: Test Retried Event Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-test-retry.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-test-retry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8e23d60049a56eece5016812c00f0a879dbe87f914c5e5c411c24d718253b3c
products:
  - Salesforce Platform
---

# Test Retried Event Messages

An Apex trigger can retry processing of an event message by throwing `EventBus.RetryableException`. In API version 43.0 and later, you can test retried event messages by calling `Test.EventBus.deliver()` and inspecting `EventBusSubscriber` fields.

To force redelivery of a retried event message in an Apex test, call `Test.EventBus.deliver()`. This method also delivers other event messages that have been published after the last `deliver()` call.

In API version 43.0 or later, you can check these new EventBusSubscriber fields to test retried triggers.

-   `Retries`
-   `LastError`

The `EventBusSubscriber.Retries` field indicates how many times a trigger was retried.

`EventBusSubscriber.LastError` indicates the error message that was passed to the `throw` statement that executed last (`throw new EventBus.RetryableException('Error Message')`).

**note:** When `EventBus.RetryableException` is thrown, `EventBusSubscriber.Position` isn’t incremented because the trigger didn’t successfully process the event message.


## Example

This test method delivers a test event message that fires a trigger. The associated event trigger throws `EventBus.RetryableException` twice. The test verifies that the trigger was retried twice by querying `EventBusSubscriber` and checking the `Retries` field value.

Before you can run this test class, define a platform event with the name of `Order_Event__e` and the following fields: `Order_Number__c` of type Text and `Has_Shipped__c` of type Checkbox. This test class assumes there is an associated trigger called `OrderTriggerRetry` that retries the event. The trigger is not provided in this example.

```apex
@isTest
public class MyTestClassRetryDoc {

    @isTest static void doSomeTesting() {

        Test.startTest();
        
        // Publish a test event
        Order_Event__e event = new Order_Event__e(
              Order_Number__c='12345', Has_Shipped__c=true);
        Database.SaveResult sr = EventBus.publish(event);
        // Deliver the initial event message.
        // This will fire the associated event trigger.
        Test.getEventBus().deliver(); 
        
        // Trigger retries event twice, so loop twice               
        for(Integer i=0;i<2;i++) {                           
            // Get info about all subscribers to the event
            EventBusSubscriber[] subscribers = 
                [SELECT Name, Type, Position, Retries, LastError 
                 FROM EventBusSubscriber WHERE Topic='Order_Event__e'];
            
            for (EventBusSubscriber sub : subscribers) {  
                System.debug('sub.Retries=' + sub.Retries);
                System.debug('sub.lastError=' + sub.lastError);
                if (sub.Name == 'OrderTriggerRetry') {
                    System.assertEquals(i+1, sub.Retries);
                } 
            }
            
            // Deliver the retried event
            Test.getEventBus().deliver(); 
        }
        
        Test.stopTest();    

    }
}
```

**See Also**  


-   [Retry Event Triggers with EventBus.RetryableException](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-apex-refire.md)

