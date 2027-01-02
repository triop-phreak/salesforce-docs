---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77cab1ee78492caa1056932e88f6be59fd8f1ff052f76bff8af836c926dd4939
title: notifyInitializationComplete() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-notifyinitializationcomplete-lex.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-notifyinitializationcomplete-lex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e45661effab97445ef2519bcf7a6da9893b89c40b159bfcef5a94954b9689d
products:
  - Service Cloud
---

# notifyInitializationComplete() for Lightning Experience

## Usage

Notifies Salesforce that the softphone initialization is complete and that Salesforce should not switch to a standby URL. While the softphone initializes, a loading icon displays in the softphone area. To use a standby URL, you must specify the `reqStandbyUrl` and `reqTimeout` fields, in the call center’s definition file. For more information, see [Optional Call Center Elements and Attributes](https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-call-def-file-optional.md)

The `notifyInitializationComplete()` method for Lightning Experience works differently from the Salesforce Classic method.


-   In Lightning Experience, the method takes an optional callback object. In Salesforce Classic, the method doesn't take arguments.
-   In Lightning Experience, after you go to the standby URL your browser session continues to use that standby URL. To force the standby URL check, you must restart the browser—close it and open it again. In Salesforce Classic, the standby URL check was completed only after you logged in to Salesforce, and the check wasn't repeated if you kept using the same Salesforce session.

## Syntax

```javascript
sforce.opencti.notifyInitializationComplete({
     callback: FUNCTION //Optional
});
```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`callback`|function|JavaScript method executed when the API method call is completed.|


## Sample Code–HTML and JavaScript


```html
<html>
  <head>
    <script type="text/javascript" src="http://domain:port/support/api//lightning/opencti_min.js"></script>
    <script type="text/javascript">
      // Invokes API method
      sforce.opencti.notifyInitializationComplete();
    </script>
  </head>
  <body>
    The Open CTI framework was notified that the softphone initialization is complete.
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


