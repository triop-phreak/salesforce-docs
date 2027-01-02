---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12e472b3f275bd3e35461d27e65794da97599500296327df50fbd289904638a8
title: ProfileSearchLayouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-profilesearchlayouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profilesearchlayouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfa120759a0eb55ca2597055594844f6007ddd7f7455a5fe0b112d58e86c4a45
products:
  - Salesforce Platform
---
# ProfileSearchLayouts

Represents a user profile’s search results layouts for an object. `ProfileSearchLayouts` are similar to `SearchLayouts`. However, with profile-specific layouts, each user profile can have a different search results layout for an object.

## File Suffix and Directory Location

Profile search layouts are defined as part of a standard or custom object. `SearchLayout` is the default search results layout used when no layout is specified for a user profile. For more information, see [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md).

## Version

Profile search layouts for custom objects are available in API version 48.0 and later.

## Fields

### fields

- **Type:** string[]
- **Required:** No
- **Description:** The list of fields displayed in search results for the object and for the users that have the profile `Profile Name`. The `name` field is required and is always displayed as the first column header, so it isn’t included in this list. All additional fields are included. The field name relative to the object name, for `exampleMyCustomField__c`, is specified for each custom field.

### profileName

- **Type:** string
- **Required:** No
- **Description:** The name of the profile associated with a customized search results layout. The profile name can be a standard Salesforce profile or custom profile defined in your org.

## Declarative Metadata Sample Definition

The following shows a sample definition of profile-specific search layouts in an object.

**note:** To deploy a profile-specific search results layout, the profile must be defined in the destination org and if it's for a custom object, you must enable search for that custom object. If the profile-specific search results layout is for a custom object, the custom object's tab must exist in the destination org or must be included with the deployment.

```
<?xml version="1.0" encoding="UTF-8"?>
                <CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
                . . .
                <profileSearchLayouts>
                <fields>ACCOUNT.NAME</fields>
                <fields>ACCOUNT.SITE</fields>
                <fields>ACCOUNT.PHONE1</fields>
                <fields>CORE.USERS.ALIAS</fields>
                <fields>ACCOUNT.ADDRESS2_CITY</fields>
                <profileName>System Administrator</profileName>
                </profileSearchLayouts>
                <profileSearchLayouts>
                <fields>ACCOUNT.NAME</fields>
                <fields>ACCOUNT.SITE</fields>
                <profileName>WDC Only User</profileName>
                </profileSearchLayouts>
                . . .
                </CustomObject>
```

