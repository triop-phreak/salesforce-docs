---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70ac2a2693acb51613618f285bb55b1796de565b2a3173cedad5037fe7120fbf
title: isInCustomConsoleComponent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-isincustomconsolecomponent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-isincustomconsolecomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58f96f439f9d59e7652581002fecf0a376843801562535ec38bdf71709df6df6
products:
  - Service Cloud
---

# isInCustomConsoleComponent()

Determines if the page is in an application-level custom console component. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.isInCustomConsoleComponent((optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

     <A HREF="#" onClick="testIsInCustomConsoleComponent();return false">
         Click here to check if the page is in an app-level custom console component</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testIsInCustomConsoleComponent() {
            sforce.console.isInCustomConsoleComponent(checkInComponent);
        }
        
        var checkInComponent = function checkInComponent(result) {
            //Check if in component
            alert('Is in custom console component: ' + result.inCustomConsoleComponent);
        };
        
  </script>

</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`inCustomConsoleComponent`|boolean|`true` if the page is in a custom console component; `false` if the page isn’t in a custom console component.|
|`success`|boolean|`true` if returning the page status was successful; `false` if returning the page status wasn't successful.|

