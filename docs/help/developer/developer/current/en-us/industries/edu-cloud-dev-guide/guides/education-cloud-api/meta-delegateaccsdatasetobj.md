---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27662df4db0b49983edeb6d31e7611d8b9d53b9e1a4f92233e405873fdc41b27
title: DelegateAccsDataSetObj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/meta-delegateaccsdatasetobj.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/meta-delegateaccsdatasetobj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57a46a3f54af7b40927b7d7ca713b83ed47be19803bfdd19baae14b6aefde159
products:
  - Education
---

# DelegateAccsDataSetObj

Represents a delegated access data set object configuration.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

DelegateAccsDataSetObj components have the suffix `.delegateAccsDataSetObj` and are stored in the `delegateAccsDataSetObjs` folder.

## Version

DelegateAccsDataSetObj components are available in API version 68.0 and later.

## Fields

`accessLevel`

-   **Type**: DelegateAccsDataSetObjAccessLevel ([enumeration of type string](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm))
-   **Description**: Required. Specifies the level of access that users have to the records.
-   **Possible values**:

    -   `Edit`
    -   `None`
    -   `Read`

`delegateAccessDataSet`

-   **Type**: string
-   **Description**: Required. The delegate access data set that's associated with the delegate access data set item.

`destinationFieldPath`

-   **Type**: string
-   **Description**: Required. The direct or related field path for the destination object field that represents a user account or contact.

`destinationFieldType`

-   **Type**: DelegateAccsDataSetObjFieldType ([enumeration of type string](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm))
-   **Description**: Specifies the type of the destination field.
-   **Possible values**:

    -   `Account`
    -   `Contact`
    -   `User`

`destinationObject`

-   **Type**: string
-   **Description**: Required. The name of the destination object.

`label`

-   **Type**: string
-   **Description**: Required. The name for the delegate access data set object.

## Declarative Metadata Sample Definition

The following is an example of a DelegateAccsDataSetObj component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<DelegateAccsDataSetObj xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Contact Access</label>
    <accessLevel>Read</accessLevel>
    <delegateAccessDataSet>Advisor_Access_Data_Set</delegateAccessDataSet>
    <destinationObject>Contact</destinationObject>
    <destinationFieldPath>AccountId</destinationFieldPath>
    <destinationFieldType>Account</destinationFieldType>
</DelegateAccsDataSetObj>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DelegateAccsDataSetObj</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

