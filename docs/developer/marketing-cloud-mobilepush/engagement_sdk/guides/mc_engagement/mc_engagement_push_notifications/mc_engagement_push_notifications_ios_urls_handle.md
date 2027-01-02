---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69a2a657f1ad538c27ecca65a0e923d7215a7318e54c0bc42330ffcdcd2ea719
title: Handle URLs in the SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_urls_handle.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_urls_handle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2325a495e362c600442f8feff21cbc4f5274dab70328f1ce916a6ef620652862
products:
  - Marketing Cloud Engagement
---
# Handle URLs in the SDK for iOS

Control how your app responds to URLs in push notifications and inbox messages by implementing the URL handling protocol. The SDK passes URLs from CloudPages push notifications, OpenDirect push notifications, and inbox messages to your app, but doesn’t automatically present them. Implement the `URLHandlingDelegate` protocol to open URLs in Safari, display them in your app using `SFSafariViewController`, or trigger custom app logic based on URL parameters.

To implement URL handling, follow these steps.

1. Implement the `URLHandlingDelegate` (v8.x) or `MarketingCloudSDKURLHandlingDelegate` (v7.x) protocol in your app.
2. Use `setURLHandlingDelegate` (v8.x) or `sfmc_setURLHandlingDelegate:` method to set a delegate for the protocol.
3. Implement the protocol method `sfmc_handleURL:type:`.

When the SDK receives an OpenDirect or CloudPages push notification, it passes a `NSURL` value to `sfmc_handleURL:type:`. This value contains the push notification or inbox message, and includes the URL. A `type` value also reflects the source of the URL, which is either SFMCURLTypeCloudPages or SFMCURLTypeOpenDirect.

**important:** If the development language is Swift, make the class that implements `URLHandlingDelegate` in version 8 or later or `MarketingCloudSDKURLHandlingDelegate` in version 7 Objective-C compatible. To make the delegate compatible, prefix the class with `@objc` and extend `NSObject`, as shown in these examples.


**SDK v10+**

This code example shows how to handle URLs using version 10 or higher of the SDK.

```swift
// Framework import
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import MarketingCloudSDK
import PushFeatureSDK

// Make sure your class adopts the protocol
@objc class MyClass: NSObject, URLHandlingDelegate

...
// Set the delegate somewhere in your application code after configuring the SDK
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
          print("url (url) opened successfully")
        } else {
          print("url (url) could not be opened")
        }
      })
    } else {
      if UIApplication.shared.openURL(url) == true {
        print("URL (url) opened successfully")
      } else {
        print("Couldn't open URL (url)")
      }
    }
  }
}

// Implement the protocol method and use SFSafariViewController to present the
// URL within your app
func sfmc_handleURL(_ url: URL, type: String) {
  let safariViewController = SFSafariViewController(url: url)
  window?.topViewController()?.present(safariViewController, animated: true) {}
}

// Implement the protocol method and take app-specific actions based on the URL
func sfmc_handleURL(_ url: URL, type: String) {
  let queryItems = URLComponents(string: url.absoluteString)?.queryItems
  for item: URLQueryItem? in queryItems ?? [] {
    // do something in your application based on the parameters in the URL
  }
}
```


**SDK v8.1**

For version 8.1 of the SDK, use this code.

