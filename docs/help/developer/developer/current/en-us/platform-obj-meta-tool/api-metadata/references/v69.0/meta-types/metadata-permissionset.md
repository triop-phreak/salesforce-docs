---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f6f375df4faae01a5ed09b4866fffa32448b5fe6e14785a1739828ef53de7e9
title: PermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-permissionset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-permissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e25fec352136236bde2c80addeca54c724e11c05dfabdeff80fa96e9fad7a697
products:
  - Salesforce Platform
---
# PermissionSet

Represents a set of permissions that's used to grant more access to one or more users without changing their profile or reassigning profiles. You can use permission sets to grant access but not to deny access.

In API version 40.0 and later, when you retrieve permission set metadata, all content exposed in Metadata API for the permission sets is included. The metadata includes Apex associated with the permission set, CRUD, and so on. Likewise, when you deploy a permission set, you must include all of its metadata to avoid accidentally overwriting the permission set’s contents.

In API version 39.0 and earlier, retrieving or deploying permission set metadata returns only app and system permissions assigned to the permission set. Junction metadata (such as Apex, CRUD) are included only if the metadata for the related component is also included in the package definition.

In API version 29.0 and later, you can retrieve and deploy access settings for these managed components in profiles and permission sets:

For more information, see the Managed Component Access section of [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm) in the Metadata API Developer Guide.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Permission sets are stored in the `permissionsets` directory. The file name matches the permission set API name and the extension is `.permissionset`. For example, a permission set with the name *User_Management_Perms* is stored in `permissionsets/User_Management_Perms.permissionset`.

## Version

Permission sets are available in API version 22.0 and later.

## Special Access Rules

As of Summer ’20 and later, only users who have one of these permissions can access this type:

- View Setup and Configuration
- Manage Session Permission Set Activations
- Assign Permission Sets
- Manage Profiles and Permission Sets

To view the following settings, assignments, and permissions for standard and custom objects in a specified permission set, the View Setup and Configuration permission is required.

- Client settings
- Field permissions
- Layout assignments
- Object permissions
- Permission dependencies
- Permission set tab settings
- Permission set group components
- Record types

## Fields

### agentAccesses

