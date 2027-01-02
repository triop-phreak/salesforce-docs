---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25f767a0219646d6b7688c926106eb8e927db40144378b7d2c48d0a4892e124b
title: setAgentInput()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-setagentinput.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setagentinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcf670ecc5be26df349ff9b443d6befd9981f23b54ad32c21a5c51608ca2e1bd
products:
  - Service Cloud
---

# setAgentInput()

Sets the string of text in the agent’s text input area in the chat log of a chat with a specific chat key.Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.setAgentInput(chatKey:String, text:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` associated with the chat for which to set the agent’s input text.|
|`text`|String|The string of text which you want to set into an agent's input.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testSetAgentInput();">Set Agent Input</a> 

    <script type="text/javascript">

        function testSetAgentInput() {
            //Get the value for 'myChatKey'from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            var text = 'This is example text to set the agent input'
            sforce.console.chat.setAgentInput(chatKey, text, setAgentInputSuccess);
        }
        
        function setAgentInputSuccess(result) {
            //Report whether setting the agent's input was succesful
            if (result.success == true) {
                alert('The text in the agent input has been updated');
            } else {
                alert('Setting the agent input was not Succesful');
            }
        };
    

    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if setting the agent’s input was successful; `false` if setting the agent’s input wasn’t successful.|

