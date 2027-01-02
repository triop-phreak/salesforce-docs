---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 559f2c7142c6f20ce561e1d69e713349f7cfd55deeda75ff704acf78bff6bc25
title: PermissionSetTabSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-permissionsettabsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionsettabsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03f387b1f65144d5af5cb4c8fda7ef432a982c0b5be5cdb9a0128cb4b30574de
products:
  - Salesforce Platform
---

# PermissionSetTabSetting

Represents a tab’s settings for a profile or permission set. Use PermissionSetTabSetting for manipulating tab visibility on profiles and permission sets.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- As of Spring ’20 and later, only users with View Setup and Configuration permission can access this object.

## Fields

### Name

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The tab’s API name. For standard tabs, the name is in the form “standard-Account”. For custom tabs, it’s the developer name.

### ParentId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the permission set to which this tab setting belongs. For profile tab settings, `ParentId` is the ID of the permission set owned by the profile.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** MutingPermissionSet, [PermissionSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-permissionset.html)

### Visibility

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The default visibility setting for this tab. Valid values are:

- Default Off
- Default On
- **Possible values:**
  - **DefaultOff** — Default Off
  - **DefaultOn** — Default On

  **note:** There’s no *hidden* value. Instead, a hidden tab is indicated by having no `PermissionSetTabSetting` row in the database.

## Usage

To hide a tab, delete the associated `PermissionSetTabSetting` object. `ParentId` and `Name` fields can’t be updated.

This example creates a tab setting to make the custom object tab named `CustomObject__c` visible for the System Administrator profile.

```
try {
  // Query for the ID of the permission set owned by the System Administrator profile
  String queryString = "SELECT Id FROM PermissionSet
    + WHERE Profile.Name = 'System Administrator'";
  QueryResult queryResult = connection.query(queryString);
  if (queryResult.getSize() > 0) {
    // Construct the tab setting sObject
    PermissionSetTabSetting tabSetting = new PermissionSetTabSetting();
    tabSetting.setParentId(queryResult.getRecords()[0].getId());
    tabSetting.setName("CustomObject__c");
    tabSetting.setVisibility(TabVisibility.DefaultOn);
    SObject[] sObjects = new SObject[] { tabSetting };
    // Create the tab setting
    SaveResult[] saveResults = connection.create(sObjects);
    for (SaveResult saveResult : saveResults) {
      if (saveResult.isSuccess()) {
        System.out.println("Successfully created the tab setting.");
        System.out.println("ID: " + saveResult.getId());
      } else {
        Error error = saveResult.getErrors()[0];
        System.out.println("Failed to create the tab setting.");
        System.out.println("Status code: " + error.getStatusCode());
        System.out.println("Message: " + error.getMessage());
      }
    }
  } else {
    System.out.println("Failed to find the ID of the permission set.");
  }
} catch (ConnectionException ce) {
  ce.printStackTrace();
}
```

This example updates the existing tab setting to make the Account tab available instead of visible for the Standard User profile.

```
try {
  // Query for the ID of the tab setting for the Account tab on the Standard User profile
  String queryString = "SELECT Id FROM PermissionSetTabSetting "
      + "WHERE Parent.Profile.Name = 'Standard User' AND Name = 'standard-Account'";
  QueryResult queryResult = connection.query(queryString);
  if (queryResult.getSize() > 0) {
    // Change the visibility
    PermissionSetTabSetting tabSetting = (PermissionSetTabSetting)queryResult.getRecords()[0];
    tabSetting.setVisibility(TabVisibility.DefaultOff);
    // Update the tab setting
    SObject[] sObjects = new SObject[] { tabSetting };
    SaveResult[] saveResults = connection.update(sObjects);
    for (SaveResult saveResult : saveResults) {
      if (saveResult.isSuccess()) {
        System.out.println("Successfully updated the tab setting.");
        System.out.println("ID: " + saveResult.getId());
      } else {
        Error error = saveResult.getErrors()[0];
        System.out.println("Failed to update the tab setting.");
        System.out.println("Status code: " + error.getStatusCode());
        System.out.println("Message: " + error.getMessage());
      }
    }
  } else {
    System.out.println("Failed to find the ID of the tab setting.");
  }
} catch (ConnectionException ce) {
  ce.printStackTrace();
}
```

The example deletes the existing tab setting to make the Account tab hidden for the Standard User profile.

```
try {
  // Query for the ID of the tab setting for the Account tab on the Standard User profile
  String queryString = "SELECT Id FROM PermissionSetTabSetting "
      + "WHERE Parent.Profile.Name = 'Standard User' AND Name = 'standard-Account'";
  QueryResult queryResult = connection.query(queryString);
  if (queryResult.getSize() > 0) {
    // Delete the tab setting
    String[] ids = new String[] { queryResult.getRecords()[0].getId() };
    DeleteResult[] deleteResults = connection.delete(ids);
    for (DeleteResult deleteResult : deleteResults) {
      if (deleteResult.isSuccess()) {
        System.out.println("Successfully deleted the tab setting.");
        System.out.println("ID: " + deleteResult.getId());
      } else {
        Error error = deleteResult.getErrors()[0];
        System.out.println("Failed to delete the tab setting.");
        System.out.println("Status code: " + error.getStatusCode());
        System.out.println("Message: " + error.getMessage());
      }
    }
  } else {
    System.out.println("Failed to find the ID of the tab setting.");
  }
} catch (ConnectionException ce) {
  ce.printStackTrace();
}
```

