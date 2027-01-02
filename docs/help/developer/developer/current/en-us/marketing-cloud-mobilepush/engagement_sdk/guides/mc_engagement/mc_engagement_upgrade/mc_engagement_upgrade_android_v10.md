---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d374c59d535bd2a641436095d885cd7413ec7c399a6d0f377abcac22fc790b0c
title: Upgrade Android to SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbe8cd8bdbafbb8356d57de50d3a59c6bb1c1308548a3affaecefdb6daedc246
products:
  - Marketing Cloud Engagement
---
# Upgrade Android to SDK Version 10

The process for migrating your Android apps to version 10 of the SDK depends on which features you use. To start the process of migrating your apps, use this code example to update the initialization code in your app to use version 10 of the SDK.

```kotlin
class MyApplication: Application() {
	override fun onCreate() {
		super.onCreate()

		// Initialize logging _before_ initializing the SDK to avoid losing valuable debugging information.
		if (BuildConfig.DEBUG) {
			SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger())
			MarketingCloudSdk.setLogLevel(MCLogListener.VERBOSE)
			MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())
		}

		SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
			engagementModuleConfig = MarketingCloudConfig.builder().apply {
				setApplicationId("{mc_application_id}")
				setAccessToken("{mc_access_token}")
				setMarketingCloudServerUrl("{marketing_cloud_url}")
				// Other configuration options
			}.build(applicationContext)
		}) {
			initStatus - >
				// TODO handle initialization status
		}
	}
}
```

Next, update the code in your app for any of the SDK functions that you use.

- [Register Contacts](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_register_contacts.md)
- [Contact Dissociation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_contact_dissociation.md)
- [Set Contact Attributes](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_contact_attributes.md)
- [Set Contact Tags](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_contact_tags.md)
- [Set Runtime Toggles](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_runtime_toggles.md)
- [In-App Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_in_app_messaging.md)
- [Inbox Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_inbox_messaging.md)
- [Location Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_location_messaging.md)
- [Beacons](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_beacons.md)
- [Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_analytics.md)
