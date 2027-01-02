---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01b955150829c25d9237ad89510873d1db47d4a74c30ffbe3522d195b6f5d87d
title: declineAgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-declineagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-declineagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4bade9bc10f12f99c3c89bcff4dce803dc8243c6e982bb841693be60bdda413
products:
  - Service Cloud
---

# declineAgentWork

Declines a work item that’s assigned to an agent. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.declineAgentWork(workId:String, (optional) declineReason:String, (optional) callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|String|The ID of the work item that the agent declines.|
|`declineReason`|String|The provided reason for why the agent declined the work request.|
|`callback`|function|JavaScript method to call when an agent declines the work item associated with the `workId`.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testDeclineWork();return false;">Decline Assigned Work Item</a>

    <script type="text/javascript">
        function testDeclineWork() {
            //First, get the ID of the assigned work item to accept it
            sforce.console.presence.getAgentWorks(function(result) {
                if (result.success) {
                    var works = JSON.parse(result.works);
                    var work = works[0];
                    sforce.console.presence.declineAgentWork(work.workId, function(result) { 
                            if (result.success) {
                                alert('Declined work successfully');
                            } else {
                                alert('Decline work failed');
                            }
                        });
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
|`success`|Boolean|`true` if declining the work item was successful; `false` if declining the work item wasn’t successful.|

