---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6f62c9a63b3f61bea8f87d89ddce52c76e607ce80d40376aa1202d6025e8cf4
title: Handle URLs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_urls_handle.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_urls_handle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ade1a636dcb704fcc392b7bf7840635302f7266294ba86287e0354c16a7f05aa
products:
  - Marketing Cloud Engagement
---
# Handle URLs

The SDK doesn’t automatically present URLs from these sources:

- CloudPages URLs from push notifications
- OpenDirect URLs from push notifications
- CloudPages URLs from inbox messages using the built-in `UITableView` delegate

To handle URLs from these sources, follow these steps.

1. Implement the `URLHandlingDelegate` protocol in your app.
2. Use `setURLHandlingDelegate` method to set a delegate for the protocol.
3. Next, you’re prompted to implement the protocol method `sfmc_handleURL:type:`

When an OpenDirect or CloudPages push notification is received, the SDK passes a `NSURL` value to `sfmc_handleURL:type:`. This value contains the push notification or inbox message, and includes the URL. A `type` value also reflects the source of the URL, which is either SFMCURLTypeCloudPages or SFMCURLTypeOpenDirect.

**important:** If the development language is `Swift`, the class that implements the `URLHandlingDelegate` must be compatible with Objective-C. Prefix the class with `@objc` and extend `NSObject`, as shown in this example.

```swift
// Framework import
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import PushFeatureSDK

// Make sure your class adopts the protocol
@objc class MyClass: NSObject, URLHandlingDelegate

...
// Set the delegate somewhere in your application code (after configuring the SDK)
  PushFeature.requestSdk { pushFeature in
    pushFeature?.setURLHandlingDelegate(self)
  }
...

// EXAMPLE IMPLEMENTATIONS
// Implement the protocol method and have iOS handle the URL itself
func sfmc_handleURL(_ url: URL, type: String) {
  if UIApplication.shared.canOpenURL(url) == true {
    if #available(iOS 10.0, *) {
      UIApplication.shared.open(url, options: [:], completionHandler: { success in
        if success {
          print("url \(url) opened successfully")
        } else {
          print("url \(url) could not be opened")
        }
      })
    } else {
      if UIApplication.shared.openURL(url) == true {
        print("URL \(url) opened successfully")
      } else {
        print("Couldn't open URL \(url)")
      }
    }
  }
}

// Implement the protocol method and use SFSafariViewController to present the URL within your application
func sfmc_handleURL(_ url: URL, type: String) {
  let safariViewController = SFSafariViewController(url: url)
  window?.topViewController()?.present(safariViewController, animated: true) {}
}

// Implement the protocol method and take application-specific actions based on the URL itself
func sfmc_handleURL(_ url: URL, type: String) {
  let queryItems = URLComponents(string: url.absoluteString)?.queryItems
  for item: URLQueryItem? in queryItems ?? [] {
    // do something in your application based on the parameters in the URL
  }
}
```
