---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 715c8ced13d196e73c7b4354d37c81ed53899d8336502fd6445b0b299612df4b
title: Import SDK into iOS Swift Projects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-import.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-import.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc997bfee9767b8e761f8bebfa153b9b6e8bcb1804a221d127eb56a5102bde3a
products:
  - Loyalty Management
---

# Import SDK into iOS Swift Projects

After you clone the mobile SDK for iOS repository, import Loyalty Management Mobile SDK in Xcode to automatically download and manage external dependencies.

| Required Editions                                               |
| --------------------------------------------------------------- |
| Available in: all editions that have Loyalty Management enabled |

1.  Open your existing app project in Xcode or create an app project.

2.  With your app project open in Xcode, select **File** | **Swift Packages** | **Add Package Dependency**.

3.  Enter the repository URL: `https://github.com/salesforce-misc/LoyaltyMobileSDK-iOS`

4.  Select a version, and click **Add Package** and on the confirmation window, click **Add Package**.

5.  To import the LoyaltyMobileSDK module into your Swift file, open the swift file where you want to save LoyaltyMobileSDK, and to the first line of code, add `import LoyaltyMobileSDK`.

6.  Press Enter or return.

You can now use the classes and structures in the LoyaltyMobileSDK module and API references to manage the features in your application.

- **[Create an App Project in Xcode](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-newxcode-proj.md)**


    If you don’t have an existing app project in Xcode, create an app project to import the Loyalty Management Mobile SDK for iOS.

**See Also**

- [Create an App Project in Xcode](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-newxcode-proj.md)
