---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f4c7ec3216a51a6f733f51b52e3acbe208ca4bd3b0c73841e0703abe798dfe3
title: login for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-login.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 904a5af21efe2b2fff8258ae2fd22a13c271980a06a0b5d28605a2840eecbef2
products:
  - Service Cloud
---

# login for Lightning Experience

Logs an agent in to Omni-Channel with a specific presence status.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`statusId`|string|The ID of the presence status. Agents must be given access to this presence status through their associated profile or permission set.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Login" onclick="{! c.login }" />
</aura:component>
```

Controller code:

```javascript
({
    login: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.login({statusId: "0N5xx0000000001"}).then(function(result) {
            if (result) {
                console.log("Login successful");
            } else {
                console.log("Login failed");
            }
        }).catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that, upon success, resolves to `true` and is rejected on error.

