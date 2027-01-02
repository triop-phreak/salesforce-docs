---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7367eb1822b47e72c3b7cd9838ffd32fce491897ccb12ce62990a673df17b371
title: logout for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-logout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65e94ec746978d80c6f4581d89af24d63aa4d13e66cfd89272db6725761beddf
products:
  - Service Cloud
---

# logout for Lightning Experience

Logs an agent out of Omni-Channel.

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Logout" onclick="{! c.logout }" />
</aura:component>
```

Controller code:

```javascript
({
    logout: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.logout().then(function(result) {
            if (result) {
                console.log("Logout successful");
            } else {
                console.log("Logout failed");
            }
        }).catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true` and is rejected on error.

