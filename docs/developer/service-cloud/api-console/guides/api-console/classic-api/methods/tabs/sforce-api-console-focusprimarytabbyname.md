---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999e2b10b36db0fb268c766efbca9fac8d7f6450e6c8ab0adc41ab06fb7a5847
title: focusPrimaryTabByName()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-focusprimarytabbyname.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focusprimarytabbyname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9489157c4d8c09261b8f0adc0385e2b94301c8a051e2edf00ae3f4faf05be51c
products:
  - Service Cloud
---



# focusPrimaryTabByName()

Focuses the browser on a primary tab that is already open with the specified name. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.focusPrimaryTabByName(name:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`name`|string|Name of the primary tab to go to.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testFocusPrimaryTabByName();return false">
         Click here to go to a primary tab by name</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testFocusPrimaryTabByName() {
            //Get the value for 'myPrimaryTab' from the openPrimaryTab method
            //This value is for example purposes only
            var primaryTabName = 'myPrimaryTab';
            sforce.console.focusPrimaryTabByName(primaryTabName, focusSuccess);
        }
        
        var focusSuccess = function focusSuccess(result) {
            //Report whether going to the primary tab was successful
            if (result.success == true) {
                alert('Going to the primary tab was successful');
            } else {
                alert('Going to the Primary tab was not successful');
            }
        };
        
  </script>

</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if going to the primary tab was successful; `false` if going to the primary tab wasn't successful.|

