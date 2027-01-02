---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bb58307bdb8f78f35d74c5b9dc90abacecc3ce8b1252f6adcf6014e03a2e7b6
title: setTabIcon()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-settabicon.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabicon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a02a4cacee2576b4367ee587fcb53e99f373ee14ce32f77bcad9698f4305c3
products:
  - Service Cloud
---

# setTabIcon()

Sets an icon on the specified tab. If a tab is not specified, the icon is set on the enclosing tab. Use this method to customize a tab’s icon. This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.setTabIcon(iconUrl:String, tabID:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`iconUrl`|string|A URL pointing to an image, which is used as the tab’s icon. If null or undefined, the tab’s default icon is used.|
|`tabId`|string|The ID of the tab on which to set the icon. If null or undefined, the enclosing tab’s ID is used.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testSetTabIcon();return false">
         Click here to change the enclosing tab’s icon</A> <BR/>
    <A HREF="#" onClick="testResetTabIcon(); return false;">
         Click here to reset the enclosing tab’s icon</A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function checkResult(result) { 
            if (result.success) {
               alert('Tab icon set successfully!');
            } else {
               alert('Tab icon cannot be set!');
            }
    }
        function testSetTabIcon() {
            sforce.console.setTabIcon('http://host/path/to/your/icon.png', null, checkResult);
    }
        function testResetTabIcon() {
            sforce.console.setTabIcon(null, null, checkResult);
    }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the tab’s icon was successful, `false` if setting the tab’s icon wasn’t successful.|

**note:** If this method is called without passing in a tab ID, the tab in which the Visualforce page is enclosed is used. If there isn’t an enclosing tab, the error message `Cannot get a workspace or view tab from the given ID` displays in the browser’s developer console.

