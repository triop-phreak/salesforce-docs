---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50776960f9b225ba2e1497aabac56bd83e9f5c1a7f1d38f89b4c021315dc1e90
title: Send Rich Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_rich_notifications.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_rich_notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9660363218ee2672ff94314a5c057624604c8f2ba8478f94176d2303ff18ae0b
products:
  - Marketing Cloud Engagement
---
# Send Rich Notifications

Rich notifications include images, videos, titles, and subtitles from Marketing Cloud Next and mutable content. Mutable content can include personalization in the title, subtitle, or body of your message.

## Prerequisites

- Make sure that your app is built for iOS version 10 or later.
- Include a service extension for your app that can handle mutable content. See _Apple Developer Documentation_: [Modifying and Presenting Notifications](https://developer.apple.com/library/archive/documentation/NetworkingInternet/Conceptual/RemoteNotificationsPG/ModifyingNotifications.html).
- Make sure that your app is registered to send push notifications in Marketing Cloud Next.

## Create a Notification Service Extension

Skip these steps if you’ve already integrated Notification Service Extension when you integrated the Mobile App Messaging SDK with your app.

1. Click **File** > **New** > **Target**.
2. Select **Notification Service Extension**.
3. Name and save the new extension.
4. In your project target’s **General** settings, confirm that the new extension is listed in the **Frameworks, Libraries, and Embedded Content** section. If not, add it.

**important:** The Notification Target must be signed with the same Xcode Managed Profile as the main project.

This service extension checks for a `_mediaUrl` element in `request.content.userInfo`. If found, the extension attempts to download the media from the URL, creates a thumbnail-size version, and then adds the attachment. The service extension also checks for a `_mediaAlt` element in `request.content.userInfo`. If found, the service extension uses the element for the body text if there are any problems downloading or creating the media attachment.

A service extension can timeout if it’s unable to download. In this code sample, the service extension delivers the original content with the body text changed to the value in `_mediaAlt`. This code example assumes your app is using the Mobile App Messaging SDK without the Extension SDK integration.

```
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
        // Use this as an opportunity to deliver your "best attempt" at modified content. Otherwise, the original push payload will be used.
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

If your app uses the Mobile App Messaging SDK with the Extension SDK integration, use this code example instead.

```
//  NotificationService.swift
//  MyServiceExtension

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

    // Use this method only if you need to perform any custom processing for
    // images, video downloads, inserting custom keys in notification userInfo, etc.
    // Don’t modify mutableContent.request.content.userInfo directly. To add any
    // custom key in notification userInfo, return a dictionary in the
    // completion handler.


    // Like the `UNNotificationServiceExtension` method - func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) → Void), you'll only have limited time from the system for processing.
    override func sfmcDidReceive(_ request: UNNotificationRequest, mutableContent: UNMutableNotificationContent, withContentHandler contentHandler: @escaping ([AnyHashable : Any]?) -> Void) {
        // Your custom code here
        //...
        self.addMedia(mutableContent) {
            // To add any custom key:value pair(s) in notifications userInfo object, then
            var customUserInfo: [AnyHashable : Any] = [:]
            customUserInfo["MyCustomKey"] = "MyCustomValue"

            // Finally, call the content handler to signal the end of your processing operation.
            //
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
