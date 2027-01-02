---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71ad00baf067e04d3e72cfe78eb9a4254c6c817d547bb9260c67e0562c7b6e81
title: SearchLayouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-searchlayouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-searchlayouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99dc1462215aeeff9aea823617c6abe008764ea76704819ed7d8bd4cfdb5ab19
products:
  - Salesforce Platform
---
# SearchLayouts

Represents the metadata associated with the search layouts for an object. You can customize which fields to display for users in search results, search filter fields, lookup dialogs, and recent record lists on tab home pages. You can access SearchLayouts only by accessing its encompassing CustomObject.

For more information, see [Customize Layouts for Search Results](https://help.salesforce.com/articleView?id=ai.customizing_search_layouts.htm&type=5) and [Customize Search Layouts for Custom Objects](https://help.salesforce.com/articleView?id=ai.customizing_search_layouts.htm&type=5) in Salesforce Help.

## Version

Search layouts for custom objects are available in API version 14.0 and later. The ability to modify search layouts for standard objects (except events and tasks) is available in API version 27.0 and later.

## Fields

### customTabListAdditionalFields

- **Type:** string[]
- **Required:** No
- **Description:** The list of fields displayed in the Recent `Object Name` list view for an object.

### excludedStandardButtons

- **Type:** string[]
- **Required:** No
- **Description:** The list of standard buttons excluded from the search layout.

### listViewButtons

- **Type:** string[]
- **Required:** No
- **Description:** The list of buttons available in list views for an object.

This field is equivalent to the Buttons Displayed value in the `Object Name List View` in the related list of the object detail page in the UI.

### lookupDialogsAdditionalFields

- **Type:** string[]
- **Required:** No
- **Description:** The list of fields displayed in a lookup dialog for the object.

Salesforce objects often include one or more lookup fields that allow users to associate two records together in a relationship. For example, a contact record includes an `Account` lookup field that represents the relationship between the contact and the organization with which the contact is associated. A lookup search dialog helps you search for the record associated with the one being edited. Lookup filter fields allow you to filter your lookup search by a customized list of fields in the object.

This field is equivalent to the `Lookup Dialogs` related list on the object detail page in the UI.

### lookupFilterFields

- **Type:** string[]
- **Required:** No
- **Description:** The list of fields that can be used to filter enhanced lookups for an object. Enhanced lookups are optionally enabled by your administrator.

This field is equivalent to the `Lookup Filter Fields` related list on the object detail page in the application user interface.

### lookupPhoneDialogsAdditionalFields

- **Type:** string[]
- **Required:** No
- **Description:** The list of phone-related fields displayed in a lookup dialog for the object.

This list enables integration of the fields with a softphone dial pad.

This field is equivalent to the `Lookup Phone Dialogs` related list on the object detail page in the application user interface.

### massQuickActions

- **Type:** string[]
- **Required:** No
- **Description:** The list of actions that you can use to perform mass quick action on records. Use this field to add an existing create or update action.

You can perform mass quick actions on custom objects and all standard objects that support quick actions and have a search layout in Lightning Experience. This includes but isn’t limited to cases, leads, accounts, campaigns, contacts, opportunities, and work orders.

### searchFilterFields

- **Type:** string[]
- **Required:** No
- **Description:** The list of fields that can be used to filter a search for the object.

This field is equivalent to the `Search Filter Fields` related list on the object detail page in the application user interface.

### searchResultsAdditionalFields

- **Type:** string[]
- **Required:** No
- **Description:** The list of fields displayed in a search result for the object.

This field is equivalent to the `Search Results` related list on the object detail page in the application user interface.

### searchResultsCustomButtons

- **Type:** string[]
- **Required:** No
- **Description:** The list of custom buttons available in a search result for the object. The actions associated with the buttons can be applied to any of the records returned in the search result.

## Declarative Metadata Sample Definition

A sample definition of object’s search layout is shown..

```
<?xml version="1.0" encoding="UTF-8"?>
                <CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
                . . .
                <searchLayouts>
                <listViewButtons>New</listViewButtons>
                <listViewButtons>Accept</listViewButtons>
                <listViewButtons>ChangeOwner</listViewButtons>
                <lookupDialogsAdditionalFields>firstQuote__c</lookupDialogsAdditionalFields>
                <lookupDialogsAdditionalFields>finalQuote__c</lookupDialogsAdditionalFields>
                <massQuickActions>Create_MQA_Contact</massQuickActions>
                <searchResultsAdditionalFields>CREATEDBY_USER</searchResultsAdditionalFields>
                </searchLayouts>
                . . .
                </CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

