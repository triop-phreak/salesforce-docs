---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0335745deb96eeb06a6c0f855eea057fafcfbd80b1f5152165f092cedd14b13e
title: Setting Up Sample Projects in Android Studio
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-project-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-project-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9565df57f6f789f4ddb5975049643e609715dc6e2e4d9e63f30fd985a93283f5
products:
  - Mobile App
---
# Setting Up Sample Projects in Android Studio

The SalesforceMobileSDK-Android GitHub repository contains sample apps you can build and run.

1.  If you haven’t already done so, clone the SalesforceMobileSDK-Android GitHub repository.

    - **Mac:**

      ```bash
      git clone https://github.com/forcedotcom/SalesforceMobileSDK-Android.git
      ./install.sh
      ```

    - **Windows:**

      ```bash
      git clone https://github.com/forcedotcom/SalesforceMobileSDK-Android.git
      cscript install.vbs
      ```

2.  Open the project in Android Studio.

    - From the Welcome screen, click **Import Project (Eclipse ADT, Gradle, etc.)**.

      OR

    - From the File menu, click **File** | **New** | **Import Project...**.


1. Browse to `<path_to_SalesforceMobileSDK-Android*>/native/NativeSampleApps/` or `<path_to_SalesforceMobileSDK-Android*>/hybrid/HybridSampleApps/`
2. Select one of the listed sample apps and click **OK**..
3. When the project finishes building, select the sample project in the Select Run/Debug Configurations drop-down menu.
4. Press `SHIFT-F10`.
