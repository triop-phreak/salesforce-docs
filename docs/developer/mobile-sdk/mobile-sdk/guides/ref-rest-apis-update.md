---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6100ab0715f2833519c7b3920b9599d976d78a6887d03bd99a8b0c8dabfe165b
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-update.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9525ec88ca59ba857ea1a523d29cdae904d5b2544339b4ca78f8a63b8a6484c
products:
  - Mobile App
---
# Update

Updates specified fields of the requested record with the given values. Can also prevent the update from occurring if the record has been modified since a given date.

## Parameters

- API version (string, optional)
- Object type (string)
- Object ID (string)
- Fields (map, optional)—Maps fields to be updated to their new values
- “If unmodified since” date (date, optional)—Fulfills the request only if the record hasn’t been modified since the given date

## iOS

- Swift

  - :

    ```swift
    RestClient.shared.requestForUpdate(withObjectType:objectId:fields:)

    RestClient.shared.requestForUpdate(withObjectType:objectId:fields:ifUnmodifiedSince:)
    ```

- Objective-C

  - :

    ```nolang

    - (SFRestRequest *)requestForUpdateWithObjectType:(NSString *)objectType
                                              objectId:(NSString *)objectId
                                                fields:(nullable NSDictionary<NSString*, id> *)fields
                                                apiVersion:(nullable NSString *)apiVersion;

          - (SFRestRequest *)requestForUpdateWithObjectType:(NSString *)objectType
                                              objectId:(NSString *)objectId
                                                fields:(nullable NSDictionary<NSString*, id> *)fields
                                ifUnmodifiedSinceDate:(nullable NSDate *) ifUnmodifiedSinceDate
                                                apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :

    ```kotlin
    fun getRequestForUpdate(apiVersion: String?, objectType: String?,
        objectId: String?, fields: Map<String?, Any?>?): RestRequest

    fun getRequestForUpdate(apiVersion: String?, objectType: String?,
        objectId: String?, fields: Map<String?, Any?>?,
        ifUnmodifiedSinceDate: Date?): RestRequest
    ```

- Java

  - :

    ```java
    public static RestRequest getRequestForUpdate(String apiVersion,
        String objectType, String objectId, Map<String, Object> fields)

    public static RestRequest getRequestForUpdate(String apiVersion,
        String objectType, String objectId, Map<String, Object> fields,
        Date ifUnmodifiedSinceDate)
    ```

## See Also

- [“Update a Record” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_update_fields.htm)
