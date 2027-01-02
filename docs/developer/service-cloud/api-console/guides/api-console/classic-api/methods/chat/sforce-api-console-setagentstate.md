---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a34b779ae0876fd94b96c6ca3782606c75f54a6423e9dda5aa5f7bc023c2f995
title: setAgentState()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-setagentstate.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setagentstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 334c27f2b81699ea5017f6162a0407d45f6eeff5b71721bbcd1482b031ed0ce9
products:
  - Service Cloud
---

# setAgentState()

Sets an agent's Chat status, such as Online, Away, or Offline. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.setAgentState(state:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`state`|String|Chat status you want to set the agent to—for example, Online, Away, or Offline.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testSetAgentState('Online');return false;">Set Agent Status to Online</a> 
    <script type="text/javascript">
        function testSetAgentState(state) {
            sforce.console.chat.setAgentState(state, function(result) {
                if (result.success) {
                    alert('Agent State Set to Online');
                } else {
                    alert('setAgentState has failed');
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
|`success`|Boolean|`true` if setting the agent’s Chat status was successful; `false` if setting the agent’s Chat status wasn’t successful.|

