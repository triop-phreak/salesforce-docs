---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 626e979aea53f74bfec886bffd77535e023a1cc83a7a0762165aa687e2d623ca
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b2fa2daafa8ef7bc7353a4fc30d6983fc4afdc22eeb30b81ab6a90f084ceb16
products:
  - Mobile App
---
# Retrieve

Retrieves a single sObject record by object ID.

If you provide a list of fields, Mobile SDK retrieves only those fields. Otherwise, it returns all accessible standard and custom fields.

## Parameters

- API version (string, optional)
- Object type (string)
- Object ID (string)
- Field list (list of strings, optional)

## iOS

In iOS, the fieldList parameter expects a comma-separated list of field names, or nil.

- Swift

  - :
    ```swift
    RestClient.shared.requestForRetrieve(withObjectType:objectId:fieldList:apiVersion:)
    ```

- Objective-C

  - :

    ```nolang

    - (SFRestRequest *)requestForRetrieveWithObjectType:(NSString *)objectType
                                                objectId:(NSString *)objectId
                                              fieldList:(nullable NSString *)fieldList
                                                  apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForRetrieve(apiVersion: String?, objectType: String?,
    objectId: String?, fieldList: List<String>?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForRetrieve(String apiVersion, String objectType, String objectId, List<String> fieldList) throws UnsupportedEncodingException
    ```

## See Also

- For conditions governing field data retrieval, see [“Get Field Values from a Standard Object Record” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_get_field_values.htm)
