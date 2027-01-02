---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 742d141e2d8c640ca23c50a92861d7e91470a0fa8dbf0ea730d8156ac80a25f3
title: update()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/crud-based-calls/meta-update.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9a0a823fb1ef41ed69a7c4a73b0ba74526991eecc5955e828e22419df30b55e
products:
  - Salesforce Platform
---

# `update()`

Deprecated. Updates one or more components in your organization asynchronously. This call is removed as of API version 31.0 and is available in earlier versions only. Use `updateMetadata()` or `renameMetadata()` instead.

This call can be used to update any of the objects that extend [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm). For more details, see [Metadata Components and Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md).

## Syntax



```nolang
 AsyncResult[] = metadataConnection.update(UpdateMetadata[] metadata);
```

## Usage

Use this call to update one or more components. This call is analogous to the `ALTER TABLE` statement in SQL.

## Version

This call is available in API version 30.0 and earlier only. This call isn’t available in API version 31.0 and later. Use [updateMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-updatemetadata.md) instead to update metadata components or [renameMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-renamemetadata.md) to rename a metadata component.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Required Fields

You must supply values for all the required fields in the component.

## Valid Field Values

You must supply values that are valid for the field’s data type, such as integers for integer fields (not alphabetic characters). In your client application, follow the data formatting rules specified for your programming language and development tool. (Your development tool handles the appropriate mapping of data types in SOAP messages).

## String Values

When storing values in string fields, the API trims any leading and trailing white space. For example, if the value of a label field is entered as `"MyObject "`, the value is stored in the database as `"MyObject"`.

## Basic Steps for Updating Metadata Components

Use this process to update metadata components:

1.  Create an array of `UpdateMetadata` components, and populate it with the components you want to update. All components must be of the same type.
2.  Invoke the `update()` call, passing in the array of metadata components to update.
3.  An [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) object is returned for each component you try to update, and is updated with status information as the operation moves from a queue to completed or error state. In a loop, call [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) until the status values in [AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md) indicate that all the update operations are completed. Start with a wait time of 1 second between iterations of [checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md) calls, and double the wait time each time you make a subsequent call.

## Sample Code—Java



```java
public void updateCustomObject() {
  try {
    CustomObject co = new CustomObject();
    String name = "MyCustomObject";
    co.setFullName(name + "__c");
    co.setDeploymentStatus(DeploymentStatus.Deployed);
    co.setDescription("Created by the Metadata API");
    co.setEnableActivities(true);
    co.setLabel(name + " Object");
    co.setPluralLabel(co.getLabel() + "s");
    co.setSharingModel(SharingModel.ReadWrite);

    CustomField nf = new CustomField();
    nf.setType(FieldType.Text);
    nf.setLabel(co.getFullName() + " Name");

    co.setNameField(nf);

    UpdateMetadata updateMetadata = new UpdateMetadata();
    updateMetadata.setMetadata(co);
    updateMetadata.setCurrentName("TheCurrentName");

    AsyncResult[] ars = metadataConnection.update(new UpdateMetadata[]
        { updateMetadata });
    AsyncResult asyncResult = ars[0];
    // set initial wait time to one second in milliseconds
    long waitTimeMilliSecs = 1000;
    while (!asyncResult.isDone()) {
      Thread.sleep(waitTimeMilliSecs);
      // double the wait time for the next iteration
      waitTimeMilliSecs *= 2;
      asyncResult = metadataConnection.checkStatus(
        new String[] {asyncResult.getId()})[0];
      System.out.println("Status is: " + asyncResult.getState());
    }

    if (asyncResult.getState() != AsyncRequestState.Completed) {
      System.out.println(asyncResult.getStatusCode() + " msg: " +
          asyncResult.getMessage());
    }
  } catch (InterruptedException ie) {
    ie.printStackTrace();
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}
```

## Arguments

### metadata

- **Type**: [UpdateMetadata](#updatemetadata)[]
- **Description**: Array of one or more [UpdateMetadata](#updatemetadata) data structures that represent the components you wish to update. Limit: 10.

  You must submit arrays of only one type of component. For example, you could submit an array of 10 custom objects or 10 profiles, but not a mix of both types.

## UpdateMetadata

One or more UpdateMetadata objects are defined in the metadata[ argument. This object can be used to update any of the objects that extend ](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm). For more details, see [Metadata Components and Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md). Each UpdateMetadata object has the following fields:

### currentName

- **Field Type**: string
- **Description**: The API name of the component or field before the update. For example, if you wanted to update a [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md) named Foo, the value of this field would be `Foo__c`. This value is supplied because this call can change the name, and the value here provides mapping.

### metadata

- **Field Type**: [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm)
- **Description**: Full specification of the component or field you want to update.

## Response

[AsyncResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-asyncresult.md)[]
