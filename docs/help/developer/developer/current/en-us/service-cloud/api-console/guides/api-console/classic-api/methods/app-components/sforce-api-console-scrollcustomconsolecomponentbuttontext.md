---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb6fc573e243cdac9f84ff8463c90fab5615b1ab46404d26f73673ec078139cb
title: scrollCustomConsoleComponentButtonText()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-scrollcustomconsolecomponentbuttontext.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-scrollcustomconsolecomponentbuttontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff77b3514292533b27a9611cb1cbca7e553e81b9821b4f9cc2c875ca6ec1943
products:
  - Service Cloud
---

# scrollCustomConsoleComponentButtonText()

Scrolls a button’s text on an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later. This method isn’t supported in Lightning Console.

## Syntax

```javascript
sforce.console.scrollCustomConsoleComponentButtonText(interval:number, pixelsToScroll:number, isLeftScrolling:boolean, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`interval`|number|Controls how often the button text is scrolled in milliseconds.|
|`pixelsToScroll`|number|Controls how many pixels the button text scrolls.|
|`isLeftScrolling`|boolean|If `true`, the text scrolls left. If `false`, the text scrolls right.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

**tip:** Try to give buttons short names. Scrolling is limited to the width of the button. If a button name is too long, scrolling can restart before the name finishes displaying.

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testScrollCustomConsoleComponentButtonText();return false">
         Click here to scroll the button text on a custom console component</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testScrollCustomConsoleComponentButtonText() {
        //Scroll the custom console component button text from right to left
            sforce.console.scrollCustomConsoleComponentButtonText(500, 10, true, function(result){
              if (result.success) {
               alert('The text scrolling starts!');
              } else {
               alert('Could not initiate the text scrolling!');
              }
            });
           }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if scrolling the button text was successful; `false` if scrolling the button text wasn't successful.|

