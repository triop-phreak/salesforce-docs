---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaa91654937b285b4befb6a59c8e2cc8ff63380a6268d21163b2aa9d415a9011
title: onAgentStateChanged()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onagentstatechanged.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onagentstatechanged.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce10361025b683052afff70bdf9cd4fc8f75b2a345c13195c167c96622d70c3
products:
  - Service Cloud
---

# onAgentStateChanged()

Registers a function to call when agents change their Chat status, such as from Online to Away. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onAgentStateChanged(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when the agent's Chat status has changed.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert("Agent's State has Changed to: " + result.state);
        };
        sforce.console.chat.onAgentStateChanged(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`state`|String|String that represents the agent’s current Chat status—for example, Online, Away, or Offline. When an agent switches from Offline to Away, you may see two returned values (Online then Away) instead of one (Away).|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

