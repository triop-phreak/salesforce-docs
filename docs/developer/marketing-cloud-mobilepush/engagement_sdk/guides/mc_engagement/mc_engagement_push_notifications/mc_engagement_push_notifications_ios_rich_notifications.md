---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a938787f05bd93487f493f4b3fc61701c946a90a8c342438b25cc04664e1c98e
title: Send Rich Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_rich_notifications.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_rich_notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c8eabe2263a917f1643b0cd5bd61aae2e5e7d44fc9caad1ab9dc01711e577f9
products:
  - Marketing Cloud Engagement
---
# Send Rich Notifications

Include images, videos, titles, and subtitles in your push notifications to create more engaging messages. Rich notifications use mutable content that can include personalization in the title, subtitle, or body of your message.

To use rich notifications, your app requires iOS 10 or later, a Notification Service Extension that handles mutable content, and registration for push notifications via the Salesforce Engagement SDK. The service extension downloads media from a URL, creates attachments, and handles fallback text if media fails to load.

Skip these steps if you've already integrated the [Notification Service Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios_extension/mc_engagement_integrate_ios_extension.md).

1. In Xcode, click **File** > **New** > **Target**.
2. Select **Notification Service Extension**.
3. Name and save the new extension.
4. In your project target’s **General** settings, confirm that the new extension is listed in the **Frameworks, Libraries, and Embedded Content** section. If it isn’t, add it.

**important:** Sign the Notification Target with the same Xcode Managed Profile as the main project.

This service extension checks for a `_mediaUrl` element in `request.content.userInfo`. If the extension finds this element, it tries to download the media from the URL, creates a thumbnail version, and then adds the attachment. The service extension also checks for a `_mediaAlt` element in `request.content.userInfo`. If found, the service extension uses the element for the body text if there are any problems downloading or creating the media attachment.

A service extension can timeout if it’s unable to download. In this code sample, the service extension delivers the original content with the body text changed to the value in `_mediaAlt`.


**Without Extension SDK**


```swift
import UserNotifications
import CoreGraphics

class MyNotificationService: UNNotificationServiceExtension {

    var contentHandler: ((UNNotificationContent) -> Void)?
    var bestAttemptContent: UNMutableNotificationContent?

    override func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) -> Void) {
        self.contentHandler = contentHandler
        self.bestAttemptContent = (request.content.mutableCopy() as? UNMutableNotificationContent)

        self.addMedia(request) {
            self.contentHandler!(self.bestAttemptContent!)
        }
    }

    override func serviceExtensionTimeWillExpire() {
        // Called just before the extension is terminated by the system.
        // Use this as an opportunity to deliver your "best attempt" at modified content. Otherwise, the original push payload is used.

        // We took too long to download the media URL. Use the alternate text if provided.
        self.useAltText()

        // Tell the OS that the process is complete and the content is ready to be presented.
        self.contentHandler!(self.bestAttemptContent!)
    }

    private func useAltText() {
        if let mediaAltText = self.bestAttemptContent?.userInfo["_mediaAlt"] as? String {
            // alternative text to display if there are any issues loading the media URL
            if mediaAltText.isEmpty == false {
                self.bestAttemptContent?.body = mediaAltText
            }
        }
    }

    private func addMedia(_ request: UNNotificationRequest, completion: @escaping () -> Void) {
        guard let mediaUrlString = request.content.userInfo["_mediaUrl"] as? String,
                !mediaUrlString.isEmpty  else {
            useAltText()
            completion()
            return
        }

        guard let mediaUrl = URL(string: mediaUrlString) else {
            useAltText()
            completion()
            return
        }

        let session = URLSession(configuration: URLSessionConfiguration.default)
        let downloadTask = session.downloadTask(with: mediaUrl) { [weak self]
            location, response, error in
            if let _ = error {
                self?.useAltText()
                completion()
                return
            }

            guard let theLocation = location else {
                self?.useAltText()
                completion()
                return
            }

            guard let theResponse = response as? HTTPURLResponse else {
                self?.useAltText()
                completion()
                return
            }

            let statusCode = theResponse.statusCode
            guard (statusCode >= 200 && statusCode <= 299) else {
                self?.useAltText()
                completion()
                return
            }

            let localMediaUrl = URL.init(fileURLWithPath: theLocation.path + mediaUrl.lastPathComponent)

            // Remove any existing file with the same name
            try? FileManager.default.removeItem(at: localMediaUrl)

            do {
                try FileManager.default.moveItem(at: theLocation, to: localMediaUrl)
            } catch {
                self?.useAltText()
                completion()
                return
            }

            guard let mediaAttachment = try? UNNotificationAttachment(identifier: "SomeAttachmentId",
                                                                      url: localMediaUrl) else {
                self?.useAltText()
                completion()
                return;
            }

            guard let theContent = self?.bestAttemptContent else {
                self?.useAltText()
                completion()
                return
            }

            theContent.attachments = [mediaAttachment]
            completion()
        }

        downloadTask.resume()
    }
}
```


