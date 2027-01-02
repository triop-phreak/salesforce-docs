---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e5afaecdd3341fc596621590e53f369d9428d8bf7f3f408ecc955f3e9e12fef
title: Using Salesforce REST APIs with Mobile SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-native-rest-apis.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-rest-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aae4d8c49abb58266999ca90a73649ade7cdf60ed8a7f5ad9be4a3104fdd05e7
products:
  - Mobile App
---
# Using Salesforce REST APIs with Mobile SDK

The Salesforce API provides services for accessing Salesforce objects through REST endpoints. Mobile SDK supports these services by providing REST classes that

- Implement factory methods that create REST request objects for you.
- Send authenticated requests, based on your configuration, to Salesforce.
- Intercept the server’s response and return it to your app as a Swift or Objective-C object.

In Mobile SDK for iOS, all REST requests are performed asynchronously. Responses for successful REST requests arrive in your app as `Array` or `Dictionary` objects. If a request fails, the response contains an `Error` object.

## See Also

- [Supported REST Services](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-supported.md)
- For an overview of all Salesforce APIs, see _[Which API Do I Use?](https://help.salesforce.com/articleView?id=integrate_what_is_api.htm)_ in Salesforce Help.
- For information on Salesforce API request and response formats, see _[REST API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/)_.
