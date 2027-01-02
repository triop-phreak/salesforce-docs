---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb4278d01048aa066e8f66a8ac8cf06f554524c9501661e243fd23df9ea7b286
title: Object Layout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-object-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-object-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8e3f4161f3065a328f57de2e14826709e443f739655d96365ac7769a329f0fd
products:
  - Mobile App
---
# Object Layout

Gets layout metadata for the specified object type and parameters.

## Parameters

- API version (string, optional)
- Object API name (string, required)
- Form factor (string, optional)—“Large” (default), “Medium”, or “Small”
- Layout type (string, optional)—”Full” (default) or “Compact”
- Mode (string, optional)—”View” (default, “Create”, or “Edit”
- Record type ID (string, optional)—The ID of the RecordType object for the new record. If not provided, the default record type is used.

## iOS

- Swift

  - :
    ```nolang
    requestForLayout(withObjectAPIName:formFactor:layoutType:mode:recordTypeId:apiVersion:)
    ```

- Objective-C

  - :

    ```nolang

    - (SFRestRequest *)
    requestForLayoutWithObjectAPIName:(nonnull NSString *)objectAPIName
                           formFactor:(nullable NSString *)formFactor
                           layoutType:(nullable NSString *)layoutType
                                 mode:(nullable NSString *)mode
                         recordTypeId:(nullable NSString *)recordTypeId
                           apiVersion:(nullable NSString *)apiVersion;

    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForObjectLayout(apiVersion: String?, objectAPIName: String?,
        formFactor: String?, layoutType: String?, mode: String?,
        recordTypeId: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForObjectLayout(
        String apiVersion, String objectAPIName, String formFactor,
        String layoutType, String mode, String recordTypeId)
    ```

## See Also

- [“Get Record Layout Metadata” in _User Interface API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_record_layout.htm)
