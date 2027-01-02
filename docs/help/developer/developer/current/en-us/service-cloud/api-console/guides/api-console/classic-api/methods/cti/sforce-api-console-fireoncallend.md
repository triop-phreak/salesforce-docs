---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6b7e64af2f9b8277061509e52c1545b3ab8fc7658620a2437d0c218487c5838
title: fireOnCallEnd()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-fireoncallend.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireoncallend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d26d8c38634a7295fc78919804cd84db3d52a8c81501dc1a096ba51025d6dc6b
products:
  - Service Cloud
---

# fireOnCallEnd()

Fires an event that notifies a call has ended. Use to get information or send information between an interaction log and a custom console component. This method executes when fireOnCallBegin() is called first. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.fireOnCallEnd( callObjectId:String, callDuration:Number, callDisposition:String, (optional)callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callObjectId`|string|The object ID of the call.|
|`callDuration`|number|Number specifying the duration of the call.|
|`callDisposition`|string|String representing the call’s disposition, such as call successful, left voicemail, or disconnected.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testFireOnCallEnd();return false">
             Click here to end a call</A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        function testFireOnCallEnd() {
            //Here, 'call.1' refers to a call that is in progress.
            sforce.console.cti.fireOnCallEnd('call.1', 60, 'Set Appointment');
        }

    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if firing the event is successful, `false` otherwise.|

