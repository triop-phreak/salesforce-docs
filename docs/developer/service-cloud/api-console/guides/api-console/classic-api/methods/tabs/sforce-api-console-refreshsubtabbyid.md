---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5f8f528cdfa40a6405921f8eb90e92e979d390320e94f4e840778089632cc0d
title: refreshSubtabById()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-refreshsubtabbyid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshsubtabbyid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0de05291d61841e19b21964ef7300bc062a781a1473f296bbcca9439131c2437
products:
  - Service Cloud
---



# refreshSubtabById()

Refreshes a subtab with the last known URL with a specified ID. This method can't refresh a subtab if the last known URL is an external page or a Visualforce page. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.refreshSubtabById(ID:String, ACTIVATE:Boolean, (optional)CALLBACK:Function, (optional)FULL_REFRESH:Boolean)
```

Where `ID`, `ACTIVATE`, `CALLBACK`, and `FULL_REFRESH` are variables.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`id`|string|ID of the subtab to refresh.|
|`activate`|boolean|If `true`, the refreshed subtab displays immediately. If `false`, the refreshed subtab displays in the background.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`fullRefresh`|boolean|Enables a full refresh of the entire case feed.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testRefreshSubtabById();return false">
         Click here to refresh a subtab by id</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testRefreshSubtabById() {
            //Set the name of the tab by using the openSubtab method
            //This value is for example purposes only
            var subtabId = 'scc-st-0';
            sforce.console.refreshSubtabById(subtabId, true, refreshSuccess);
        }
        
        var refreshSuccess = function refreshSuccess(result) {
            //Report whether refreshing the subtab was successful
            if (result.success == true) {
                alert('Subtab refreshed successfully');
            } else {
                alert('Subtab did not refresh');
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
|`success`|boolean|`true` if the subtab refreshed successfully; `false` if the subtab didn't refresh.|

