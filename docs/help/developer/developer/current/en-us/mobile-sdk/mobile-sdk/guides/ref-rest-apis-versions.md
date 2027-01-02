---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 947e35586128fb71b334fc3b1913a8b97aec71ee966d8673bf86fcd5c074c3f7
title: Versions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-versions.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0816657c2fa4d354c50f1af4d409351b430a9d00025af003defb3071ef6241e
products:
  - Mobile App
---
# Versions

Gets summary information about each Salesforce API version currently available.

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForVersions()
    ```

- Objective-C

  - :

    ```nolang

    - (SFRestRequest *)requestForVersions;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    val requestForVersions: RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForVersions()
    ```

## See Also

- [“Versions” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_versions.htm)
