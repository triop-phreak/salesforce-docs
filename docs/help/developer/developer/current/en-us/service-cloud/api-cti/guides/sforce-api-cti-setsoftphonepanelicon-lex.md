---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15461f33c352d4c6ffeb16ece083ce565014d0b5653a0951324ab2e6b518c368
title: setSoftphonePanelIcon() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-setsoftphonepanelicon-lex.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-setsoftphonepanelicon-lex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea0651494c008bb63c369ee4129ebdd67ece538a0449e8e3a73d192952a20f2a
products:
  - Service Cloud
---

# setSoftphonePanelIcon() for Lightning Experience

## Usage

Sets the icon for the softphone panel. Returns `true` if the function is successfully executed, and `false` when there is a failure. This method is available in API version 38.0 or later.

The softphone panel icon.

![Screen shot of softphone in utility bar.](https://developer.salesforce.com/docs/media/softphone_panel_icon_lex.png)

## Syntax

```javascript
sforce.opencti.setSoftphonePanelIcon({
     key:KEY, 
     callback:FUNCTION  //Optional
});

```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`key`|string|The key corresponding to the icon in the Lightning Design System you want to use for the softphone panel icon.|
|`callback`|function|JavaScript method executed when the API method call is completed.|


## Sample Code–HTML and JavaScript


```html
<html>
  <head>
    <script type="text/javascript" src="https://domain:port/support/api//lightning/opencti_min.js"></script>
    <script type="text/javascript">
      var callback = function(response) {
         if (response.success) {
            console.log('API method call executed successfully! returnValue:', response.returnValue);
         } else { 
            console.error('Something went wrong! Errors:', response.errors);
         }
      };

      function setSoftphonePanelIcon() {
          sforce.opencti.setSoftphonePanelIcon({key:"call", callback: callback});
      }
     </script>
  </head>
  <body>
    <button onclick="setSoftphonePanelIcon();">setSoftphonePanelIcon()</button>
  </body>
</html>
```

## Response

This method is asynchronous. The response is returned in an object passed to a callback method. The response object contains the following fields.

|Name|Type|Description|
|------|------|-------------|
|`success`|boolean|Returns `true` if the API method call was invoked successfully, `false` otherwise.|
|`returnValue`|object|This API method doesn’t return this object. The `returnValue` is always `null`.|
|`errors`|array|If the API call was successful, this variable is `null`. If the API call failed, this variable returns an array of [error messages](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-error-messages-lightning.md).|


