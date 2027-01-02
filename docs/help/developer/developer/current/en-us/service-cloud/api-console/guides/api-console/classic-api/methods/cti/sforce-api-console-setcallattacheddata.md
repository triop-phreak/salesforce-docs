---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30d795270e67af295841b228e8a3bf1ef1bf461917b224ef90f8bfc175098a07
title: setCallAttachedData()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-setcallattacheddata.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcallattacheddata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73e15eec0e90a20b7d48c92494e294c03f4c600eb9d9724d04f3ecda5c9f8d02
products:
  - Service Cloud
---

# setCallAttachedData()

Sets the call data associated with a call object ID. Use to get information or send information between an interaction log and a custom console component.This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.setCallAttachedData( callObjectId:String, callData:JSON string callType:String, (optional)callback:Functional)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callObjectId`|string|The object ID of the call.|
|`callData`|string|JSON string that specifies the data to attach to the call.|
|`callType`|string|String that specifies the call type, such as `internal`, `inbound`, or `outbound`.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testSetCallAttachedData();return false">
          Click here to set call attached data </A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

           function testSetCallAttachedData() {
              //callData must be a JSON string. We assume that your browser has
              //access to a JSON library.
              var callData = JSON.stringify({"ANI":"4155551212", "DNIS":"8005551212"});

              //Set the call attached data associated to call id 'call.1'
              sforce.console.cti.setCallAttachedData('call.1', callData, 'outbound');
           }
     </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the event firing was successful; `false` otherwise.|

