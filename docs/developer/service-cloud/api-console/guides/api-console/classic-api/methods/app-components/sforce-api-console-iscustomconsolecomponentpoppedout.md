---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8644d55b336d0d6b7f6210e319a65697773198da8a8a669442688ca72bfd274
title: isCustomConsoleComponentPoppedOut()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-iscustomconsolecomponentpoppedout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponentpoppedout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeee86c980bd1daf8f6287415f657d28a6795623cfe470c9bfa8c81af233d103
products:
  - Service Cloud
---

# isCustomConsoleComponentPoppedOut()

Determines if a custom console component is popped out from a browser. To use this method, multi-monitor components must be turned on. This method is only available in API version 30.0 or later.

## Syntax

```javascript
sforce.console.isCustomConsoleComponentPoppedOut (callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="checkPoppedOut(); return false;">
         Is this component popped out?</A> <BR/>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function checkResult(result) {
          if (result.success) {
            alert('Is this component popped out: ' + result.poppedOut);
          } else {
            alert('Error invoking this method. Check the browser developer console for more information.');
          }
        }
        function checkPoppedOut() {
          sforce.console.isCustomConsoleComponentPoppedOut(checkResult);
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if returning the component’s pop out status was successful; `false` otherwise.|
|`poppedOut`|boolean|`true` if the component is popped out; `false` otherwise.|

