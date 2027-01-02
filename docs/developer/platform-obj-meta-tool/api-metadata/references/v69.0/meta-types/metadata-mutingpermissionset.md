---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fed80c5ccf37bd4dc64a46ee2324c6f447c9ad0b9911c6a5a8575c95350dadb
title: MutingPermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mutingpermissionset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mutingpermissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad9e70dc96fdff633a388edb2458cd83543a1c3e93206cdba896e19825880ff4
products:
  - Salesforce Platform
---
# MutingPermissionSet

Represents a set of disabled permissions and is used in conjunction with [PermissionSetGroup](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-permissionsetgroup.md).

## Parent Type

This type extends [PermissionSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-permissionset.md) and inherits its fields.

## File Suffix and Directory Location

Muting permission sets are stored in the `mutingpermissionsets` directory. The file name matches the muting permission set API name and the extension is `.mutingpermissionset`. For example, a `mutingpermissionsets` with the name `Finance_Mgmt_MutingPermSet` is stored in `mutingpermissionsets/Finance_Mgmt_MutingPermSet.mutingpermissionset`.

## Version

This object is available in API version 46.0 and later.

## Special Access Rules

As of Summer ’20 and later, only users who have one of these permissions can access this type:

- View Setup and Configuration
- Manage Session Permission Set Activations
- Assign Permission Sets
- Manage Profiles and Permission Sets

To view the following settings, assignments, and permissions for standard and custom objects in a specified muting permission set, the View Setup and Configuration permission is required.

- Client settings
- Field permissions
- Layout assignments
- Object permissions
- Permission dependencies
- Permission set tab settings
- Permission set group components
- Record types

## Fields

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the muting permission set.

## Declarative Metadata Sample Definition

The following example deploys a MutingPermissionSet used in a Permission Set Group intended for users submitting job applications for a custom application. The muting permission set has administrative permissions enabled to ensure that they’re muted in the Permission Set Group.

```
<?xml version="1.0" encoding="UTF-8"?>
<MutingPermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Job Apps User Muted</label>
    <description>Mutes any administrative tasks for the Job Apps user</description>
    <hasActivationRequired>false</hasActivationRequired>
    <license>Salesforce</license>
    <applicationVisibilities>
        <application>JobApps__Approval</application>
        <visible>true</visible>
    </applicationVisibilities>
    <classAccesses>
        <apexClass>ApprovalUtility</apexClass>
        <enabled>true</enabled>
    </classAccesses>
    <customPermissions>
        <enabled>true</enabled>
        <name>JobAppApprover</name>
    </customPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Job_Request__c.Salary__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <objectPermissions>
        <allowCreate>true</allowCreate>
        <allowDelete>true</allowDelete>
        <allowEdit>true</allowEdit>
        <allowRead>true</allowRead>
        <customizeSetup>true</customizeSetup>
        <deleteSetup>true</deleteSetup>
        <modifyAllRecords>true</modifyAllRecords>
        <object>Approval_Confirmation__c</object>
        <viewAllRecords>true</viewAllRecords>
        <viewSetup>true</viewSetup>
    </objectPermissions>
    <pageAccesses>
        <apexPage>Job_Approval_Web_Form</apexPage>
        <enabled>true</enabled>
    </pageAccesses>
    <recordTypeVisibilities>
        <recordType>Approval_Confirmation__c.DevManager</recordType>
        <visible>true</visible>
    </recordTypeVisibilities>
    <tabSettings>
        <tab>Approval_Confirmation__c</tab>
        <visibility>Visible</visibility>
    </tabSettings>
</MutingPermissionSet>
```

The following is an example package.xml manifest used to retrieve the MutingPermissionSet metadata for an organization.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Job_Apps_User</members>
        <name>PermissionSetGroup</name>
    </types>
    <types>
        <members>Job_Apps_User_Muted</members>
        <name>MutingPermissionSet</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

