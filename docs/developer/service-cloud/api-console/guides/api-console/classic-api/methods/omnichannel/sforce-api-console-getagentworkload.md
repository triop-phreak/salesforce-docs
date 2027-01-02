---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9008d00c36d2441662917ac4b1b3d359d569986a54e874b33d01e26ec2701a0b
title: getAgentWorkload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-getagentworkload.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentworkload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 169c43cbe5d7d3e429199fe82bc8193d496e5f6c0be7a4ff66d1429f450f1160
products:
  - Service Cloud
---

# `getAgentWorkload`

In API version 35.0 and later, we can retrieve an agent’s currently assigned workload. Use this method for rerouting work to available agents.

## Syntax

```javascript
sforce.console.presence.getAgentWorkload(callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the agent’s configured capacity and work is retrieved.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetAgentWorkload();return false;">
        Get Agent’s configured capacity and current workload
    </a>

    <script type="text/javascript">
        function testGetAgentWorkload() {
            sforce.console.presence.getAgentWorkload(function(result) {
                if (result.success) {
                    alert('Retrieved Agent Configured Capacity and Current Workload successfully');
                    alert('Agent\'s configured capacity is: ' + result.configuredCapacity);
                    alert('Agent\'s currently assigned workload is: ' + result.currentWorkload);
                } else {
                    alert('Get Agent Workload failed');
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
|`configuredCapacity`|Number|Indicates the agent’s configured primary capacity (work that’s assigned to the current user) through Presence Configuration.|
|`currentWorkload`|Number|Indicates the agent’s currently assigned primary workload.|
|`configuredInterruptibleCapacity`|Number|Indicates the agent’s configured interruptible capacity (work that’s assigned to the current user) through Presence Configuration.|
|`currentInterruptibleWorkload`|Number|Indicates the agent’s currently assigned interruptible workload.|

