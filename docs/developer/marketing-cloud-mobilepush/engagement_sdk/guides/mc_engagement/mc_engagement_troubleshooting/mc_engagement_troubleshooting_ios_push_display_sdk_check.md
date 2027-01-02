---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 120178fe7598bc0913abf958962a1806ced310c88493bdbc15f8fde6c0578ba1
title: Log SDK State Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_push_display_sdk_check.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_display_sdk_check.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3075afcf2d0d0232ea60a84b391198dc589c2aed0c8e687b78547642274aaa7e
products:
  - Marketing Cloud Engagement
---
# Log SDK State Information

To view information about the operational state of the SDK, use the `getSDKState()` method, as shown in these examples.


**SDK v8+**


```swift
print("SDK State = (SFMCSdk.state())")
```


**SDK v7**


```swift
print("SDK State = (MarketingCloudSDK.sharedInstance().sfmc_getSDKState()) ?? "SDK State is nil")")
```



The SDK outputs a status object, as shown in this example.

```
SDK State = {
    "Analytics Details" =     {
        ETAnalyticsEnabled = 1;
        PIAnalyticsEnabled = 1;
        PiIdentifier = "Not Set";
        useLegacyPiIdentifier = 1;
    };
    "Inbox Details" =     {
        "Count of All Inbox Messages in DB" = 0;
        "Count of Read Inbox Messages in DB" = 0;
        "Count of Unread Inbox Messages in DB" = 0;
        "Current Inbox Messages" = None;
    };
    "Location General Information" =     {
        "Beacon Monitoring Details" =         {
            "Count of Proximity Messages in DB" = 0;
            "Proximity messages in local DB" = None;
            "Ranging for Beacons with UUID" = "(null)";
        };
        "Geo-fence Monitoring Details" =         {
            "Count of Geo-fence Messages in DB" = 0;
            "Currently Monitoring Regions" =             {
            };
            "Geo-fence Entry messages in DB" = None;
            "Geo-fence Exit messages in DB" = None;
            "Regions in DB" = None;
        };
        "Location Details" =         {
            "Last Known Location" =             {
                latitude = "0.0";
                longitude = "0.0";
            };
            "Location Entitlement in place" = true;
            "User Location Authorization Status" = 0;
            "Watching Location" = 0;
        };
    };
    "MarketingCloudSDK General Information" =     {
        "Application Name" = "SDKExplorer_Dev";
        "Application Version" = "Version 216.0.0 (Build 2976)";
        "Device Details" =         {
            "Daylight Savings Time Active" = 0;
            "Device Locale" = "en_US";
            "Device Reported Timezone" = "-18000";
            DeviceId = "00000000-0000-0000-0000-000000000000";
            "Hardware Description" = "iPhone9,4";
            "OS Version" = "12.1.2";
            "Platform Name" = iOS;
        };
        "MarketingCloudSDK Configuration Details" =         {
            "Current Configuration" =             {
                accesstoken = 000000000000000000000000;
                appid = "00000000-0000-0000-0000-000000000000";
                etanalytics = 1;
                inbox = 1;
                location = 1;
                name = "DEV";
                pianalytics = 1;
                uselegacypiidentifier = 1;
            };
        };
        "MarketingCloudSDK Version" = "6.1.1.0";
        "MarketingCloudSDKLocationDelegate" = "Not set";
        "MarketingCloudSDKURLHandlingDelegate" = "<SDKExplorer_Dev.AppDelegate: 0x283a72fa0>";
        "Push Information" =         {
            "Developer has Push Enabled" = Yes;
            "Device Token" = 0000000000000000000000000000000000000000000000000000000000000000;
            "User has Push Enabled" = Yes;
        };
        "Registration Details" =         {
            "Current Registration" =             {
                "app_version" = "216.0.0";
                "device_token" = 0000000000000000000000000000000000000000000000000000000000000000;
                "deviceid" = "00000000-0000-0000-0000-000000000000";
                "dst" = 0;
                "etappid" = "00000000-0000-0000-0000-000000000000";
                "hwid" = "iPhone9,4";
                "locale" = "en_US";
                "location_enabled" = 0;
                "platform" = iOS;
                "platform_version" = "12.1.2";
                "proximity_enabled" = 0;
                "push_enabled" = true;
                "sdk_version" = "6.1.1.0";
                "tags" =                 (
                    ALL,
                    DEBUG,
                    iPhone
                );
                timezone = "-18000";
            };
            "Date of Last Successful Registration" = None;
            "Last Successfully Sent Registration" = None;
        };
    };
    "Notifications Details" =     {
        "Last Notification Received" = None;
    };
    "Privacy Settings" =     {
        "Privacy Mode" = SFMCPrivacyModeNotBlocked;
    };
    "Retry Alarms Active" =     (
        MarketingCloudSDKControlChannel,
        SFMCRegistration
    );
}
```
