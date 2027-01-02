---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dcd36adcfa6050bd9067da06cc13a6bdb8c766017beb38eaaad683d626e2dc6
title: login
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-login.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0dec6fcf7ede946955c60a75f0700386da2a29110c1a23174c4b9b60ce968d0
products:
  - Service Cloud
---

# login

Logs an agent into Omni-Channel with a specific presence status. You also can use this method to reconnect to Omni-Channel after a connection error. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.login(statusId:String, (optional) callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`statusId`|String|The ID of the presence status. Agents must be given access to this presence status through their associated profile or permission set.|
|`callback`|function|JavaScript method to call when the agent is logged in with the presence status associated with `statusId`.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testLogin('0N5xx00000000081');return false;">Log In to Omni-Channel</a> 

    <script type="text/javascript">
        function testLogin(statusId) {
            //Gets the Salesforce ID of the presence status entity which the current user has been assigned through their permission set or profile. 
            //These values are for example purposes only.
            sforce.console.presence.login(statusId, function(result) { 
                if (result.success) { 
                    alert('Login successful');
                } else {
                    alert('Login failed');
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
|`success`|Boolean|`true` if the login was successful; `false` if the login wasn’t successful.|

