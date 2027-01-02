---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8ec93d323568640840e9899c3b74e78880afc59aaf3abb0784a730533b76ab1
title: getEnclosingPrimaryTabObjectId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getenclosingprimarytabobjectid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getenclosingprimarytabobjectid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5f24a730c313e2839994b42b6bfdb95b22b276735ea6b46b2a5da45f2aa053f
products:
  - Service Cloud
---



# getEnclosingPrimaryTabObjectId()

Returns the object ID of the current primary tab, which contains a subtab. For example, a case ID or account ID. This method works within a primary tab or subtab. This method is only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.getEnclosingPrimaryTabObjectId((optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testGetEnclosingPrimaryTabObjectId();">
           Click here to get enclosing primary tab object ID</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetEnclosingPrimaryTabObjectId() {
            sforce.console.getEnclosingPrimaryTabObjectId(showObjectId);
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
|`id`|string|The ID of the current primary tab that contains this subtab.|
|`success`|boolean|`true` if returning the enclosing primary tab was successful; `false` if returning the enclosing primary tab wasn't successful.|

