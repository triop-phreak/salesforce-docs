---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fe7ab8b0986600383e3a1074167e858cfe19a4610d6a091b45bf0fa474e6f44
title: logout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-logout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6da4da1f8a48605f909357840a39b7ddf66c9b06a6048938945a1d0c436360b
products:
  - Service Cloud
---

# logout

Logs an agent out of Omni-Channel. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.logout((optional) callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the agent is logged out of Omni-Channel.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testLogout();return false;">Log out of Omni-Channel</a> 

    <script type="text/javascript">
        function testLogout() {
            sforce.console.presence.logout(function(result) { 
                if (result.success) { 
                    alert('Logout successfully');
                } else {
                    alert('Logout failed');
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
|`success`|Boolean|`true` if the logout was successful; `false` if the logout wasn’t successful.|

