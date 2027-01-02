---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3daaa9b9d52070c282094a0243a7bbdb37b597b93b7288a2984d710ad956b308
title: setTabStyle()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-settabstyle.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabstyle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e52c7fde99085ea7ca3c39a18c9bd7fc05447b15814808044338667977894879
products:
  - Service Cloud
---

# setTabStyle()

Sets a cascading style sheet (CSS) on the specified tab. If a tab is not specified, the CSS is set on the enclosing tab. Use this method to customize a tab’s look and feel. This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.setTabStyle(style:String, tabId:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`style`|string|A CSS specification string used to style the tab. If null or undefined, the tab’s default style is used.|
|`tabId`|string|The ID of the tab on which to set the style. If null or undefined, the enclosing tab’s ID is used.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testSetTabStyle();return false">
         Click here to change the enclosing tab’s background color to red</A> <BR/>
    <A HREF="#" onClick="testResetTabStyle(); return false;">
         Click here to reset the enclosing tab’s style</A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function checkResult(result) { 
            if (result.success) {
               alert('Tab style set successfully!');
            } else {
               alert('Tab style cannot be set!');
            }
    }
        function testSetTabStyle() {
            sforce.console.setTabStyle('background:red;', null, checkResult);
    }
        function testResetTabStyle() {
            sforce.console.setTabStyle(null, null, checkResult);
    }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the tab’s style was successful, `false` if setting the tab’s style wasn’t successful.|

**note:** If this method is called without passing in a tab ID, the tab in which the Visualforce page is enclosed is used. If there isn’t an enclosing tab, the error message `Cannot get a workspace or view tab from the given ID` displays in the browser’s developer console.

