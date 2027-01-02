---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b525dd403c27d42e176909877ad5f33fe16c218df1195bb3a1d129ab91e593ca
title: addPushNotificationListener()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/push-notifications/sforce-api-console-addpushnotificationlistener.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-addpushnotificationlistener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d0dfde85617c597dbe864c910056e9dde9289a91227bb0fdd853bd3ff5f3bad
products:
  - Service Cloud
---

# addPushNotificationListener()

Adds a listener for a push notification. A user can only register a listener once until he or she removes the listener, or the listener is removed by another user. This method is only available in API version 26.0 or later.

For more information on push notifications, see [Methods for Push Notifications](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-push-notifications.md).

## Syntax

```javascript
sforce.console.addPushNotificationListener( objects: array, eventHandler:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`objects`|array|Objects set to receive notifications.|
|`eventHandler`|function|JavaScript method called when there is a push notification.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var eventHandler = function (result) {
            alert('There is a push notification of object: ' + result.Id);
         };
         //Add a push notification listener for Case and Account
         sforce.console.addPushNotificationListener(['Case', 'Account'], eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method.

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The object ID of the push notification.|
|`entityType`|string|The type of object included in the push notification. For example, Account or Contact. Objects available for push notifications are determined by the administrator who set up a Salesforce console.|
|`Type`|string|The field of the object included in the push notification. For example, the `Account Name` field on Account. Notifications occur when the field is either updated or created. Fields on objects available for push notifications are determined by the administrator who set up a Salesforce console.|
|`LastModifiedById`|string|The user ID of the user who last modified the object in the push notification.|

