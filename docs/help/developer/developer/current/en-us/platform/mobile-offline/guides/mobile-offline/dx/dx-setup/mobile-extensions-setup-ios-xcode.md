---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8560580bfac47766ee298fa32d113f41ec5c69e0d70d7ccca57032643a9bab9
title: Set Up Xcode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-setup/mobile-extensions-setup-ios-xcode.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup-ios-xcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 088e3270be5f44e1adbb39aba0d968685f73fee6b8c0c2d899c79dfcbe830415
products:
  - Mobile App
---

# Set Up Xcode

Before you run previews in iOS simulators, make sure that the latest version of Xcode is properly installed and configured. After you install Xcode, test your environment with the Mobile Preview `setup` command. If you’re using an existing Xcode installation, run the `setup` command to verify that your installed environment meets Mobile Extensions requirements.

## Install Xcode

How you install Xcode depends on your version of macOS. We recommend using the latest version of macOS and Xcode. You can download and install Xcode from [developer.apple.com/downloads/more](https://developer.apple.com/support/xcode/). This site requires you to log in with your Apple ID.

If you’ve already installed Xcode, skip to “[Verify Your iOS Setup](#verify-your-ios-setup).”

## Verify Your iOS Setup

To verify that your new or existing Xcode environment is ready for iOS previews, run the Mobile Extensions `setup` command:

```bash
sf force:lightning:local:setup -p ios
```

If `setup` reports any issues, follow these steps to correct them.

1.  **Use the latest macOS:** To run Mobile Extensions for iOS, you have to use a Mac. Make sure it's using the latest version of macOS.

    1.  On your Mac, click **About This Mac** in the System menu.
    2.  Under **Overview**, look for the operating system name and version. Examples: “macOS Sonoma Version 14.5”.

2.  **Verify that you’re running the latest version of Xcode.**

    1.  In Xcode, select **Xcode** | **About Xcode** and check the version number.

3.  **Add an iOS simulator that runs the latest version of iOS.**

    1.  In **Xcode** | **Preferences**, select **Components**.

        In the Simulator list, installed simulators are marked with a blue check. The default simulator for your version of Xcode doesn’t appear in this list.

    2.  If none of your installed simulators use the latest version of iOS, check and install at least one updated iOS simulator.

4.  **Final check:** Rerun the `setup` command:

    ```bash
    sf force:lightning:local:setup -p ios
    ```

5.  To see the list of installed virtual devices that Mobile Extensions recognizes on your machine, use the `device:list` command:

    ```bash
    sf force:lightning:local:device:list -p ios
    ```
