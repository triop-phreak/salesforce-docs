---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 158e9d3b5723b3db84d4d0bffdc2e2303ceb88fe822cccd71c267146a88feb70
title: fireOnCallLogSaved()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-fireoncalllogsaved.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireoncalllogsaved.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bff83b6c427fe842f501eb4cb1610f311dd2b53e2fe88b04aa0f7f3bf712370c
products:
  - Service Cloud
---

# fireOnCallLogSaved()

Calls the `eventHandler` function registered with [onCallLogSaved()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncalllogsaved.md). Use to get information or send information between an interaction log and a custom console component.. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.fireOnCallLogSaved( id:String, (optional)callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The object ID of the saved call log.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var MyCallback = function (result) {
             alert('fireOnCallLogSaved was thrown: ' + result.success);
        };

        function testFireOnCallLogSaved() {
             // Simulates that a call log was saved by passing the task object Id as input.
             sforce.console.cti.fireOnCallLogSaved('00Txx000003qf8u', myCallback);
        }

        var callback = function (result) {
            alert('Call Log was saved! Object Id saved is : ' + result.id);
        };

        sforce.console.cti.onCallLogSaved(callback);
    </script>
    <a href="#" onClick="testFireOnCallLogSaved();return false">
        Test fireOnCallLogSaved API!</a>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if firing the event is successful, `false` otherwise.|

