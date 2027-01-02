---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ac62c09f3c04ea648191894832923a64e07760b0b29fcbf50636949b9fac22b
title: Installing the Sample Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/sample-apps-installing.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/sample-apps-installing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21bc49c879fe9a886fe1a96c4f808b035a33ee0c573d8c952a3a9035195c2e6a
products:
  - Mobile App
---
# Installing the Sample Apps

In GitHub, sample apps live in the Mobile SDK repository for the target platform. For hybrid samples, you have the option of using the Cordova command line with source code from the `SalesforceMobileSDK-Shared` repository.

## Accessing Sample Apps From the GitHub Repositories

**For Android:**

- Clone or refresh the SalesforceMobileSDK-Android GitHub repo ([https://github.com/forcedotcom/SalesforceMobileSDK-Android](https://github.com/forcedotcom/SalesforceMobileSDK-Android)).
- In the repo root folder, run the install script:
  - **Windows:** `cscript install.vbs`
  - **Mac OS X:** `./install.sh`
- In Android Studio, import the folder that contains your local `SalesforceMobileSDK-Android` clone.
- Look for sample apps in the `hybrid/HybridSampleApps` and `native/NativeSampleApps` project folders.

**important:** On Windows, be sure to run Android Studio as administrator.

**For iOS:**

- Clone or refresh the SalesforceMobileSDK-iOS GitHub repo ([https://github.com/forcedotcom/SalesforceMobileSDK-iOS](https://github.com/forcedotcom/SalesforceMobileSDK-iOS)).
- Run `./install.sh` in the repository root folder.
- In Xcode, open the `SalesforceMobileSDK-iOS/SalesforceMobileSDK.xcworkspace` file.
- Look for the sample apps in the `NativeSamples` and `HybridSamples` workspace folders.

## Building Hybrid Sample Apps With Cordova

To build hybrid sample apps using the Cordova command line, see [Build Hybrid Sample Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-samples-build.md).
