---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32105f77666be184f69eba803ce6d04032e685f9aa39fe239a1d7675148340ba
title: listMetadata()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/utility-calls/meta-listmetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-listmetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 733713ad41c249323d669b658d65b2c208e7a41cc35d66ee492b194b07f3cffd
products:
  - Salesforce Platform
---

# `listMetadata()`

This call retrieves property information about metadata components in your organization. Data is returned for the components that match the criteria specified in the queries parameter. The queries array can contain up to three `ListMetadataQuery` queries for each call. This call supports every metadata type: both top-level, such as CustomObject and ApexClass, and child types, such as CustomField and RecordType.

## Syntax



```java
FileProperties[] = metadataConnection.listMetadata(ListMetadataQuery[] queries, double asOfVersion);
```

## Usage

This call is useful when you want to identify individual components in `package.xml` for a [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md) call or if you want a high-level view of particular metadata types in your organization. For example, you can use this call to return a list of names of all the [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md) or [Layout](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_layouts.htm) components in your organization. You can use this information to make a subsequent [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md) call to return a subset of these components. For more information about working with `package.xml`, see [Declarative (File-Based) Metadata API Calls](https://developer.salesforce.com/docs/platform/api-metadata/guide/file-based.html).

This call is synchronous, so the results are returned in one call. This call differs from asynchronous calls, such as [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.md), where at least one subsequent call is required to get the results.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Sample Code—Java

This sample code lists information about your custom objects. The code assumes that the SOAP binding has already been established.



```java
public void listMetadata() {
  try {
    ListMetadataQuery query = new ListMetadataQuery();
    query.setType("CustomObject");
    //query.setFolder(null);
    double asOfVersion = 68.0;
    // Assuming that the SOAP binding has already been established.
    FileProperties[] lmr = metadataConnection.listMetadata(
        new ListMetadataQuery[] {query}, asOfVersion);
    if (lmr != null) {
      for (FileProperties n : lmr) {
        System.out.println("Component fullName: " + n.getFullName());
        System.out.println("Component type: " + n.getType());
      }
    }
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}

```

## Arguments

### queries

- **Type**: [ListMetadataQuery](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-listmetadataquery.md)[]
- **Description**: A list of objects that specify which components you’re interested in.

### asOfVersion

- **Type**: double
- **Description**: The API version for the metadata listing request. If you don't specify a value in this field, it defaults to the API version specified when you logged in. This field allows you to override the default and set another API version. For example, you can list the metadata for a metadata type that was added in a later version than the API version specified when you logged in. This field is available in API version 18.0 and later.

## Response

[FileProperties](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-retrieveresult.md#fileproperties)
