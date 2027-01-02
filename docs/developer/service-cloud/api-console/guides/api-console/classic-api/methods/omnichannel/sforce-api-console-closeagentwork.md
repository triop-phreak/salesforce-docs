---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 704c25aa15079461771ff896567cbf7f0e81f78faa40a379f1ab3d1b8c3fa414
title: closeAgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-closeagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-closeagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18755b0873f1ab16c5258664b10abd3d9a3c560214fa9b0bc5d346f4ab9df916
products:
  - Service Cloud
---

# closeAgentWork

Changes the status of a work item to “Closed” and removes it from the list of work items in the Omni-Channel widget. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.closeAgentWork(workId:String, (optional) callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|String|The ID of the work item that’s closed.|
|`callback`|function|JavaScript method to call when the work item associated with the `workId` is closed.|

## Sample Code–Visualforce


```apex_page
<apex:page>
     <apex:includeScript value="/support/console/68.0/integration.js"/>
     <a href="#" onClick="testCloseWork();return false;">Close Engaged Work Item</a>
     <script type="text/javascript">
         function testCloseWork() {
             //First get the ID of the engaged work item to close it
             sforce.console.presence.getAgentWorks(function(result) {
                 if (result.success) {
                     var works = JSON.parse(result.works);
                     var work = works[0];
                     if (work.isEngaged) {
                         //Now that we have the engaged work item ID, we can close it 
                         sforce.console.presence.closeAgentWork(work.workId,function(result) {
                             if (result.success) {
                                  alert('Closed work successfully');
                             } else {
                                 alert('Close work failed');
                             }
                         });
                     } else {
                         alert('The work item should be accepted first');
                     }
                 }
             });
         }
     </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if closing the work item was successful; `false` if closing the work item wasn’t successful.|

