---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db8640415e28eeeb4347e46d52861dec7d46693ec414d3b4949ece789d1bdd91
title: Marketing Cloud Personalization Android SDK Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/release-notes.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17aa48a4facc9f5c041ccdec9bd6a5c76058486666b2eddf8743bda97d06f7f4
products:
  - Salesforce Personalization
---
# Marketing Cloud Personalization Android SDK Release Notes

## 1.2.3

_Released June 2017_

- Fixed: After [`reset`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#reset), the SDK needs to once again automatically fetch the initial configuration from the server
- Documentation improvements

## 1.2.2

_Released December 2016_

- Released to [Maven Central](https://repo1.maven.org/maven2/com/evergage/android/evergage-android-sdk/)
- Updated the [Integration Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/integration.md)

## 1.2.1

_Released November 2016_

First GA public release

- Network: Queueing, connectivity monitoring
- Tracking: APIs, Screen/Activity context, lifecycle monitoring (Activities, "foreground", "background")
- Campaigns: Data, In-App Message, URL-handling for testing
- Auto-detects DEBUG/debuggable builds and adjusts default log level
