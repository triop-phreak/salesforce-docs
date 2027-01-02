---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d2a29eb1b5d71918d08a67169a6db45337e0e0e7999b618791ae53510eb3b3
title: Describe Global
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-describe-global.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-describe-global.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c985579d64df832ce5ff6c5f95ff8cd23464229afe8cfe30a3f9c28e16fbd61
products:
  - Mobile App
---
# Describe Global

Returns a list of all available objects in your org and their metadata.

## Parameters

- API version (string)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForDescribeGlobal()
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForDescribeGlobal
        apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForDescribeGlobal(apiVersion: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForDescribeGlobal(String apiVersion)
    ```

## See Also

- [“Describe Global” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_describeGlobal.htm)
