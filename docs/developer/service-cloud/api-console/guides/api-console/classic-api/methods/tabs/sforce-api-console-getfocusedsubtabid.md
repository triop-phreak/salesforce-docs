---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 667316ad438ab7aa286762386f1ea67774c8a74e4b7dec2af68a66c96f5557a6
title: getFocusedSubtabId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getfocusedsubtabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedsubtabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eee100cbeb2dcb9c852ba0edd3d487d24cc2ce8e3d60963ad6faf699e816f41
products:
  - Service Cloud
---

# getFocusedSubtabId()

Returns the ID of the subtab on which the browser is focused. For example, a case ID or account ID. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.getFocusedSubtabId((optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testGetFocusedSubtabId();">
           Click here to get the ID of the focused subtab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetFocusedSubtabId() {
            sforce.console.getFocusedSubtabId(showTabId);
        }
        var showTabId = function showTabId(result) {
                // Display the tab ID
            alert ('Tab ID: ' + result.id);
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the subtab on which the browser is focused. If no subtab is open, the ID is null.|
|`success`|boolean|`true` if returning the ID of the focused subtab was successful; `false` if returning the ID of the focused subtab wasn't successful.|

