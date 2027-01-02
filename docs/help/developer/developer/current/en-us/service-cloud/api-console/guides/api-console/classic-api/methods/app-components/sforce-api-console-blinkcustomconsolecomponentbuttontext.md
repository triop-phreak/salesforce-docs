---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09f8f4ed72c6d610be5c775b61b0d52706249b0ee4432f7b93d2c811e1217877
title: blinkCustomConsoleComponentButtonText()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-blinkcustomconsolecomponentbuttontext.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-blinkcustomconsolecomponentbuttontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eae93bf1f1fdc16adc4b1bb31753f2ce3e00cd43e8c948ebcc292bd29c6e198
products:
  - Service Cloud
---

# blinkCustomConsoleComponentButtonText()

Blinks a button’s text on an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later. This method isn’t supported in Lightning Console.

## Syntax

```javascript
sforce.console.blinkCustomConsoleComponentButtonText(alternateText:String, interval:number, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`alternateText`|string|The alternate text to display when the button text blinks.|
|`interval`|number|Controls how often the text blinks in milliseconds.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testBlinkCustomConsoleComponentButtonText();return false">
         Click here to blink the button text on a custom console component</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testBlinkCustomConsoleComponentButtonText() {
        //Blink the custom console component button text
            sforce.console.blinkCustomConsoleComponentButtonText('Hello World', 10, function(result){
              if (result.success) {
               alert('The text blinking starts!');
              } else {
               alert('Could not initiate the text blinking!');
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
|`success`|boolean|`true` if blinking, the button text was successful; `false` if blinking the button text wasn't successful.|

