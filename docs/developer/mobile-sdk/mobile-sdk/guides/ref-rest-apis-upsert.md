---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02ec51a10566c71e21afe3f8af69f1a23015cce5971e0014bf7fac10ba85b683
title: Upsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-upsert.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-upsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c61e34e254569f88e5c13b7cf0bff0d02e1130dc02847c104d0cb6476b4c89f1
products:
  - Mobile App
---
# Upsert

Updates or inserts an object from external data.

Salesforce inserts or updates a record depending on whether the external ID currently exists in the external ID field. To force Salesforce to create a new record, set the name of the external ID field to “Id” and the external ID to null.

## Parameters

- API version (string, optional)
- Object type (string)
- External ID field (string)
- External ID (string, optional)
- Fields (map, optional)—Maps each field name to an object containing its value

If fields is null, the upserted record is empty.

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForUpsert(withObjectType:externalIdField:externalId:fields:)
    ```

- Objective-C

  - :
    ```nolang
    - (SFRestRequest *)requestForUpsertWithObjectType:(NSString *)objectType
                                    externalIdField:(NSString *)externalIdField
                                         externalId:(nullable NSString *)externalId
                                              fields:(NSDictionary<NSString*, id> *)fields
                                           apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForUpsert(apiVersion: String?, objectType: String?,
        externalIdField: String?, externalId: String?,
        fields: Map<String?, Any?>?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForUpsert(String apiVersion,
        String objectType, String externalIdField, String externalId,
        Map<String, Object> fields)
    ```

## See Also

- [“Insert or Update (Upsert) a Record Using an External ID” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_upsert.htm)
