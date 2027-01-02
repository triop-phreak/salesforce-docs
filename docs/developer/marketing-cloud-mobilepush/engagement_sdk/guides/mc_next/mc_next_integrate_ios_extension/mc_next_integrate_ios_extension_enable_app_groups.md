---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71796a3c0c83be1a567eee065ea29d13addf491f3c6ac74f78e43b77c0c6a636
title: Enable App Groups for the iOS Extension SDK for Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension_enable_app_groups.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_enable_app_groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b67bf4a96f70ba32be18d6e50a8e0bd822e67224951534a3a3c0e6c1a6a06543
products:
  - Marketing Cloud Engagement
---
# Enable App Groups for the iOS Extension SDK for Marketing Cloud Next

The main app, Service Extension, and Content Extension run in separate processes. iOS limits communication between extensions and the main app, so the SDK uses the App Groups capability to share data between them.

## Configure App Groups for the Main App Target

1. In your main app target, on the **Signing & Capabilities** tab, add the **App Groups** capability.
2. Add an app group container or use an existing one. If you create a container, use a name in this format:

   `group.<bundle-id>.sfmarketingcloudsdk`

3. Add the container name to a new `Info.plist` key with these details:

   - `Info.plist` key name: `SF_MARKETINGCLOUD_APP_GROUP_KEY`
   - `Info.plist` value type: String
   - `Info.plist` value: The app group container name, such as `group.com.salesforce.MyAwesomeApp.sfmarketingcloudsdk`.

## Configure App Groups for the Extension Targets

Repeat the preceding steps to add app groups for your Service Extension and Content Extension targets. Use the same container name and `SF_MARKETINGCLOUD_APP_GROUP_KEY` value in each extension’s Info.plist.

**important:** In the Info.plist file, the value of `SF_MARKETINGCLOUD_APP_GROUP_KEY` must be identical for the main app, the service extension, and the content extension.

## See Also

- [Integrate the iOS Extension SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension.md)