- **Type:** [PermissionSetAgentAccess[]](#permissionsetagentaccess-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates which agents are visible to users assigned to this permission set.

### applicationVisibilities

- **Type:** [PermissionSetApplicationVisibility[]](#permissionsetapplicationvisibility-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates which apps are visible to users assigned to this permission set. In API version 29.0, this field supports custom apps only. In API version 30.0 and later, this field supports both standard and custom apps.

### classAccesses

- **Type:** [PermissionSetApexClassAccess[]](#permissionsetapexclassaccess-type)
- **Required:** No
- **Introduced:** API version 23.0
- **Description:** Indicates which top-level Apex classes have methods that users assigned to this permission set can execute.

### customMetadataTypeAccesses

- **Type:** [PermissionSetCustomMetadataTypeAccess[]](#permissionsetcustommetadatatypeaccess-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates the custom metadata types that are read-accessible to a user assigned to this permission set.

### customPermissions

- **Type:** [PermissionSetCustomPermissions[]](#permissionsetcustompermissions-type)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Indicates which custom permissions are available to users assigned to this permission set.

### customSettingAccesses

- **Type:** [PermissionSetCustomSettingAccess[]](#permissionsetcustomsettingaccess-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates the custom settings that are read-accessible to a user assigned to this permission set.

### description

- **Type:** string
- **Required:** No
- **Description:** The permission set description. Limit: 255 characters.

### emailRoutingAddressAccesses

- **Type:** [PermissionSetEmailRoutingAddressAccess[]](#permissionsetemailroutingaddressaccess-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates the Email Routing Address permissions that are available to users assigned to a permission set.

### externalCredentialPrincipalAccesses

- **Type:** [PermissionSetExternalCredentialPrincipalAccess[]](#permissionsetexternalcredentialprincipalaccess-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates which external credential principals are available to users assigned to this permission set.

### externalDataSourceAccesses

- **Type:** [PermissionSetExternalDataSourceAccess[]](#permissionsetexternaldatasourceaccess-type)
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** Indicates which data sources with identity type of `Per User` are available to users assigned to this permission set.

### fieldPermissions

- **Type:** [PermissionSetFieldPermissions[]](#permissionsetfieldpermissions-type)
- **Required:** No
- **Introduced:** API version 23.0
- **Description:** Indicates which fields are accessible to a user assigned to this permission set, and the kind of access available (readable or editable).

### flowAccesses

- **Type:** [PermissionSetFlowAccess[]](#permissionsetflowaccess-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates which flows can be accessed by a user assigned to this permission set.

### genComputingSummaryDefAccesses

- **Type:** [PermissionSetGenComputingSummaryDefAccess[]](#permissionsetgencomputingsummarydefaccess-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates the enhanced summary access configuration for users assigned through a permission set.

### hasActivationRequired

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 37.0
- **Description:** Indicates whether the permission set requires an associated active session (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The permission set label. Limit: 80 characters.

### license

- **Type:** string
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** The value of `{namespace}.{key}` of the related permission set license or the full name of the related user license associated with this permission set. Use this field instead of `userLicense`, which is deprecated and only available up to API version 37.0.

### objectPermissions

- **Type:** [PermissionSetObjectPermissions[]](#permissionsetobjectpermissions-type)
- **Required:** No
- **Introduced:** API version 23.0
- **Description:** Indicates the objects that are accessible to a user assigned to this permission set, and the kind of access available (create, read, edit, delete, and so on).

### pageAccesses

- **Type:** [PermissionSetApexPageAccess[]](#permissionsetapexpageaccess-type)
- **Required:** No
- **Introduced:** API version 23.0
- **Description:** Indicates which Visualforce pages that users assigned to this permission set can execute.

### recordTypeVisibilities

- **Type:** [PermissionSetRecordTypeVisibility[]](#permissionsetrecordtypevisibility-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates which record types are visible to users assigned to this permission set. This field is never retrieved or deployed for inactive record types.

### servicePresenceStatusAccesses

- **Type:** [PermissionSetServicePresenceStatusAccess[]](#permissionsetservicepresencestatusaccess-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates which Service presence statuses that the user assigned to this profile can execute.

### tabSettings

- **Type:** [PermissionSetTabSetting[]](#permissionsettabsetting-type)
- **Required:** No
- **Introduced:** API version 26.0
- **Description:** Indicates the tab visibility settings for this permission set.

### userLicense

- **Type:** string
- **Required:** No
- **Description:** Deprecated. The user license for the permission set. A user license determines the baseline of features that the user can access. Every user must have exactly one user license. Available up to API version 37.0. In API version 38.0 and later, use `license`.

### userPermissions

- **Type:** [PermissionSetUserPermission[]](#permissionsetuserpermission-type)
- **Required:** No
- **Description:** Specifies an app or system permission (such as “API Enabled”) and whether it's enabled for this permission set. In API version 28.0 and earlier, this field retrieves all user permissions, enabled or disabled. In API version 29.0 and later, this field retrieves only enabled user permissions. In API Version 40.0 and later, if a permission isn’t specified for a deployment, it’s disabled.

## DataspaceScopeAccess Type

DataspaceScopeAccess represents the access that a permission set grants to a data space. `DataspaceScopeAccess` is a child type of `PermissionSet`. It doesn't have its own entry in `package.xml`.

The following combinations of `dataAccessLevel` and `objectAccessLevel` are supported.

| `dataAccessLevel` | `objectAccessLevel` | Use |
| --- | --- | --- |
| `NONE` | `BY_POLICY` | Describe-only, policy-filtered visibility |
| `NONE` | `ALL_IN_DATASPACE` | Describe-only, all-object visibility |
| `CONTROLLED_BY_PARENT` | `ALL_IN_DATASPACE` | Parent-query access only |
| `ALL` | `BY_POLICY` | Full record access, policy-filtered objects (least-privilege full-data) |
| `ALL` | `ALL_IN_DATASPACE` | Full record access, all-object visibility |

The `CONTROLLED_BY_PARENT` and `BY_POLICY` combination isn't supported. The platform normalizes it to `ALL_IN_DATASPACE`.

**note:** - The referenced data space must already exist in the target org.
- Each `dataspaceScopes` entry must have a unique `dataspaceScope` value.
- If you redeploy a permission set with a partial `dataspaceScopes` list, any data space entries omitted from the submitted metadata are removed.
- When `dataAccessLevel` is `CONTROLLED_BY_PARENT`, omit the process-definition view and customize fields.

### Version

Introduced in API version 57.0.

### Fields

#### customizeAllDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set have broad access to customize definitions in the data space (`true`) or not (`false`).

#### customizeActivationDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize activation definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeSegmentationDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize segmentation definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeIdentityResolutionDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize identity resolution definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeDataActionDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize data action definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeCalculatedInsightDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize calculated insight definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeDataShareDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize data share definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeDataApplicationDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize data application definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeMLPredictionDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize machine learning (ML) prediction definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeSemanticSearchDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize semantic search definitions (`true`) or not (`false`). Customize access implies view access.

#### customizeDataObjSecondaryIndexDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can customize secondary index definitions on data objects (`true`) or not (`false`). Customize access implies view access.

#### dataAccessLevel

- **Type:** DataAccessLevel (enumeration of type string)
- **Required:** No
- **Description:** Controls record-data access. The default value is `ALL`. `CONTROLLED_BY_PARENT` requires `objectAccessLevel` to be `ALL_IN_DATASPACE`.
- **Possible values:**
  - **ALL** — Access to all records, subject to other permissions and platform enforcement.
  - **CONTROLLED_BY_PARENT** — Access to inferred child records evaluated from the parent record's access. Disables process-definition permissions. Requires `objectAccessLevel` to be `ALL_IN_DATASPACE`.
  - **NONE** — Describe-only access. No record access.

#### dataspaceScope

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of the target data space.

#### objectAccessLevel

- **Type:** ObjectAccessLevel (enumeration of type string)
- **Required:** No
- **Description:** Controls schema and object visibility. The default value is `BY_POLICY`.
- **Possible values:**
  - **ALL_IN_DATASPACE** — Schema access to all supported objects. Required when `dataAccessLevel` is `CONTROLLED_BY_PARENT`.
  - **BY_POLICY** — Default. Schema access limited to objects that governance policies allow.

#### viewActivationDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view activation definitions (`true`) or not (`false`).

#### viewSegmentationDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view segmentation definitions (`true`) or not (`false`).

#### viewIdentityResolutionDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view identity resolution definitions (`true`) or not (`false`).

#### viewDataActionDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view data action definitions (`true`) or not (`false`).

#### viewCalculatedInsightDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view calculated insight definitions (`true`) or not (`false`).

#### viewDataShareDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view data share definitions (`true`) or not (`false`).

#### viewDataApplicationDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view data application definitions (`true`) or not (`false`).

#### viewMLPredictionDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view machine learning (ML) prediction definitions (`true`) or not (`false`).

#### viewSemanticSearchDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view semantic search definitions (`true`) or not (`false`).

#### viewDataObjSecondaryIndexDefinitions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users assigned to this permission set can view secondary index definitions on data objects (`true`) or not (`false`).

## PermissionSetAgentAccess Type

PermissionSetAgentAccess represents the agent access configuration for users assigned through a permission set.

### Fields

#### agentName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the employee agent.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned to this permission set can use the Agentforce Employee Agent (`true`) or not (`false`).

## PermissionSetApexClassAccess Type

PermissionSetApexClassAccess represents the Apex class access for users assigned to a permission set.

### Fields

#### apexClass

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Apex class name.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned to this permission set can execute methods in the top-level class (`true`) or not (`false`).

## PermissionSetApexPageAccess Type

PermissionSetApexPageAccess represents the Visualforce page access for users assigned to a permission set.

### Fields

#### apexPage

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Visualforce page name.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned to this permission set can execute the Visualforce page (`true`) or not (`false`).

## PermissionSetApplicationVisibility Type

PermissionSetApplicationVisibility determines whether an app is visible to a user assigned to this permission set.

### Fields

#### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The app name.

#### visible

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this app is visible to users assigned to this permission set (`true`) or not (`false`).

## PermissionSetCustomMetadataTypeAccess Type

PermissionSetCustomMetadataTypeAccess represents the custom metadata type access for users assigned to a permission set.

### Version

Introduced in API version 47.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the records for this custom metadata type are readable (`true`) or not (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom metadata type name.

## PermissionSetCustomPermissions Type

PermissionSetCustomPermissions represents the custom permissions access for users assigned to a permission set. Only enabled custom permissions are retrieved.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the custom permission is enabled (`true`) or not (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom permission name.

## PermissionSetCustomSettingAccess Type

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes

#### name

- **Type:** string
- **Required:** Yes

## PermissionSetCustomSettingAccesses Type

PermissionSetCustomSettingAccesses represents the custom setting access for users assigned to a permission set.

### Version

Introduced in API version 47.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the records for this custom setting are readable (`true`) or not (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom setting name.

## PermissionSetEmailRoutingAddressAccess Type

PermissionSetEmailRoutingAddressAccess represents the Email Routing Address access for users assigned to a permission set. Only enabled email routing addresses are retrieved.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the custom permission is enabled (`true`) or not (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents an organization's Email-to-Case routing address.

## PermissionSetExternalCredentialPrincipalAccess Type

PermissionSetExternalCredentialPrincipalAccess represents the access to the external credential’s principals. Users assigned to the permission set can make callouts using a named credential that references the external credential.

### Version

Introduced in API version 59.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether external credential principal access is enabled on the permission set (`true`) or not (`false`).

#### externalCredentialPrincipal

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the external credential and principal, separated by a dash. For example, `myExternalCredential-myPrincipal`.

If the external credential and principal are part of a package, include the package’s namespace prefix with the principal’s name using this format: `namespacePrefix__myExternalCredential-myPrincipal`. Use two underscores (__) between the namespace prefix and the external credential principal’s name.

## PermissionSetExternalDataSourceAccess Type

PermissionSetExternalDataSourceAccess represents the data source access for users with identity type of `Per User`.

### Version

Introduced in API version 27.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the data source is enabled (`true`) or not (`false`).

#### externalDataSource

- **Type:** string
- **Required:** Yes
- **Description:** The name of the external data source.

## PermissionSetFieldPermissions Type

PermissionSetFieldPermissions represents the field permissions for users assigned to a permission set. In API version 30.0 and later, permissions for required fields can’t be retrieved or deployed. In API version 54.0 and later, only field permissions enabled in the permission set are returned in queries.

As of API version 38.0, you can change field permissions to make a field editable using the Metadata API for fields that you can't change through the user interface. For example, you can deploy `Asset.ProductCode` as an editable field even though you can't through the user interface.

**note:** If the View All Fields object permission is enabled for an object in the permission set, the individual fields aren't returned under `fieldPermissions`. However, if you later disable the View All Fields object permission, the fields are returned under `fieldPermissions` and you can remove access to the fields manually.

**note:** If the View All Fields object permission is enabled for an object in the permission set, the individual fields aren't returned under `fieldPermissions` . However, if you later disable the View All Fields object permission, the fields are returned under `fieldPermissions` and you can remove access to the fields manually.

### Fields

#### editable

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the field can be edited by the users assigned to this permission set (`true`) or not (`false`).

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the field (such as `Warehouse__c.Description__c`).

When referencing shared Activity fields, specify Event or Task. For example, `Event.Meeting__c`.

#### readable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field can be read by the users assigned to this permission set (`true`) or not (`false`).

## PermissionSetFlowAccess Type

PermissionSetFlowAccess represents which flows a permission set grants access to.

### Version

Introduced in API version 47.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned this permission set can access the flow (`true`) or not (`false`) The default value is `false`.

#### flow

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the flow to which access is granted.

## PermissionSetGenComputingSummaryDefAccess Type

PermissionSetGenComputingSummaryDefAccess represents the enhanced summary access configuration for users assigned through a permission set.

### Version

Introduced in API version 66.0.

### Fields

#### configName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates whether the users assigned to this profile can access the enhanced summary configuration (`true`) or not (`false`).

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the access configuration is enabled (`true`) or not (`false`).

## PermissionSetObjectPermissions Type

PermissionSetObjectPermissions represents the object permissions for a permission set. Use one of these elements for each permission.

### Fields

#### allowCreate

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the object referenced by the object field can be created by the users assigned to this permission set (`true`) or not (`false`).

#### allowDelete

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the object referenced by the object field can be deleted by the users assigned to this permission set (`true`) or not (`false`).

#### allowEdit

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the object referenced by the object field can be edited by the users assigned to this permission set (`true`) or not (`false`).

#### allowRead

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the object referenced by the object field can be viewed by the users assigned to this permission set (`true`) or not (`false`).

#### modifyAllRecords

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether all records for the object referenced by the object field can be viewed, edited, or deleted by the users assigned to this permission set (`true`) or not (`false`), regardless of the sharing settings for the object. Includes private records (records with no parent object). Similar to the Modify All Data user permission, but limited to the individual object level.

#### object

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the object (such as `Warehouse__c`).

#### viewAllFields

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether all fields and field data for the object referenced by the object field can be viewed by the users assigned to this permission set (`true`) or not (`false`).

#### viewAllRecords

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether all records for the object referenced by the object field can be viewed by the users assigned to this permission set (`true`) or not (`false`), regardless of the sharing settings for the object. This setting includes private records (records with no parent object). The `viewAllRecords` field is similar to the View All Data user permission but limited to the individual object level.

## PermissionSetRecordTypeVisibility Type

PermissionSetRecordTypeVisibility represents the visibility of record types for this permission set.

### Fields

#### recordType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The record type name, for example `Account.MyRecordType`.

#### visible

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the record type is visible to users assigned to this permission set (`true`) or not (`false`).

## PermissionSetServicePresenceStatusAccess Type

Represents the presence statuses that reps assigned to this profile have access.

### Version

Introduced in API version 64.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the rep assigned to this profile has access to the presence status (`true`) or not (`false`).

#### servicePresenceStatus

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of Service Presence Status.

## PermissionSetTabSetting Type

PermissionSetTabSetting represents the tab settings for a permission set.

### Fields

#### tab

- **Type:** string
- **Required:** Yes
- **Description:** Required. The tab name.

#### visibility

- **Type:** PermissionSetTabVisibility (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates the visibility settings for the tab.
- **Possible values:**
  - **Available** — The tab is available on the All Tabs page. Individual users can customize their display to make the tab visible in any app.
  - **None** — The tab isn’t available on the All Tabs page or visible in any apps.
  - **Visible** — The tab is available on the All Tabs page and appears in the visible tabs for its associated app. Individual users can customize their display to hide the tab or make it visible in other apps.

## PermissionSetUserPermission Type

In API version 28.0 and earlier, PermissionSetUserPermission represents an app or system permission for a permission set. In API version 29.0 and later, this field retrieves only enabled user permissions. Use one of these elements for each permission.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the permission is enabled (`true`) or disabled (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the permission.

## Declarative Metadata Sample Definition

The following is an example of a PermissionSet component. The `dataspaceScopes` block grants full record access with policy-filtered object visibility to the `HR_Data_Space` Data Space, plus view access to Data Application definitions.

```
<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Grants all rights needed for an HR administrator to manage employees.</description>
    <label>HR Administration</label>
    <userLicense>Salesforce</userLicense>
    <applicationVisibilities>
        <application>JobApps__Recruiting</application>
        <visible>true</visible>
    </applicationVisibilities>
    <userPermissions>
        <enabled>true</enabled>
        <name>ApiEnabled</name>
    </userPermissions>
    <objectPermissions>
        <allowCreate>true</allowCreate>
        <allowDelete>true</allowDelete>
        <allowEdit>true</allowEdit>
        <allowRead>true</allowRead>
        <viewAllRecords>true</viewAllRecords>
        <modifyAllRecords>true</modifyAllRecords>
        <viewAllFields>true</viewAllFields>
        <object>Job_Request__c</object>
    </objectPermissions>
    <fieldPermissions>
        <editable>true</editable>
        <field>Job_Request__c.Salary__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <pageAccesses>
        <apexPage>Job_Request_Web_Form</apexPage>
        <enabled>true</enabled>
    </pageAccesses>
    <classAccesses>
      <apexClass>Send_Email_Confirmation</apexClass>
      <enabled>true</enabled>
    </classAccesses>
    <tabSettings>
        <tab>Job_Request__c</tab>
        <visibility>Available</visibility>
    </tabSettings>
    <recordTypeVisibilities>
        <recordType>Recruiting.DevManager</recordType>
        <visible>true</visible>
    </recordTypeVisibilities>
    <dataspaceScopes>
        <dataspaceScope>HR_Data_Space</dataspaceScope>
        <dataAccessLevel>ALL</dataAccessLevel>
        <objectAccessLevel>BY_POLICY</objectAccessLevel>
        <viewDataApplicationDefinitions>true</viewDataApplicationDefinitions>
        <customizeDataApplicationDefinitions>false</customizeDataApplicationDefinitions>
    </dataspaceScopes>
</PermissionSet>
```

The following is an example package.xml manifest used to retrieve the PermissionSet metadata for an organization. When you retrieve permission sets, also retrieve the related components with assigned permissions. For example, to retrieve `objectPermissions` and `fieldPermissions` for a custom object, you must also retrieve the CustomObject component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Job_Request__c</members>
        <name>CustomTab</name>
    </types>
    <types>
        <members>Job_Request__c</members>
        <name>CustomObject</name>
    </types>
    <types>
        <members>JobApps__Recruiting</members>
        <name>CustomApplication</name>
    </types>
    <types>
        <members>Recruiting.DevManager</members>
        <name>RecordType</name>
    </types>
    <types>
        <members>*</members>
        <name>PermissionSet</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

