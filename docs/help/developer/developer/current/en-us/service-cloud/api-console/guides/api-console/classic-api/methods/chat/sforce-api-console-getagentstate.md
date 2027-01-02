---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 824981d5e4b0f97a674fa5f65f3e436e0805d3d7b3829442460d07e8e9a36eeb
title: getAgentState()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-getagentstate.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d45c4f22c0188a2c8e642250cb673a84eb098b5a4db56b544648285b14e7029d
products:
  - Service Cloud
---

# getAgentState()

Returns the agent's current Chat status, such as Online, Away, or Offline. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.getAgentState(callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetAgentState();return false;">Get Agent State</a> 

    <script type="text/javascript">
        function testGetAgentState() {
            sforce.console.chat.getAgentState(function(result) {
                if (result.success) {
                    alert('Agent State:' + result.state);
                } else {
                    alert('getAgentState has failed');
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
|`state`|String|String representing the current agent state—for example, Online, Away, or Offline.|
|`success`|Boolean|`true` if getting the agent’s Chat status was successful; `false` if getting the agent’s Chat status wasn’t successful.|

