---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8e57a95d309c2fa63cdde46dddaa11d94434d96296e4ad6b067a8db466913df
title: onCallEnd()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-oncallend.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncallend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81e974f51ea7ba1f7b1ac0efc0f1499b62477f04e3caff41497c4440fa8e830e
products:
  - Service Cloud
---

# onCallEnd()

Registers a function that is called when a call ends. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.cti.onCallEnd( eventHandler:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a call ends.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

           var callback = function (result) {
              var str = 'Call ' + result.id + ' ended! ';
              str += 'Call duration is ' + result.duration + '. ';
              str += 'Call disposition is ' + result.disposition;
              alert(str);
           };

          //Note that we are using the CTI submodule here
           sforce.console.cti.onCallEnd(callback);
     </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The call object ID of the call which has ended.|
|`duration`|string|The duration of the call.|
|`disposition`|string|The disposition of the call.|

