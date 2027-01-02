---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdc9b64a82e3ae757e2af51f885a240f41e592e4f2c6d9555ec9bf37fb91d953
title: PushNotification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/pushnotification/apex-classes-push-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-push-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 952281f804262d245a54ee0ea8547c99324d4dc231004c2d55cc2ac1317d896a
products:
  - Salesforce Platform
---

# PushNotification Class

`PushNotification` is used to configure push notifications and send them from an Apex trigger.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Example

This sample Apex trigger sends push notifications to the external client app named `Test_App`, which corresponds to a mobile app on iOS mobile clients. The trigger fires after cases have been updated and sends the push notification to two users: the case owner and the user who last modified the case.


```apex
trigger caseAlert on Case (after update) {    
    
    for(Case cs : Trigger.New)  
    {
        // Instantiating a notification
        Messaging.PushNotification msg = 
            new Messaging.PushNotification();

        // Assembling the necessary payload parameters for Apple.
        // Apple params are: 
        // (<alert text>,<alert sound>,<badge count>,
        // <free-form data>)
        // This example doesn't use badge count or free-form data.
        // The number of notifications that haven't been acted
        // upon by the intended recipient is best calculated
        // at the time of the push. This timing helps
        // ensure accuracy across multiple target devices.
        Map<String, Object> payload = 
            Messaging.PushNotificationPayload.apple(
                'Case ' + cs.CaseNumber + ' status changed to: ' 
                + cs.Status, '', null, null);

        // Adding the assembled payload to the notification
        msg.setPayload(payload);

        // Getting recipient users
        String userId1 = cs.OwnerId;
        String userId2 = cs.LastModifiedById;

        // Adding recipient users to list
        Set<String> users = new Set<String>();
        users.add(userId1);
        users.add(userId2);                       

        // Sending the notification to the specified app and users.
        // Here we specify the API name of the external client app.  
        msg.send('Test_App', users);
    }
}
```

-   **[PushNotification Constructors](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/pushnotification/apex-messaging-pushnotification-constructors.md)**  

-   **[PushNotification Methods](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/pushnotification/apex-messaging-pushnotification-methods.md)**  