**With Extension SDK**


```swift
//
//  NotificationService.swift
//  MyServiceExtension
//
//

import UserNotifications
import MCExtensionSDK

class NotificationService: SFMCNotificationService {

    // Use this method to enable logging, change logging levels, etc. , if required.
    override func sfmcProvideConfig() -> SFNotificationServiceConfig {
        var logLevel: LogLevel = .none
#if DEBUG
        logLevel = .debug
#endif
        return SFNotificationServiceConfig(logLevel: logLevel)
    }

    // To perform custom processing for images, video downloads, or inserting custom keys in notification userInfo, use this method.
    // Don’t modify `mutableContent.request.content.userInfo` directly. Doing so can trigger an exception.
    // To add a custom key in notification userInfo, return a dictionary in the completion handler.


    // Like the `UNNotificationServiceExtension` method - func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) → Void), the system allows only a limited time for processing.
    override func sfmcDidReceive(_ request: UNNotificationRequest, mutableContent: UNMutableNotificationContent, withContentHandler contentHandler: @escaping ([AnyHashable : Any]?) -> Void) {
        // Your custom code here
        //...
        self.addMedia(mutableContent) {
            // Add custom key:value pairs in the userInfo object
            var customUserInfo: [AnyHashable : Any] = [:]
            customUserInfo["MyCustomKey"] = "MyCustomValue"

            // Finally, call the content handler to signal the end of your processing operation.
            contentHandler(customUserInfo)
        }
    }

    private func addMedia(_ mutableContent: UNMutableNotificationContent, completion: @escaping () -> Void) {
        guard let mediaUrlString = mutableContent.userInfo["_mediaUrl"] as? String,
                !mediaUrlString.isEmpty  else {
            completion()
            return
        }

        guard let mediaUrl = URL(string: mediaUrlString) else {
            completion()
            return
        }

        let session = URLSession(configuration: URLSessionConfiguration.default)
        let downloadTask = session.downloadTask(with: mediaUrl) { [weak self]
            location, response, error in
            if let _ = error {
                completion()
                return
            }

            guard let theLocation = location else {
                completion()
                return
            }

            guard let theResponse = response as? HTTPURLResponse else {
                completion()
                return
            }

            let statusCode = theResponse.statusCode
            guard (statusCode >= 200 && statusCode <= 299) else {
                completion()
                return
            }

            let localMediaUrl = URL.init(fileURLWithPath: theLocation.path + mediaUrl.lastPathComponent)

            // Remove any existing file with the same name
            try? FileManager.default.removeItem(at: localMediaUrl)

            do {
                try FileManager.default.moveItem(at: theLocation, to: localMediaUrl)
            } catch {
                completion()
                return
            }

            guard let mediaAttachment = try? UNNotificationAttachment(identifier: "SomeAttachmentId",
                                                                      url: localMediaUrl) else {
                completion()
                return;
            }

            mutableContent.attachments = [mediaAttachment]
            completion()
        }

        downloadTask.resume()
    }
}
```


