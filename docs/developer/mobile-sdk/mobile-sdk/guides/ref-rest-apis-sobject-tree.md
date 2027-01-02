---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 620c9149c79a3d0648433bdd6e134e361a0566f12f55e2312850b8e1aa22bd52
title: SObject Tree
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-sobject-tree.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-sobject-tree.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2b0238638fbf74ba144571f2988ec35aaa0cbfd62bae49f092f73840817a204
products:
  - Mobile App
---
# SObject Tree

Creates one or more sObject trees with root records of the specified object type.

## Parameters

- API version (string, optional)
- Object type (string)
- Object trees (list or array of sObject tree objects)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.request(forSObjectTree:objectTrees:apiVersion:)
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest*) requestForSObjectTree:(NSString*)objectType
                                 objectTrees:(NSArray<SFSObjectTree*>*)objectTrees
                                  apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    @Throws(JSONException::class)
    fun getRequestForSObjectTree(apiVersion: String?, objectType: String?,
        objectTrees: List<SObjectTree>): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForSObjectTree(String apiVersion, String objectType, List<SObjectTree> objectTrees) throws JSONException
    ```

## See Also

- [“sObject Tree” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobject_tree.htm)
