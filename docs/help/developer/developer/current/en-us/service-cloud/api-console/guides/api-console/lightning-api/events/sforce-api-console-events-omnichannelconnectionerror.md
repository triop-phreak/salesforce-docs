---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cb022d89a7d29cddeceea0e91ed663fdf1aaad7d074ddd4a479f5189e3dd112
title: lightning:omniChannel﻿ConnectionError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelconnectionerror.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelconnectionerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df26c98954b374ff4e52fd99331f4e885b96b42827464a35e111c7e444263633
products:
  - Service Cloud
---

# lightning:omniChannel﻿ConnectionError

Indicates that a network connection issue occurred.

## Response

|Name|Type|Description|
|----|----|-----------|
|`error`|object|The network connection error message.|


## Example

This example prints a line to the browser’s developer console when a network connection error occurs.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelConnectionError" action="{! c.onConnectionError }"/>
</aura:component>
```

Controller code:

```javascript
({
    onConnectionError : function(component, event, helper) {
        console.log("Network Connection Error.");
        var error = event.getParam('error');
        console.log(error);
    }, 
})

```

