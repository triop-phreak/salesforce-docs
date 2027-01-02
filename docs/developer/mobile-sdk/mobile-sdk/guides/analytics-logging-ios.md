---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc247eedefb4ce45cded0aab7e079c9bfcb5691c61a2be3cb8711edd649b380b
title: iOS Compiler-Level Logging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/analytics-logging-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/analytics-logging-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16d031ef8770514c9f9347c1cdb57212b73d9701c2b18361ac71241a31b32869
products:
  - Mobile App
---
# iOS Compiler-Level Logging

Mobile SDK 7.0 simplifies iOS logging and refers it to the underlying operating system framework.

To access the logging system, call the `os_log()` function. This function gives you access to the Apple unified logging system. If you like, you can also pass a custom component log object and set a log level. See [https://developer.apple.com/documentation/os/logging](https://developer.apple.com/documentation/os/logging) for details.

**note:** The Salesforce Logging Framework on iOS is not currently recommended for external use. If you have legacy code that uses `SFSDKLogger`, you can continue using it as follows:

1.  In each source file that uses `SFSDKLogger`, replace

    ```swift
    #import <SalesforceAnalytics/SFSDKLogger.h>
    ```

    with

    ```swift
    #import <SalesforceSDKCommon/SFLogger.h>
    ```

2.  Using Xcode Refactor, replace all instances of `SFSDKLogger` with `SFLogger`.

## Example

You can replace `SalesforceLogger` calls in the Swift forceios template as follows. These simplistic examples use the default component logger to log debug messages in the Xcode console.

```nolang
RestClient.shared.send(request: request)
{ [weak self] (result) in
    switch result {
        case .success(let response):
            self?.handleSuccess(response: response, request: request)
        case .failure(let error):
            // SalesforceLogger.d(RootViewController.self,
            //    message:"Error invoking: \(request) , \(error)")
            os_log("\nError invoking: %@", log: .default, type: .debug, request)
    }
}
```

