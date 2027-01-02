---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dc12b9402558a42ffd83b4ea76e4f42090081fca5451bd8d5e84931adf603d2
title: Degraded Experience in Older iOS Versions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/ios-degraded-experience.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-degraded-experience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34fd5fc63285c21bd34ad56df0130f16d4a9c2a80f5c449a69e4fe8fe78c1834
products:
  - Digital Engagement
---
# Degraded Experience in Older iOS Versions

The [iOS SDK 1.7.0 release](https://github.com/Salesforce-Async-Messaging/messaging-in-app-ios/releases/tag/1.7.0) features UI SDK built by using SwiftUI. Users who have iOS versions older than iOS 15.0 ‌face a degraded experience because these versions don’t fully support all SwiftUI functionality.

## Choice List in the Chatbot

In ‌iOS 16.0 and earlier versions, the chatbot choice list is displayed in a single stack below the question. Apps running on iOS 16 or later versions show the choice list in a brick-stacked fashion, spread across the width of the screen.

## Chat Input Field

Due to limitations in SwiftUI in iOS 16 and earlier versions, the chat input field doesn’t expand after multiple lines of text are typed. The text isn’t lost, and the user can continue typing, but the field doesn’t expand to show the extra text.

## Share Sheet

In iOS 15 and earlier versions, the share sheet was displayed in full-screen. In iOS 16 and later versions, the share sheet is shown in half-screen.

## Pre-Chat Next Button Navigation

In iOS 15 and earlier versions, the Next button on the pre-chat keyboard doesn’t move the focus among fields in the pre-chat form.
