---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b29a2a9b4fbd1bb2af2c91a27a52fcc516c33c5a8c922adb8588dc80222ae9fb
title: renameMetadata()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/crud-based-calls/meta-renamemetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-renamemetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8769c5d475f7f27e89f93037b95d41215d0afb93b128ee2e5730219ec9854677
products:
  - Salesforce Platform
---

# `renameMetadata()`

Renames a metadata component in your organization synchronously.

## Syntax



```java
SaveResult = metadataConnection.renameMetadata(string metadataType, String oldFullname, String newFullname);
```

## Usage

Use the `renameMetadata()` call to rename one metadata component in your organization. This call executes synchronously, meaning the call returns only when the operation completes.

You can use this call to rename any of the objects that extend [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm). For more details, see [Metadata Components and Types](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md).

## Version

Available in API version 30.0 and later.

## Permissions

Your client application must be logged in with the Modify Metadata Through Metadata API Functions or Modify All Data permission.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.html) permission. Otherwise, enable the Modify All Data permission.

## Basic Steps for Renaming Metadata Components

Use this process to rename a metadata component.

1.  Determine the metadata type of the component you want to rename, its current full name, and the new full name. See [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) for more details on the fullName field.
2.  Invoke the `renameMetadata()` call. For the first argument, pass in the name of the metadata type. Pass in the old full name as the second argument and the new full name as the last argument.

    A SaveResult object that contains information about whether the operation was successful is returned. If successful, the object contains the name of the renamed component, which is the new name. If it wasn’t successful, the object returns any errors.

## Sample Code—Java



```java
public void renameCustomObjectSync() {
 try {
    SaveResult[] results = metadataConnection.renameMetadata(
        "CustomObject", "MyCustomObject1__c","MyCustomObject1New__c");
    for (SaveResult r : results) {
    	if (r.isSuccess()) {
    		System.out.println("Renamed component: " + r.getName());
    	}
    	else {
    		System.out.println("Errors were encountered while renaming " + r.getName());
    		for(Error e : r.getErrors()) {
    			System.out.println("Error message: " + e.getMessage());
    			System.out.println("Status code: " + e.getStatusCode());
    		}
    	}
    }
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  } catch (InterruptedException ie) {
    ie.printStackTrace();
  }
}
```

## Arguments

### metadataType

- **Type**: string
- **Description**: The metadata type of the components to rename.

### oldFullName

- **Type**: string
- **Description**: The current component full name.

### newFullName

- **Type**: string
- **Description**: The full name of the new component.

## Response

[SaveResult](https://developer.salesforce.com/docs/platform/api-metadata/references/result-objects/meta-saveresult.md)
