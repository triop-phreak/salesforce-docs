---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811d09f28cac94499b68bd93a0fcc2ad7a8a203c7cd91d0ec4d255cf2f0f9264
title: getAgentWorks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-getagentworks.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentworks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cf6a81a5402f4f2bb3c23f2705f26af40b7aedec9a612e5923fd693cb131524
products:
  - Service Cloud
---

# getAgentWorks

Returns a list of work items that are currently assigned to an agent and open in the agent’s workspace. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.getAgentWorks(callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the list of an agent’s work items is retrieved.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetWorks();return false;">Get Agent’s Current Work Items</a>
    
    <script type="text/javascript">
        function testGetWorks() {
            //These values are for example purposes only.
            sforce.console.presence.getAgentWorks(function(result) {
                if (result.success) {
                    alert('Get work items successful');
                    var works = JSON.parse(result.works);
                    alert('First Agent Work ID is: ' +  works[0].workId);
                    alert('Assigned Entity Id of the first Agent Work is: ' + works[0].workItemId);
                    alert('Is first Agent Work Engaged: ' + works[0].isEngaged);
                } else {
                    alert('Get work items failed');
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
|`success`|Boolean|`true` if retrieving the agent’s work items was successful; `false` if retrieving the agent’s work items wasn’t successful.|
|`works`|JSON string of [`work` objects](#work)|A JSON string of `work` objects that represents the work items assigned to the agent that are open in the agent’s workspace.|

## `work`

The `work` object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`workItemId`|String|The ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.|
|`workId`|String|The ID of a work assignment that’s routed to an agent.|
|`isEngaged`|Boolean|Indicates whether an agent is working on a work item that’s been assigned to them (`true`) or not (`false`).|

