---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7af49358e8098fe554f52dd42bd30dab24aa0524b4e38604768ce7052f0114f7
title: getAgentInput()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-getagentinput.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7a522fb4578471659c5ff4ee9c617f06cde2a2d6a3a87e78ef0ec3a67c71078
products:
  - Service Cloud
---

# getAgentInput()

Returns the string of text which is currently in the agent’s text input area in the chat log of a chat with a specific chat key. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.getAgentInput(chatKey:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` associated with the chat for which to retrieve the agent’s input text.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetAgentInput();">Get Agent Input</a> 

    <script type="text/javascript">

        function testGetAgentInput() {
            //Get the value for 'myChatKey'from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            sforce.console.chat.getAgentInput(chatKey, getAgentInputSuccess);
        }
        
        function getAgentInputSuccess(result) {
            //Report whether getting the agent's input was successful
            if (result.success == true) {
                agentInput = result.text;
                alert('The text in the agent input is: ' + agentInput);
            } else {
                alert('Getting the agent input was not successful');
            }
        };
    

    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`text`|String|The text that is currently in an agent’s text input area.|
|`success`|Boolean|`true` if getting the agent’s input was successful; `false` if getting the agent’s input wasn’t successful.|

