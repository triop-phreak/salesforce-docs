---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbf0a4e39ec08a48bc2c0d7adaab4070e07d1e8615f73d3819789eb1b93e0b46
title: Managing Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/files-ios-managing.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-ios-managing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9991577c42439fb61eb739fcc9aec68d7a744e797b09cd4922bfb3ba9ac8e18e
products:
  - Mobile App
---
# Managing Requests

The `SalesforceNetwork` library for iOS defines two primary objects, `SFNetworkEngine` and `SFNetworkOperation`. `SFRestRequest` internally uses a `SFNetworkOperation` object to make each server call.

If you’d like to access the `SFNetworkOperation` object for any request, you have two options.

- The following methods return `SFNetworkOperation*`:

  - `[SFRestRequest send:]`

  - `[SFRestAPI send:delegate:]`

- `SFRestRequest` objects include a `networkOperation` object of type `SFNetworkOperation*`.

To cancel pending REST requests, you also have two options.

- `SFRestRequest` provides a new method that cancels the request:

  ```nolang
  - (void) cancel;
  ```

- And `SFRestAPI` has a method that cancels all requests currently running:

  ```nolang
  - (void)cancelAllRequests;
  ```

## Examples of Canceling Requests

To cancel all requests:

```nolang
[[SFRestAPI sharedInstance] cancelAllRequests];
```

To cancel a single request:

```swift
SFRestRequest *request = [[SFRestAPI sharedInstance] requestForOwnedFilesList:nil page:0];
[[SFRestAPI sharedInstance] send:request delegate:self];
...
// User taps Cancel Request button while waiting for the response
-(void) cancelRequest:(SFRestRequest *) request {
   [request cancel];
}
```
