---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14dee372bd9d1c355ebf22e1590625ffd616d8d7aa20aebed1123382c2d0f892
title: acceptAgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-acceptagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-acceptagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaaf6448b2d74565543f556b8f0faa9e2010e599ef1a537899674f3955c22ea6
products:
  - Service Cloud
---

# acceptAgentWork

Accepts a work item that’s assigned to an agent. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.acceptAgentWork(workId:String, (optional) callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|String|The ID of the work item the agent accepts.|
|`callback`|function|JavaScript method to call when an agent accepts the work item associated with the `workId`.|

## Sample Code–Visualforce


```apex_page
<apex:page>
     <apex:includeScript value="/support/console/68.0/integration.js"/>
     <a href="#" onClick="testAcceptWork();return false;">Accept Assigned Work Item</a>

     <script type="text/javascript">
         function testAcceptWork() {
             //First get the ID of the assigned work item to accept it
             sforce.console.presence.getAgentWorks(function(result) {
                 if (result.success) {
                     var works = JSON.parse(result.works);
                     var work = works[0];
                     if (!work.isEngaged) {
                         //Now that we have the assigned work item ID, we can accept it 
                         sforce.console.presence.acceptAgentWork(work.workId, function(result) {
                             if (result.success) {
                                 alert('Accepted work successfully');
                             } else {
                                 alert('Accept work failed');
                             }
                         });
                     } else {
                         alert('The work item has already been accepted');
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
|`success`|Boolean|`true` if accepting the work item was successful; `false` if accepting the work item wasn’t successful.|

