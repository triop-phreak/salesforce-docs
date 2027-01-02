---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bca4a04ecab2987ccb099106e4a16816081377b30c96c2189ad0c21acdc33ec
title: Gamification Mobile SDK iOS Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/ios/gamification-sdk-ios-classes-parent.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-sdk-ios-classes-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e66401942928347fccbc9b58e1fd7b9d972e7ed7abc46735ee7a4f30e886178
products:
  - Loyalty Management
---

# Gamification Mobile SDK iOS Classes

The iOS classes organize the Gamification Mobile SDK’s functionalities and data structures. When developing mobile apps using the SDK, these classes provide components, services, or features with which you can interact.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

-   **[APIManager](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-apimanager-class.md)**  


    The `APIManager` class manages requests related to gamification, and invokes the gamification REST APIs. Use this class to interact with the Salesforce gamification APIs and retrieve member games, and game rewards.

-   **[GamificationForceClient](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-gamificationforceclient-class.md)**  


    The `GamificationForceClient` class handles network requests using the `GamificationForceAuthenticator` protocol.

-   **[GamificationForceAuthenticator](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-gamificationforceauthenticator-interface.md)**  


    The `GamificationForceAuthenticator` protocol defines the necessary methods for handling access tokens in the Salesforce API.