```swift
// Framework import
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import MarketingCloudSDK

// Make sure your class adopts the protocol
@objc class MyClass: NSObject, URLHandlingDelegate

...
// Set the delegate somewhere in your application code after configuring the SDK
SFMCSdk.requestPushSdk { mp in
    mp.setURLHandlingDelegate(self)
}
...

// EXAMPLE IMPLEMENTATIONS
// Implement the protocol method and have iOS handle the URL itself
func sfmc_handleURL(_ url: URL, type: String) {
  if UIApplication.shared.canOpenURL(url) == true {
    if #available(iOS 10.0, *) {
      UIApplication.shared.open(url, options: [:], completionHandler: { success in
        if success {
          print("url (url) opened successfully")
        } else {
          print("url (url) could not be opened")
        }
      })
    } else {
      if UIApplication.shared.openURL(url) == true {
        print("url (url) opened successfully")
      } else {
        print("url (url) could not be opened")
      }
    }
  }
}

// Implement the protocol method and use SFSafariViewController to present the
// URL within your app
func sfmc_handleURL(_ url: URL, type: String) {
    let safariViewController = SFSafariViewController(url: url)
    window?.topViewController()?.present(safariViewController, animated: true) {
    }
}

// Implement the protocol method and take app-specific actions based on the URL
func sfmc_handleURL(_ url: URL, type: String) {
    let queryItems = URLComponents(string: url.absoluteString)?.queryItems
    for item: URLQueryItem? in queryItems ?? [] {
        // do something interesting in your application based on the parameters in the URL
    }
}
```


**SDK v8**

For version 8.0 of the SDK, use this code.

```swift
// Framework import
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import MarketingCloudSDK

// Make sure your class adopts the protocol
@objc class MyClass: NSObject, URLHandlingDelegate

...
// Set the delegate somewhere in your application code after configuring the SDK
// and confirming that the SDK is operational
    mp.setURLHandlingDelegate(self)
...
// EXAMPLE IMPLEMENTATIONS
// Implement the protocol method and have iOS handle the URL itself
func sfmc_handleURL(_ url: URL, type: String) {
  if UIApplication.shared.canOpenURL(url) == true {
    if #available(iOS 10.0, *) {
      UIApplication.shared.open(url, options: [:], completionHandler: { success in
          if success {
            print("url (url) opened successfully")
          } else {
            print("url (url) could not be opened")
          }
      })
    } else {
      if UIApplication.shared.openURL(url) == true {
        print("url (url) opened successfully")
      } else {
        print("url (url) could not be opened")
      }
    }
  }
}

// Implement the protocol method and use SFSafariViewController to present the
// URL within your app
func sfmc_handleURL(_ url: URL, type: String) {
  let safariViewController = SFSafariViewController(url: url)
  window?.topViewController()?.present(safariViewController, animated: true) {
  }
}

// Implement the protocol method and take app-specific actions based on the URL
func sfmc_handleURL(_ url: URL, type: String) {
  let queryItems = URLComponents(string: url.absoluteString)?.queryItems
  for item: URLQueryItem? in queryItems ?? [] {
    // do something in the app based on the parameters in the URL
  }
}
```


**SDK v7**

For version 7 of the SDK, use this code.

```swift
// Framework import
import MarketingCloudSDK

// Make sure your class adopts the protocol
@objc class MyClass: NSObject, MarketingCloudSDKURLHandlingDelegate

...
// Set the delegate somewhere in your application code after configuring the SDK
MarketingCloudSDK.sharedInstance().sfmc_setURLHandlingDelegate(self)
...
// EXAMPLE IMPLEMENTATIONS
// Implement the protocol method and have iOS handle the URL itself
func sfmc_handleURL(_ url: URL, type: String) {
  if UIApplication.shared.canOpenURL(url) == true {
    if #available(iOS 10.0, *) {
      UIApplication.shared.open(url, options: [:], completionHandler: { success in
        if success {
          print("url (url) opened successfully")
        } else {
          print("url (url) could not be opened")
        }
      })
    } else {
      if UIApplication.shared.openURL(url) == true {
        print("url (url) opened successfully")
      } else {
        print("url (url) could not be opened")
      }
    }
  }
}

// Implement the protocol method and use SFSafariViewController to present the
// URL within your app
func sfmc_handleURL(_ url: URL, type: String) {
  let safariViewController = SFSafariViewController(url: url)
  window?.topViewController()?.present(safariViewController, animated: true) {
  }
}

// Implement the protocol method and take app-specific actions based on the URL
func sfmc_handleURL(_ url: URL, type: String) {
  let queryItems = URLComponents(string: url.absoluteString)?.queryItems
  for item: URLQueryItem? in queryItems ?? [] {
    // do something in the app based on the parameters in the URL
  }
}
```


