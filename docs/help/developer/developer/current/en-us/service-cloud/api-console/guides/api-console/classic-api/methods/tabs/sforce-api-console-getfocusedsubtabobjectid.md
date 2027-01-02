---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f0756338583c23d5bbaed329cdad831d416c0f2c5a44da2582bb1f632c38eb1
title: getFocusedSubtabObjectId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getfocusedsubtabobjectid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedsubtabobjectid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12842756922a3142a362a183cdfc50061e6270efee5c381375ee10037375ab6f
products:
  - Service Cloud
---



# getFocusedSubtabObjectId()

Returns the object ID of the subtab on which the browser is focused. For example, a case ID or account ID. This method is only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.getFocusedSubtabObjectId((optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testGetFocusedSubtabObjectId();">
           Click here to get the object ID of the focused subtab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetFocusedSubtabObjectId() {
            sforce.console.getFocusedSubtabObjectId(showObjectId);
        }
            var showObjectId = function showObjectId(result) {
                // Display the object ID
            alert ('Object ID: ' + result.id);
        };
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The object ID of the subtab on which the browser is focused. If no subtab is open, the ID is null.|
|`success`|boolean|`true` if returning the object ID of the focused subtab was successful; `false` if returning the object ID of the focused subtab wasn't successful.|

