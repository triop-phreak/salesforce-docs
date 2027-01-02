---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ece63eb81523d617b7fbf2405dd30e54ae9cddd33aef56af6244ff4804da1b9
title: Handle Errors in Lightning Data Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-error.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97a9b2d57c5c830820ad8d7f2e172b736dfe063cfff17811ab8744765ab0e3bb
products:
  - Salesforce Platform
---
# Handle Errors in Lightning Data Service

Lightning Data Service (LDS) wire adapters return an error when a resource, such as a record or an object, is inaccessible on the server.

For example, an error occurs if you pass in an invalid input to the wire adapter, such as an invalid record Id or missing required fields. An error is also returned if the record isn’t in the cache and the server is offline. Also, a resource can become inaccessible on the server when it’s deleted or has its sharing or visibility settings updated.


## Errors in Asynchronous JavaScript

Using the LDS wire adapters means you are working with [asynchronous JavaScript](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous), which is similar to promises. To handle errors, you typically use a [try-catch block](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch). However, the try-catch block can handle exceptions in synchronous code only. So only errors within a single transaction are caught by a try-catch block.

Consider this asynchronous code.

```javascript
connectedCallback() {
  try {
    console.log("first");
    setTimeout(() => {
      throw new Error("some error");
      console.log("second");
    }, 1000);
  } catch (e) {
    console.log(e);
  }
  console.log("third");
}
```

The code prints `first`, then runs `setTimeOut()`, and prints `third` in a single transaction. The callback function is called 1 second later, as specified by the timeout delay. However, `second` isn't printed since it's not part of the first transaction.

To ensure that your error in asynchronous code is handled correctly in a try-catch block, use the try-catch block inside the callback function.

```javascript
connectedCallback() {
  console.log("first");
  setTimeout(() => {
    try {
      throw new Error("some error");
      console.log("second");
    } catch(e) {
      console.log("error");
    }
  }, 1000);
  console.log("third");
}
```

The code prints `first`, then runs `setTimeOut()`, and prints `third` in a single transaction. When the callback is called 1 second later, the try-catch block handles the error and prints `error` correctly.

## Errors in LDS Wire Adapters

When you specify the `@wire` decorator and make a call out to a wire service, the wire service calls the wire adapter to fetch the data. The wire adapter fetches the data either from Salesforce servers or the LDS cache, if it's available. The wire adapter then returns the data back to the service, which provisions the data back to your component.

**note:** We say "provisions" instead of "requests" or "fetches" because a network request isn't involved if the data exists in the client cache.

The response may throw an error during or after value provisioning. For example, the wire adapter tries to fetch the data from your Apex method and the Apex method throws an exception. This exception can occur because of a number of reasons, such as if you don't parse a required parameter or if there's an issue fetching from the cache.

If the value provisioning is successful, you can also encounter an error while handling the response on your component.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has many wire service examples. Look for components that start with `lds*`, such as [ldsCreateRecord](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/ldsCreateRecord), or components that start with `apex*`, such as [apexImperativeMethod](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/apexImperativeMethod).

When you wire a method to a function or a property, the `error` property stores the error during value provisioning. We recommend that you include the `else if` block to handle errors on your wire functions. Wire a method to a function with error handling like this.

```javascript

@wire(getApexMethod)
wiredContacts({ error, data }) {
  if (data) {
    try {
      // handle result
    } catch(e) {
      // error when handling result
    }
  } else if (error) {
    // error with value provisioning
  }
}
```

If you wire a method to a property instead, you can handle the error by checking the `yourPropertyName.error` value.

**note:** You must use the `data` and `error` properties as they are hardcoded values in the API. See [Wire Service Syntax](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.md#wire-service-syntax).

## Error Response

The `FetchResponse` error object is modeled after the Fetch API’s Response object. It contains the body of the response and a status code and message.

Here's an example error response when you provide an incorrect recordId for an object.

```json
{
  "status": 400,
  "body": {
    "message": "The \"fields\" query string parameter contained object api names that do not correspond to the api names of any of the requested record ids. The requested object api names were: [Account], while the requested records had object types: [Contact]",
    "statusCode": 400,
    "errorCode": "INVALID_INPUT"
  },
  "headers": {},
  "ok": false,
  "statusText": "Bad Request",
  "errorType": "fetchResponse"
}
```

## Error Properties

The error response includes these properties.

- `body` (Object or Array)—The body of the response, which is defined by the underlying API.
- `ok` (Boolean)—Specifies whether the response was successful or not. For an error, `ok` is always `false` and contains a status in the range 400–599.
- `status` (Number)—Contains the status code of the response, for example, 404 if a resource is not found or 500 for an internal server error.
- `statusText` (String)—Contains the status message corresponding to the status code, for example, `NOT_FOUND` for a status code of 404.

## Example: Handle Errors from the `getRecord` Wire Adapter

To handle errors returned by the `getRecord` wire adapter, you can display the error in your HTML template or handle them in JavaScript only. This example displays the error to users.


```html
<template>
  <lightning-card title="Handle Error" icon-name="standard:contact">
    <template lwc:if={error}>
      <p>{error}</p>
    </template>
  </lightning-card>
</template>
```

The JavaScript code checks if the error body is an array or object and returns the error message.

```javascript
import { LightningElement, api, wire, track } from "lwc";
import { getRecord } from "lightning/uiRecordApi";

const fields = [
  // This invalid field causes @wire(getRecord) to return an error
  "Contact.invalidField",
];

export default class WireGetRecordDynamicContact extends LightningElement {
  @api recordId;

  @track error;

  @wire(getRecord, { recordId: "$recordId", fields })
  wiredRecord({ error, data }) {
    if (error) {
      this.error = "Unknown error";
      if (Array.isArray(error.body)) {
        this.error = error.body.map((e) => e.message).join(", ");
      } else if (typeof error.body.message === "string") {
        this.error = error.body.message;
      }
      this.record = undefined;
    } else if (data) {
      // Process record data
    }
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an [`ldsUtils`](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/ldsUtils/ldsUtils.js) example that reduces one or more LDS errors into a string array of error messages.

## Body Payload

The body of the error response depends on the API that returns it.

- UI API read operations, such as the `getRecord` wire adapter, return `error.body` as an array of objects.
- UI API write operations, such as the `createRecord` wire adapter, return `error.body` as an object, often with object-level and field-level errors.
- Apex read and write operations return `error.body` as an object.
- Network errors, such as an offline error, return `error.body` as an object.

**note:** Before the wire fires for the first time, both data and error are undefined. The wire isn't in an error state, it just hasn't fired yet. See [Wire Service Syntax](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.md#wire-service-syntax).

**See Also**

- [_User Interface API Developer Guide_: Error Message](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_error_message.htm)
- [_User Interface API Developer Guide_: Status Codes and Error Responses](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_errors.htm)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.md)
- [Debug Wire Adapters](https://developer.salesforce.com/docs/platform/lwc/debug/debug-wire.md)
