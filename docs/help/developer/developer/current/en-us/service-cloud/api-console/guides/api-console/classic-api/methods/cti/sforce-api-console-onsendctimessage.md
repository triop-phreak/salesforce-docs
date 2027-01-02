---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 423ec7e36325299c839b7538fdf5dd21b9abb8c18c425cc0ba43ae30a52d2603
title: onSendCTIMessage()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-onsendctimessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onsendctimessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9af538ace1b41029916f32786eea74a3abda54eae1a8b43ba84f649ec2aa07e6
products:
  - Service Cloud
---

# onSendCTIMessage()

Registers a function that is fired when a message is sent with the [sendCTIMessage()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendctimessage.md). Use to get information or send information between an interaction log and a custom console component. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.onSendCTIMessage( eventHandler:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a message is sent with the onSendCTIMessage() method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

           var callback = function (result) {
               alert('sendCTIMessage API sent the following message: ' + result.message);
           };

           sforce.console.cti.onSendCTIMessage(callback);

           function sendCTIMessage() {
               sforce.console.cti.sendCTIMessage('sending a message to CTI');
           }
     </script>
     <a href="#" onClick="sendCTIMessage();return false">
                 Send a message to see your listener receiving it!</a>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`message`|string|The message that was sent with the onSendCTIMessage() method.|

