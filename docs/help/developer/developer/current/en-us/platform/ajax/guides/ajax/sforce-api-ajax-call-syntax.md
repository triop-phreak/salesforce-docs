---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fab8cfe26d8ab7fb1d75cd87c8e5b9d869a08c21569de87f57417fc559eda755
title: API Call Syntax in the AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-call-syntax.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-call-syntax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6890f04cf9229657d320e298dd0d90a766248c9b90f7db0667707bba03cf1b
products:
  - Salesforce Platform
---

# API Call Syntax in the AJAX Toolkit

SOAP API calls use slightly different syntax in AJAX Toolkit, depending on whether the call is synchronous or asynchronous.

## Synchronous Calls

Syntax:

```javascript
sforce.connection.method("arg1","arg2", ...);
```

Example:

```javascript
sforce.connection.query("Select Name from Account");
```

## Asynchronous Calls

Syntax:

```javascript
method("arg1","arg2", ..., callback_method);
```

Example:

```javascript
var callback = { onSuccess: handleSuccess, onFailure: handleFailure };
function handleSuccess(result) {}
function handleFailure(error) {}
sforce.connection.query("Select name from Account", callback);
```

In this example, `onSuccess` is the callback function, which returns the results when they are ready.

See [Core Calls](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_list.htm) in the _SOAP API Developer Guide_ for call usage, arguments, and best practices, but use the AJAX Toolkit syntax for methods you embed in JavaScript.

**note:** Because `delete` is a JavaScript keyword, use `deleteIds` instead of the API call `delete`.
