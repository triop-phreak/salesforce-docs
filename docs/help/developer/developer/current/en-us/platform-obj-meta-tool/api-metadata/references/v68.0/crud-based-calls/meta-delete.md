---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 561dd286fda4dd2acb8f68e733c614383ef70612acda68592f99fd228488af76
title: delete()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/crud-based-calls/meta-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7718c62e200a2250880206e7ceb4ff1e984cc0dc24f4ca0f9b4c594d3f3dd7c
products:
  - Salesforce Platform
---

# `delete()`

Deprecated. Deletes one or more components from your organization asynchronously. This call is removed as of API version 31.0 and is available in earlier versions only. Use `deleteMetadata()` instead.

You can use this call to delete any of the objects that extend [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm). For more details, see [Metadata Components and Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md).

## Syntax



```nolang
 AsyncResult[] = metadataConnection.delete(Metadata[] metadata);
```

## Usage

Use this call to delete one or more components from your organization.

## Version

This call is available in API version 30.0 and earlier only. This call isn’t available in API version 31.0 and later. Use [deleteMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-deletemetadata.md) instead.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Rules and Guidelines

When deleting components, consider the following rules and guidelines:

- Your client application must be logged in with sufficient access rights to delete individual components within the specified component. For more information, see [Factors that Affect Data Access](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/obj_ref_data_access.htm) in the _Salesforce Object Reference_.
- In addition, sometimes you also need permission to access this component’s parent component.
- To ensure referential integrity, this call supports cascading deletions. If you delete a parent component, you delete its children automatically, as long as each child component can be deleted.

## Basic Steps for Deleting Metadata Components

Use the following process to delete metadata components:

1.  Determine the [fullName](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm#meta_fullname) of each component you want to delete. See [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) for more details on the [fullName](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm#meta_fullname) field. You can only delete components of the same type in a single call.
2.  Invoke the `delete()` call, passing in the array of metadata components with [fullName](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm#meta_fullname) specified.
3.  An [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object is returned for each component you try to delete, and is updated with status information as the operation moves from a queue to completed or error state. Call [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) in a loop until the status values in [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) indicate that all the delete operations are completed. Start with a wait time of 1 second between iterations of [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) calls, and double the wait time each time you make a subsequent call.

## Sample Code—Java



```java
public void deleteCustomObject() {
  try {
    CustomObject co = new CustomObject();
    co.setFullName("MyCustomObject__c");
    AsyncResult[] ars = metadataConnection.create(new Metadata[]
       {co});
    AsyncResult asyncResult = ars[0];
    long waitTimeMilliSecs = 1000;
    while (!asyncResult.isDone()) {
      Thread.sleep(waitTimeMilliSecs);
      // double the wait time for the next iteration
      waitTimeMilliSecs *= 2;
      asyncResult = mdConnection.checkStatus(
        new String[] {asyncResult.getId()})[0];
      System.out.println("Status is: " + asyncResult.getState());
    }
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  } catch (InterruptedException ie) {
    ie.printStackTrace();
  }
}

```

## Arguments

### metadata

- **Type**: [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm)[]
- **Description**: Array of one or more metadata components. Only set the [fullName](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm#meta_fullname) field in the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) object.

  Limit: 10.

  You must submit arrays of only one type of component. For example, you could submit an array of 10 custom objects or 10 profiles, but not a mix of both types.

## Response

[AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md)[]
