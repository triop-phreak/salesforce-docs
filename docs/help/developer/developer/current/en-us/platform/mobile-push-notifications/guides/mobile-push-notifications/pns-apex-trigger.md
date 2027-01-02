---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d422ff8bf617b3ef0179f86a71576ed2cef97d3f7ca6fb10a9b0d2c0ab1b258
title: Using Apex Triggers to Send Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-apex-trigger.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-apex-trigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e63cf675c87ae887eb9529e181be32a770f3b75b082cae20b4fa1aeb0dacaaf
products:
  - Mobile App
---

# Using Apex Triggers to Send Push Notifications

After registering with the mobile OS vendor for push notification service and creating a external client app, you can send push notifications to a mobile client app using Apex triggers.

**note:** Legacy Cloud Messaging API users are required to [migrate to the new Firebase Cloud Messaging API (HTTP v1) by June 2024](https://firebase.google.com/docs/cloud-messaging/migrate-v1). We recommend that you test your app’s compatibility with HTTP v1 before migrating.

Push notification triggers use methods in the Apex `Messaging.PushNotification` and `Messaging.PushNotificationPayload` classes. The external client app in the Salesforce organization represents the mobile client app that will receive the notifications.

To send push notifications to a external client app, either of the following conditions must be met:

- Apex triggers are added in the _same organization_ in which the external client app is created.
- Apex triggers are installed as part of a partner-provided managed package, along with the external client app.

## Sample Apex Trigger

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

## Sample Android Payload

The trigger sample uses `Messaging.PushNotificationPayload` to create a payload for an iOS notification. Unlike iOS, Android doesn’t have special attributes or requirements for the payload; it just needs to be in JSON format. In Apex, you create the Android payload as a MAP\<String,ANY> object. The `Messaging.PushNotification` class handles conversion to JSON. Here’s a sample Android payload.

```apex
Map<String, Object> androidPayload = new Map<String, Object>();
androidPayload.put('number', '1');
androidPayload.put('name', 'test');
```

## PushNotification Class, Methods, and Constructors

- [PushNotification Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_push_notification.htm)
- [PushNotification Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_Messaging_PushNotification_constructors.htm)
- [PushNotification Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_Messaging_PushNotification_methods.htm)

## Push Notifications Resource

Send a mobile push notification to client apps on users’ devices. This resource is only accessible when the session is established with a client app that is developed in the same org or installed in the same package as the recipient’s client app.

**Resource**:

```nolang
/connect/notifications/push
```

**Available version**: 31.0

**HTTP methods:** POST

**Request body for POST**:

Root XML tag: `<pushNotification>`

**JSON example:**

```nolang
{   "appName" : "TestApp",
    "namespace" : "abc",
    "userIds" : ["005x00000013dPK", "005x00000013dPL"],
    "payload" : "{'aps':{'alert':'test', 'badge':0, 'sound':'default'}}"
}
```

**Properties**

| Name        | Type     | Description                                                            | Required or Optional             | Available Version |
| ----------- | -------- | ---------------------------------------------------------------------- | -------------------------------- | ----------------- |
| `appName`   | String   | The API name of the client app that the push notification is sent to.  | Required                         | 31.0              |
| `namespace` | String   | The namespace of the client app that the push notification is sent to. | Required if the namespace is set | 31.0              |
| `payload`   | String   | The push notification payload in JSON format.                          | Required                         | 31.0              |
| `userIds`   | String[] | The push notification recipient user ids.                              | Required                         | 31.0              |

**Request parameters for POST**

| Parameter Name | Type     | Description                                                            | Required or Optional             | Available Version |
| -------------- | -------- | ---------------------------------------------------------------------- | -------------------------------- | ----------------- |
| `appName`      | String   | The API name of the client app that the push notification is sent to.  | Required                         | 31.0              |
| `namespace`    | String   | The namespace of the client app that the push notification is sent to. | Required if the namespace is set | 31.0              |
| `payload`      | String   | The push notification payload in JSON format.                          | Required                         | 31.0              |
| `userIds`      | String[] | The push notification recipient user ids.                              | Required                         | 31.0              |
