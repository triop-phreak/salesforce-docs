---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ee1acdf0fd9f252ab1708dc2d2073154bfee8d084bd561df189776965cbb707
title: setSoftphonePanelLabel() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-setsoftphonepanellabel-lex.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-setsoftphonepanellabel-lex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83b167924b1a973010a2d5acaac09d3958e6b92f5b127949548d25ec1b031a1c
products:
  - Service Cloud
---

# setSoftphonePanelLabel() for Lightning Experience

## Usage

Sets the label for the softphone panel. Returns `true` if the function is successfully executed, and `false` when there is a failure. This method is available in API version 38.0 or later.

The softphone panel label.

![Screen shot of softphone in utility bar.](https://developer.salesforce.com/docs/media/softphone_panel_label_lex.png)

## Syntax

```javascript
sforce.opencti.setSoftphonePanelLabel({
     label: STRING, 
     callback:FUNCTION //Optional
});
```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`label`|string|The string you want to use for the softphone panel label.|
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

      function setSoftphonePanelLabel() {
          sforce.opencti.setSoftphonePanelLabel({label: "Mysoftphone",callback: callback});
      }
     </script>
  </head>
  <body>
    <button onclick="setSoftphonePanelLabel();">setSoftphonePanelLabel()</button>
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


