---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffc62720404059b12f06c24dd0aa4bdd6dda6e70ff69972b52bac3e0bc34e217
title: iOS Native Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-quickstart.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-quickstart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b17783c7fcdc3106e994a416a903d0be2deb401efcbd9b38599693da702b38
products:
  - Mobile App
---
# iOS Native Quick Start

1.  Make sure you meet the [native iOS requirements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-requirements.md).
2.  Create a project in the style that you prefer:

    - Wizard Style (Recommended)

      - : To create a project with forceios, CocoaPods, node.js, and npm:

        - Install nodejs (includes npm)—[https://nodejs.org](https://nodejs.org)
        - Install CocoaPods, latest version—[https://www.cocoapods.org](https://www.cocoapods.org).
        - Using npm, install forceios. (npm is automatically installed with nodejs).

          ```nolang
          sudo npm install -g forceios
          ```

        - In a Terminal window, use forceios to create an app.

          ```nolang
          forceios create
          ```

    - Semi-Manually

      - : To add Mobile SDK Swift template files, libraries, and settings to an Xcode template project without using forceios and its third-party dependencies, see [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md), option 1.

    - Fully Manually

      - : To manually recode an Xcode Swift template project as a Mobile SDK project, without using forceios and its third-party dependencies, see [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md), option 2.

**note:** For help with setup and installation, check out [Set Up Your Mobile SDK Developer Tools](https://trailhead.salesforce.com/content/learn/projects/mobilesdk_setup_dev_tools?trail_id=mobile_sdk_intro) in Trailhead.
