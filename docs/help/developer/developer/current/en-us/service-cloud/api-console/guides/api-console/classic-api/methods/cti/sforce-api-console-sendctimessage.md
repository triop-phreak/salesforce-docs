---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5337822fa0a9e693a4a2fa4f07f4f864e05da15b33f47cdad852f58f0173f2ae
title: sendCTIMessage()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-sendctimessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendctimessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6fbb975df2035ef92e78da3bf1d0c4217e838a53d4df16fcd82b7547678f957
products:
  - Service Cloud
---

# sendCTIMessage()

Sends a message to the CTI adapter or Open CTI. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.cti.sendCTIMessage( msg, (optional) callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`msg`|string|Message to send to the adapter.|
|`callback`|function|JavaScript method called when the message is sent.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

           var callback = function (result) {
              if (result.success) {
                 alert('CTI message was sent successfully!');
             } else {
                 alert('CTI message was not sent successfully.');
               }
           };

          //Note that we are using the CTI submodule here
           sforce.console.cti.sendCTIMessage('/ANSWER?LINE_NUMBER=1', callback);
     </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if sending the message was successful; `false` if sending the message wasn’t successful.|

