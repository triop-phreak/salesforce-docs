---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9607d2b9e99b6d84adff66aafc276d9ff6f34168ba5f24351cbeebab3d854b73
title: getEngagedChats()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-getengagedchats.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getengagedchats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8584197cd1f5b4d17878e478dc9d43ba60474ac203db40b4c42ba118f54575ef
products:
  - Service Cloud
---

# getEngagedChats()

Returns the chat keys of the chats in which the agent is currently engaged. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.getEngagedChats(callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetEngagedChats();return false;">Get Engaged Chats</a> 

    <script type="text/javascript">
        function testGetEngagedChats() {
            sforce.console.chat.getEngagedChats(function(result) {
                if (result.success) {
                    alert('Number Engaged Chats: ' + result.chatKey.length);
                } else {
                    alert('getEngagedChats has failed');
                }
            });
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|array|Array of `chatKey` values, one for each of the currently engaged chats.|
|`success`|boolean|`true` if getting engaged chats was successful; `false` if getting engaged chats wasn’t successful.|

