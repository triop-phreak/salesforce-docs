---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b56d816c329226f52132d1330770e4fe4591d553622b83012e3f8f49c576ce68
title: Loyalty Management Mobile SDK for Android Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-classes.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f032d674c06aa4b9ed8e693cadc1fc048b73d19a6357c68e575ed4043aa72a8c
products:
  - Loyalty Management
---

# Loyalty Management Mobile SDK for Android Classes

The Android classes organize the Loyalty Management Mobile SDK’s functionalities and data structures. When developing mobile apps using the SDK, these classes provide components, services, or features with which you can interact.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

-   **[Logger](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-logger.md)**  


    The `Logger` class provides a standardized way to save debug, verbose, info, or error log messages.

-   **[LoyaltyClient](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-forceclient.md)**  


    Create authentication network requests by using the `LoyaltyClient` class. `LoyaltyClient` uses `ForceAuthenticator`, which is an interface that defines the methods to handle access tokens in the Salesforce API. `LoyaltyClient` creates a retrofit instance to invoke Force APIs.

-   **[LoyaltyAPIManager for Android](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-loyaltyapimanager-class.md)**  


    Manage requests related to loyalty program and interactions between the application and the APIs. The `LoyaltyAPIManager` class manages requests related to loyalty programs using the `Force` API and manages authentication by using the instance of ForceAuthenticator that was injected at the time of initialization. Use this class to manage asynchronous requests by using Retrofit and Kotlin coroutines.

-   **[LoyaltyAPIInterface](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-loyaltyapiinterface.md)**  


    The `LoyaltyApiInterface` class defines the interface for creating, formatting, and sending REST requests to the Salesforce service. This class stores REST API call definitions for all Loyalty API.


