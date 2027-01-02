---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0cfea3e709631f5d75299e0530985f5d584c68c0a7656cf84f76d2042e5163a
title: setTabLink()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-settablink.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settablink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25c26a2acd0d40349d29b803cdc227e543fdc3d1f56a2075bdb54151128a2f0b
products:
  - Service Cloud
---

# setTabLink()

Sets a console tab’s URL attribute to the location of the tab’s content. Use this method to generate secure console URLs when users navigate to tabs displaying content outside of the Salesforce domain.This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.setTabLink((optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Account">
    <apex: detail />
        <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        window.onload = function() {
            sforce.console.setTabLink();
             };
  </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the link was set successfully, `false` if setting was unsuccessful.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

