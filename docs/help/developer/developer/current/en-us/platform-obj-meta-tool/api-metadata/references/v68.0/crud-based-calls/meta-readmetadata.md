---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 721a82b5ed6c716c7e7b173a8251cc5e78b40f396ec0f84ad723e6d81ae37592
title: readMetadata()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/crud-based-calls/meta-readmetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-readmetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f806c6e1b549b58314108ee8d56f4c85d525ea5ed76c611e52c0aeb184bce3e
products:
  - Salesforce Platform
---

# `readMetadata()`

Returns one or more metadata components from your organization synchronously.

## Syntax



```java
ReadResult = metadataConnection.readMetadata(string metadataType, string[] fullNames);
```

## Usage

Use the `readMetadata()` call to retrieve any component that extends [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm). All components must be of the same type in the same call. For more details, see [Metadata Components and Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md).

This call executes synchronously, which means that the call returns only when the operation completes.

## Version

Available in API version 30.0 and later.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Basic Steps for Reading Metadata Components

Use the following process to read metadata components:

1.  Determine the metadata type of the components you want to read and the [`fullName`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm#meta_fullname) of each component to read.

    The full names must match one or more full names returned by the `listMetadata()` call, which includes namespace prefixes. If you obtain the `fullName` from a package manifest file, and the component has a namespace prefix, prepend the namespace prefix to the `fullName`. Use this syntax: `NAMESPACE_PREFIX__COMPONENT_NAME`. For example, for the custom object component `MyCustomObject__c` and the namespace `MyNS`, the `fullName` is `MyNS__MyCustomObject__c`. For more information about the [`fullName`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm#meta_fullname) field, see [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm).

    You can read only components of the same type in a single call.

2.  Invoke the `readMetadata()` call. For the first argument, pass in the name of the metadata type. The metadata type must match one of the values returned by the `describeMetadata()` call. For the second argument, pass in an array of full names corresponding to the components you wish to get.
3.  A `ReadResult` is returned that contains an array of `Metadata` components. Cast each returned `Metadata` object to the metadata type you specified in the call to get the component’s properties.

## Sample Code—Java



```java
public void readCustomObjectSync() {
    try {
        ReadResult readResult = metadataConnection
                .readMetadata("CustomObject", new String[] {
                        "MyCustomObject1__c", "MyCustomObject2__c" });
        Metadata[] mdInfo = readResult.getRecords();
        System.out.println("Number of component info returned: "
                + mdInfo.length);
        for (Metadata md : mdInfo) {
            if (md != null) {
                CustomObject obj = (CustomObject) md;
                System.out.println("Custom object full name: "
                        + obj.getFullName());
                System.out.println("Label: " + obj.getLabel());
                System.out.println("Number of custom fields: "
                        + obj.getFields().length);
                System.out.println("Sharing model: "
                        + obj.getSharingModel());
            } else {
                System.out.println("Empty metadata.");
            }
        }
    } catch (ConnectionException ce) {
        ce.printStackTrace();
    }
}
```

## Arguments

### metadataType

- **Type**: string
- **Description**: The metadata type of the components to read.

### fullNames

- **Type**: string[]
- **Description**: Array of full names of the components to read.

  Limit: 10. (For [CustomMetadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_custommetadata.htm) and [CustomApplication](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customapplication.htm) only, the limit is 200.)

  You must submit arrays of only one type of component. For example, you can submit an array of 10 custom objects or 10 profiles, but not a mix of both types.

## Response

[ReadResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-readresult.md)
