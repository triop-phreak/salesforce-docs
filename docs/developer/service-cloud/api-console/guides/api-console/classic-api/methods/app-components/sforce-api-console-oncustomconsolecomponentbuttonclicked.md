---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a7cad79a82304a4148e0ee8ced7a8e4d08a1ae6c037f121b672a09ce2123c34
title: onCustomConsoleComponentButtonClicked()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-oncustomconsolecomponentbuttonclicked.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncustomconsolecomponentbuttonclicked.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0cf070008ff4342a0f26c80c5ccaeff6e8c075385a1043432a7f150b7ab2069
products:
  - Service Cloud
---

# onCustomConsoleComponentButtonClicked()

Registers a function to call when a button is clicked on an application-level custom console component. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.onCustomConsoleComponentButtonClicked(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called when a button is clicked on a custom console component.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
             var eventHandler = function (result) {
                 alert('The Custom Console Component button is clicked. The component ID is: ' + result.id + 
                 ' and the component window is: ' + (result.windowHidden ? 'hidden' : 'visible'));
        };
        
        sforce.console.onCustomConsoleComponentButtonClicked(eventHandler);
    </script>

</apex:page>
```

## Event Handler Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the custom console component which includes the page.|
|`windowHidden`|boolean|`true` if the custom console component window is hidden after the button is clicked; `false` if the custom console component window is visible after the button is clicked.|

