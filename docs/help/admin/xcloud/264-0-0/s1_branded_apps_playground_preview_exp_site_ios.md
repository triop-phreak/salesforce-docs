---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902dd58f1ca7ebc3d9ee2b2ea6f13ad639b029a640d7f78683b8cd5f35f38c3d
title: Preview Your Experience Site on iOS (Simulator)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_playground_preview_exp_site_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_playground_preview_exp_site_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4224cbc2cf4ff15dfd175f09f480f8e2a470e5c33567b3f4e95424e0a9c2f91
description: Follow these steps to preview your Experience site on an iOS virtual device build.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Preview Your Experience Site on iOS (Simulator)

Follow these steps to preview your Experience site on an iOS virtual device build.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

You must have macOS and Xcode version support.

1. Install Xcode from the App Store. After the installation finishes, launch Xcode so that it can finish installing additional tools.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_tip.png)
    
    Tip If you need assistance installing Xcode, see the [Set Up Xcode](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.mobile_extensions_setup_ios_xcode) page in the Lightning Web Components Dev Guide.
2. Verify Xcode setup:
    1. Open your terminal, and run the command `xcodebuild -version`.
    2. If the output is in `Xcode [version number here]`, your Xcode setup was successful. If you received an error, try setting up Xcode again and rerunning the command.
3. Download the [Simulator build](https://www.sfdc.co/mobile-publisher-playgroundApp-simulator-iOS).
4. Install the Playground App Simulator Build:
    1. In Finder, unzip the downloaded package file to extract the app file.
    2. Drag the app file and drop it onto a running iOS simulator instance.
    3. On the simulator, find the newly installed app’s icon and launch it.