---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 960253c2374132187ddd30ec23526a18ecd17a733253b788b08c597f2d698947
title: Mobile Sync Sample Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/samples-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/samples-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 864393821da289b2a7ad2a209d4dda852483e55b69a30bf45ac15fdd5d1e75ad
products:
  - Mobile App
---
# Mobile Sync Sample Apps

Salesforce Mobile SDK provides sample apps that demonstrate how to use Mobile Sync in hybrid apps. Account Editor is the most full-featured of these samples. You can switch to one of the simpler samples by changing the `startPage` property in the `bootconfig.json` file.

## Running the Samples in iOS

In your Salesforce Mobile SDK for iOS installation directory, double-click the `SalesforceMobileSDK.xcworkspace` to open it in Xcode. In Xcode Project Navigator, select the `Hybrid SDK/AccountEditor` project and click **Run**.

## Running the Samples in Android

To run the sample in Android Studio, you first add references to basic libraries from your clone of the SalesforceMobileSDK-Android repository. Add the following dependencies to your sample module, setting **Scope** to “Compile” for each one:

- `libs/SalesforceSDK`
- `libs/SmartStore`
- `hybrid/SampleApps/AccountEditor`

After Android Studio finishes building, click **Run ‘\<_sample_name_>’** in the toolbar or menu.
