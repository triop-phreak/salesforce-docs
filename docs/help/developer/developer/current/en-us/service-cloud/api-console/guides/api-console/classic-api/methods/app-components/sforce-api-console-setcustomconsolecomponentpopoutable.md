---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09cb3ef0b4770ca054a42d77e0110be4331b15d26224c2fac8dd53f7c607a575
title: setCustomConsoleComponentPopoutable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentpopoutable.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentpopoutable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0abcef13d3cecac47f4b47eb18f6e836733acff21628e5dfbb1aa971d3100da0
products:
  - Service Cloud
---

# setCustomConsoleComponentPopoutable()

Sets a custom console component to be popped out or popped into a browser. To use this method, multi-monitor components must be turned on. This method is only available in API version 30.0 or later.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentPopoutable(popoutable:Boolean, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`popoutable`|boolean|If `true`, the component can be popped out or popped into a browser. If `false`, the component cannot be popped out or popped into a browser.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="enablePopout(); return false;">
         Click here to enable pop out or pop in functionality</A> <BR/> 
    <A HREF="#" onClick="disablePopout(); return false;">
         Click here to disable pop out or pop in functionality</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function checkResult(result) {
          if (result.success) { 
            alert('The method was successfully invoked.');
          } else {
            alert('Error while invoking this method. Check the browser developer console for more information.');
          }
        }

        function enablePopout() {
          sforce.console.setCustomConsoleComponentPopoutable(true, checkResult);
        }

        function disablePopout() {
          sforce.console.setCustomConsoleComponentPopoutable(false, checkResult);
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if enabling pop out or pop in functionality for the component was successful; `false` otherwise.|

