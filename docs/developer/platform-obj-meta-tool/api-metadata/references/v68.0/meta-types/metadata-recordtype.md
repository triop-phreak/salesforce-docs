---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da9d9390096944fe3caca9466bc3008cc3255ac031048e827931bf95c344f083
title: RecordType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-recordtype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02e453837d00c6245c5042e2775b0e738fb22d79df39d2bf6441e572b625b60b
products:
  - Salesforce Platform
---
# RecordType

Represents the metadata associated with a record type. Record types let you offer different business processes, picklist values, and page layouts to different users. Use this metadata type to create, update, or delete record type definitions for a custom object.

For more information, see Tailor Busines Processes to Different Record Types Users in Salesforce Help. 

**important:** Don’t use record types as an access control mechanism. Profile assignment governs create and edit access for an object but doesn’t govern read access. For example, a user assigned to a profile that isn't enabled for a particular record type can't create records with that record type, but can access records associated with that record type.

Users with access to an object can read all record type information for that object. We strongly recommend against storing sensitive information in the record type description, name, or label. Instead, store sensitive information in a separate object or fields to which you’ve applied appropriate access controls.

**note:** Retrieving a component of this metadata type in a project makes the component appear in any Profile and PermissionSet components that are retrieved in the same package.

**note:** Metadata API doesn’t retrieve custom picklist values on person account record types, if the picklist exists on a contact. In this case, Metadata API retrieves standard picklist values only.

**note:** Metadata API doesn't retrieve specific picklist fields that are associated with a record type.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Record types are available in API version 12.0 and later.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the record type is active.

### businessProcess

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The name of the business process associated with the record type, specified as the bare process name. (For example, Bulk Orders), not object-qualified. As the record type is already defined within the object, don't prefix the object name (Opportunity. Bulk Orders). This field is required in record types for lead, opportunity, solution, and case, and not allowed otherwise. See [BusinessProcess](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocess.md).

### compactLayoutAssignment

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Represents the compact layout that is assigned to the record type.

### description

- **Type:** string
- **Required:** No
- **Description:** Record type description. Maximum of 255 characters.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Record type name. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. If this field contained characters before version 14.0 that are no longer allowed, the characters were stripped out of this field, and the previous value of the field was saved in the `label` field.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

This value can't be `null`.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Descriptive label for the record type. The list of characters allowed in the `fullName` field has been reduced for versions 14.0 and later. This field contains the value contained in the `fullName` field before version 14.0.

### picklistValues

- **Type:** [RecordTypePicklistValue[]](#recordtypepicklistvalue-type)
- **Required:** No
- **Description:** Represents a set of values for a picklist.

## PicklistValue Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### allowEmail

- **Type:** boolean
- **Required:** No

#### closed

- **Type:** boolean
- **Required:** No

#### color

- **Type:** string
- **Required:** No

#### controllingFieldValues

- **Type:** string[]
- **Required:** No

#### converted

- **Type:** boolean
- **Required:** No

#### cssExposed

- **Type:** boolean
- **Required:** No

#### default

- **Type:** boolean
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### forecastCategory

- **Type:** ForecastCategories (enumeration of type string)
- **Required:** No

#### highPriority

- **Type:** boolean
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### probability

- **Type:** int
- **Required:** No

#### reverseRole

- **Type:** string
- **Required:** No

#### reviewed

- **Type:** boolean
- **Required:** No

#### won

- **Type:** boolean
- **Required:** No

## RecordTypePicklistValue Type

RecordTypePicklistValue represents the combination of picklists and valid values that define a record type:

### Fields

#### picklist

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the picklist.

#### values

- **Type:** [PicklistValue[]](#picklistvalue-type)
- **Required:** No
- **Description:** One or more of the picklist values in the picklist. Each value defined is available in the record type that contains this component.

## Declarative Metadata Sample Definition

The definition of a record type in a custom object is shown in this code block.

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
. . .
   <recordTypes>
        <fullName>My_First_Recordtype</fullName>
    </recordTypes>
 . . .
</CustomObject>
```

## Java Sample

The following sample uses two record types. For the complete sample that includes profiles and picklists, see [Profile](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profile.md).

```
public void recordTypeSample() {
 try {
 // Employees and managers have different access
 // to the state of the expense sheet
 RecordType edit = new RecordType();
 edit.setFullName("ExpenseReport__c.Edit");
 edit.setLabel("ExpenseReport__c.Label");
 PicklistValue unsubmitted = new PicklistValue();
 unsubmitted.setFullName("Unsubmitted");
 PicklistValue submitted = new PicklistValue();
 submitted.setFullName("Submitted");
 RecordTypePicklistValue editStatuses = 
 new RecordTypePicklistValue();
 editStatuses.setPicklist("ExpenseStatus__c");
 editStatuses.setValues(
 new PicklistValue[] {unsubmitted, submitted});
 edit.setPicklistValues(
 new RecordTypePicklistValue[] {editStatuses});
 AsyncResult[] arsEdit =
 metadataConnection.create(new Metadata[] {edit});
 
 RecordType approve = new RecordType();
 approve.setFullName("ExpenseReport__c.Approve");
 PicklistValue approved = new PicklistValue();
 approved.setFullName("Approved");
 PicklistValue rejected = new PicklistValue();
 rejected.setFullName("Rejected");
 RecordTypePicklistValue approveStatuses = 
 new RecordTypePicklistValue();
 approveStatuses.setPicklist("ExpenseStatus__c");
 approveStatuses.setValues(
 new PicklistValue[] {approved, rejected});
 approve.setPicklistValues(
 new RecordTypePicklistValue[] {approveStatuses});
 AsyncResult[] arsApprove =
 metadataConnection.create(new Metadata[] {approve});
 } catch (ConnectionException ce) {
 ce.printStackTrace();
 }
}
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

