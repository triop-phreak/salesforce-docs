---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d010ed2fae4cc6b02658c0c48801d286ba28e3a1fd33ecadcb6d3ac1f02cbf4
title: onCallBegin()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-oncallbegin.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncallbegin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe21f76ffd1d1053fdc9423da86f978502c1ca0e84cc0fd568dab99e59f9cd9
products:
  - Service Cloud
---

# onCallBegin()

Registers a function that is called when a call begins (comes in). This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.cti.onCallBegin( eventHandler:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a call begins.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

           var callback = function (result) {
              alert('Call ' + result.id + 'Just came in!');
           };

          //Note that we are using the CTI submodule here
           sforce.console.cti.onCallBegin(callback);
     </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The call object ID of the call which has begun.|

