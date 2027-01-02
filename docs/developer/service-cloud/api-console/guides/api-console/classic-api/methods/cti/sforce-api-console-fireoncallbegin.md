---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e88e8cabe9ce6c3d382ca6e550409e3ae6335fe9f5ba387a7e3ccf62b6633713
title: fireOnCallBegin()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-fireoncallbegin.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireoncallbegin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0608d6dc6850d042a0fc7b10a67bb39cd683147495321874ea6e22e82478baf0
products:
  - Service Cloud
---

# fireOnCallBegin()

Fires an event that notifies a call has begun. Use to get information or send information between an interaction log and a custom console component. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.fireOnCallBegin( callObjectId:String, callType:String, callLabel:String, (optional)callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callObjectId`|string|The object ID of the call.|
|`callType`|string|String that specifies the call type, which must be `internal`, `inbound` or `outbound`.|
|`callLabel`|string|String that specifies a call as it appears in the **Attach Call** drop-down button. For example, `Call Label — Inbound Call 12:52:31 PM`.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testFireOnCallBegin();return false">
             Click here to start a call</A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        function testFireOnCallBegin() {
            sforce.console.cti.fireOnCallBegin('call.794937' , 'outbound' , 'label 1');
        }

    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if firing the event is successful, `false` otherwise.|

