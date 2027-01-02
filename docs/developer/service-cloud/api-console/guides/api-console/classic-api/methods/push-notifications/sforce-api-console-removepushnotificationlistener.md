---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 693c8102855a0c609a98165a3a82bafc426affe180647313a46b578773d59f15
title: removePushNotificationListener()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/push-notifications/sforce-api-console-removepushnotificationlistener.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-removepushnotificationlistener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c78dc3b1d126007984fcd6d272a8b9378851b9e9977dec1cb2113b2ca557ff8d
products:
  - Service Cloud
---

# removePushNotificationListener()

Removes a listener that gets added for a push notification. This method is only available in API version 26.0 or later.

For more information on push notifications, see [Methods for Push Notifications](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-push-notifications.md).

## Syntax

```javascript
sforce.console.removePushNotificationListener((optional) callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|A function called when the removal of the push notification listener completes.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testRemovePushNotification();return false">
         Click here to remove push notification</A>

<apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        function testRemovePushNotification() {
            sforce.console.removePushNotificationListener(removeSuccess);
         }
        var removeSuccess = function removeSuccess(result) {
            //Report whether removing the push notification listener is successful
            if (result.success == true) {
                alert('Removing push notification was successful');
            } else {
                alert('Removing push notification wasn't successful');
            }
         };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method.

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if removing the push notification listener was successful; `false` if removing the push notification listener wasn’t successful.|

