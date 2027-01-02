---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aea8db1594cd5a1f5e201979d11cf889dfebf0a3db6b81dc132f8efc3340a71a
title: Using the Connect REST API Push Notification Resource (Optional)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-using-chatter-rest-api.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-using-chatter-rest-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bea438169d4146fb1dce1629be1d9806a677a9286dcbe4e3be9e06a73f33c8c3
products:
  - Mobile App
---

# Using the Connect REST API Push Notification Resource (Optional)

If you prefer to send push notifications without looping through the Apex engine—in other words, if you just want to push a simple message from an external client app on one mobile device to another—use the Connect REST API push notification resource. This resource is useful for sending notifications of events that occur outside of Salesforce and can be handled entirely within the mobile external client app. You can use this resource in any type of custom app: a native Mobile SDK app, a hybrid Mobile SDK app, or an HTML5 app.

The Connect REST API resource establishes an HTTP session to send POST requests from the sending device to one or more receiving devices. This means that:

- The sending app and the receiving apps must either be developed in the same organization or be installed from the same package.
- Only the receiving apps are required to be registered for push notifications with Apple or Google.
- Only the receiving apps are required to implement the Salesforce Mobile SDK push notification protocols.
- Each app requires an external client app, but only the receiving external client apps must be configured for push notifications.
