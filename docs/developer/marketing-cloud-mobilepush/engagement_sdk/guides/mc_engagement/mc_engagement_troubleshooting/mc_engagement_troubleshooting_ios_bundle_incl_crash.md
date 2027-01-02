---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c5c9d44b42d56a6e500646a5d1a354828f94a10d6f331c677ab22d8488f089
title: MarketingCloudSDK.bundle Inclusion Crash
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_bundle_incl_crash.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_bundle_incl_crash.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 654852cec68c25d1bad96f9b330929cd536d70f924b93d65913e186b911fe9a1
products:
  - Marketing Cloud Engagement
---
# MarketingCloudSDK.bundle Inclusion Crash

**important:** These troubleshooting steps apply only to the MobilePush SDK for iOS version 8.0.13 and earlier. In version 8.1.0 and later, the SDK automatically includes the bundle.

When you upgrade to the latest version of the SDK, update `MarketingCloudSDK.bundle`. If you don’t copy the right versions, your app can crash because the older versions of `MarketingCloudSDK.bundle` don’t have the required resources.

If you don’t include the latest `MarketingCloudSDK.bundle` in your app, you can encounter these exceptions.

- NSInvalidArgumentException

  - : **Reason**: `+entityForName: nil is not a legal NSManagedObjectContext parameter searching for entity name 'SFMCEndpointConfigurationEntity'`

- NSInternalInconsistencyException

  - : **Reasons**:
    - `'NSFetchRequest could not locate an NSEntityDescription for entity name 'SFMCEventConfigurationEntity''`
    - `'Cannot create an NSPersistentStoreCoordinator with a nil model'`

To resolve these exceptions, upgrade to the latest version of the SDK and then follow these steps.

1. In Xcode, under **Build phases** > **Copy Resources Bundle**, remove the existing `MarketingCloudSDK.bundle`.
2. Add the latest `MarketingCloudSDK.bundle`. See [Integrate the SDK for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md).
