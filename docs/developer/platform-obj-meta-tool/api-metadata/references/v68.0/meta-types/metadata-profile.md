---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 060fc9be6af45b2b1fd5cecab8eaff7e121941d9adb32a0a30085f35580b0b14
title: Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30d4d2d51c37e5aed77cb71813373e30d1932fe77975b59409d059b1da1671ec
products:
  - Salesforce Platform
---
# Profile

Represents a user profile. A profile defines a user’s permission to perform different functions within Salesforce.

In API version 29.0 and later, you can retrieve and deploy access settings for these managed components in profiles and permission sets:

- Apex classes
- Apps
- Custom field permissions
- Custom object permissions
- Custom tab settings
- External data sources
- Record types
- Visualforce pages

In API version 51.0 and later, you can retrieve and deploy access settings for login flows. For more information, see Managed Component Access in the Components in a Module section of Sample `package.xml` Manifest Files.

As of API version 50.0 and later, only users with correct permissions can view profile names other than their own if the Profile Filtering setting is enabled.

**important:** Profile names are also exposed when users with permissions to perform the following tasks take these actions:

- Create a tab or record type with a wizard step that includes the assignment of tabs and record types to profiles.
- Configure a login flow where viewing profile lists is required to make flow associations.
- Set up delegated admins where looking up profiles is needed to identify assignable profiles.
- Administer an org as a delegated customer admin.
- Administer an org as a delegated admin to view and assign profiles of the delegated group.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.profile`. There's one file for each profile, stored in the `profiles` folder in the corresponding package directory.

## Version

Profiles are available in API version 10.0 and later.

## Special Access Rules

As of Summer ’20 and later, Customer Portal and Partner Portal users can’t access this type.

To view the following settings, assignments, and permissions for standard and custom objects in a specified profile, the View Setup and Configuration permission is required.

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

- **Type:** [ProfileAgentAccess[]](#profileagentaccess-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates which agents are visible to users assigned to this profile.

### applicationVisibilities

- **Type:** [ProfileApplicationVisibility[]](#profileapplicationvisibility-type)
- **Required:** No
- **Description:** Indicates which apps are visible to users assigned to this profile. In API version 29.0 and earlier, this field supports custom apps only. In API version 30.0 and later, this field supports both standard and custom apps.

### categoryGroupVisibilities

- **Type:** [ProfileCategoryGroupVisibility[]](#profilecategorygroupvisibility-type)
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** Indicates which data category groups are visible to users assigned to this profile.

### classAccesses

- **Type:** [ProfileApexClassAccess[]](#profileapexclassaccess-type)
- **Required:** No
- **Description:** Indicates which top-level Apex classes have methods that users assigned to this profile can execute.

### custom

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Indicates whether the profile is a custom (`true`) or standard (`false`) profile.

### customMetadataTypeAccesses

- **Type:** [ProfileCustomMetadataTypeAccess[]](#profilecustommetadatatypeaccess-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates the custom metadata types that are read-accessible to a user assigned to this profile.

### customPermissions

- **Type:** [ProfileCustomPermissions[]](#profilecustompermissions-type)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Indicates which custom permissions are available to users assigned to this profile.

### customSettingAccesses

- **Type:** [ProfileCustomSettingAccess[]](#profilecustomsettingaccess-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates the custom settings that are read-accessible to a user assigned to this profile.

### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The profile description. Limit: 255 characters.

### externalDataSourceAccesses

- **Type:** [ProfileExternalDataSourceAccess[]](#profileexternaldatasourceaccess-type)
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** Indicates which data sources with identity type of `Per User` are available to users assigned to this profile.

### fieldLevelSecurities

- **Type:** [ProfileFieldLevelSecurity[]](#profilefieldlevelsecurity-type)
- **Required:** No
- **Description:** Indicates which fields are visible to a user assigned to this profile, and the kind of access available (editable or hidden). This field is available in API version 22.0 and earlier.

### fieldPermissions

- **Type:** [ProfileFieldLevelSecurity[]](#profilefieldlevelsecurity-type)
- **Required:** No
- **Introduced:** API version 23.0
- **Description:** Indicates which fields are visible to a user assigned to this profile, and the kind of access available (editable or readable).

### flowAccesses

- **Type:** [ProfileFlowAccess[]](#profileflowaccess-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates which flows can be accessed by a user assigned to this profile.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The name can only contain characters, letters, and the underscore (_) character. The name must start with a letter, and can’t end with an underscore or contain two consecutive underscore characters.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

### genComputingSummaryDefAccesses

- **Type:** [ProfileGenComputingSummaryDefAccess[]](#profilegencomputingsummarydefaccess-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates enhanced summary access configuration for users assigned to this profile.

### layoutAssignments

- **Type:** [ProfileLayoutAssignment[]](#profilelayoutassignment-type)
- **Required:** No
- **Description:** Indicates which layout to use for this profile.

### loginFlows

- **Type:** [LoginFlow[]](#loginflow-type)
- **Required:** No
- **Description:** Indicates a business process that you direct users to before they access Salesforce.

### loginHours

- **Type:** [ProfileLoginHours](#profileloginhours-type)
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Indicates the hours within which a user with this profile can log in. If not specified, the profile doesn’t restrict a user’s login hours.

### loginIpRanges

- **Type:** [ProfileLoginIpRange[]](#profileloginiprange-type)
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The list of IP address ranges from which users with a particular profile can log in.

### objectPermissions

- **Type:** [ProfileObjectPermissions[]](#profileobjectpermissions-type)
- **Required:** No
- **Description:** Indicates which objects are accessible to a user assigned to this profile, and the kind of access available (create, read, edit, delete, and so on). In API version 28.0 and later, this field is only retrieved when `allowRead` is `true`.

In API version 50.0 and later, editing standard objects on standard profiles is disabled.

### pageAccesses

- **Type:** [ProfileApexPageAccess[]](#profileapexpageaccess-type)
- **Required:** No
- **Description:** Indicates which Visualforce pages that users assigned to this profile can execute.

### profileActionOverrides

- **Type:** [ProfileActionOverride[]](./metadata-profileactionoverride.md)
- **Required:** No
- **Version:** This field is available in API versions 37.0 to 44.0.
- **Description:** A list of the Lightning Experience Home page action overrides that are assigned to this profile. When a user logs in with a profile, a matching ProfileActionOverride assignment takes precedence over existing overrides for the Home tab specified in [ActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md).

### recordTypeVisibilities

- **Type:** [ProfileRecordTypeVisibility[]](#profilerecordtypevisibility-type)
- **Required:** No
- **Description:** Indicates the visibility of record types for users assigned to this profile. In API version 29.0 and later, this field isn’t retrieved or deployed for inactive record types.

### servicePresenceStatusAccesses

- **Type:** [ProfileServicePresenceStatusAccess[]](#profileservicepresencestatusaccess-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates which Service presence statuses that the user assigned to this profile can execute.

### tabVisibilities

- **Type:** [ProfileTabVisibility[]](#profiletabvisibility-type)
- **Required:** No
- **Description:** Indicates which record types are visible to a user assigned to this profile, and therefore which tabs within an app are visible.

### userLicense

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The `User License` for the profile. A user license determines the baseline of features that the user can access. Every user must have exactly one user license.

### userPermissions

- **Type:** [ProfileUserPermission[]](#profileuserpermission-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Specifies a user permission (such as “API Enabled”) and whether it’s enabled for this profile. This field retrieves only enabled user permissions.

## LoginFlow Type

LoginFlow represents a business process that you direct users to before they access Salesforce. You can use Metadata API to define existing flows as login flows and to edit login flow definitions. To delete login flow definitions, use the [Login Flow page](https://help.salesforce.com/articleView?id=security_login_flow_associate.htm).

### Fields

#### flow

- **Type:** string
- **Required:** No
- **Description:** Required only if the `uiLoginFlowType` is `VisualWorkflow`. The `fullName` of the [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

Before you can deploy the LoginFlow, the Flow referenced here must be deployed in your org and its status must be `Active`.

#### flowType

- **Type:** LoginFlowType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The value is `UI`.

#### friendlyName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the LoginFlow.

#### uiLoginFlowType

- **Type:** UiLoginFlowType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of login flow. These are valid values.
- **Possible values:**
  - **VisualWorkflow** — Indicates a Salesforce [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md). You can create these flows using Flow Builder.
  - **VisualForce** — Indicates a flow created using Visualforce.

#### useLightningRuntime

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if Lightning Runtime is used (`true`) or not (`false` (default)). Used only if `uiLoginFlowType` is `VisualWorkflow`.

#### vfFlowPage

- **Type:** string
- **Required:** No
- **Description:** Required only if the `uiLoginFlowType` is `VisualForce`. The name of the VisualForce page.

#### vfFlowPageTitle

- **Type:** string
- **Required:** No
- **Description:** Required only if the `uiLoginFlowType` is `VisualForce`. The name of the VisualForce page.

## ProfileAgentAccess Type

ProfileAgentAccess represents the agent access configuration for users assigned through a profile.

### Fields

#### agentName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the employee agent.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned to this profile can use the Agentforce Employee Agent (`true`) or not (`false`).

## ProfileApexClassAccess Type

ProfileApexClassAccess determines which top-level Apex classes have methods that users assigned to this profile can execute.

### Fields

#### apexClass

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Apex class name.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned to this profile can execute methods in the top-level class (`true`) or not (`false`).

## ProfileApexPageAccess Type

ProfileApexPageAccess determines which Visualforce pages that users assigned to this profile can execute.

### Fields

#### apexPage

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Visualforce page name.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned to this profile can execute the Visualforce page (`true`) or not (`false`).

## ProfileApplicationVisibility Type

ProfileApplicationVisibility determines whether an app is visible to a user assigned to this profile.

### Fields

#### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the app.

#### default

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the app is the default app (`true`) or not (`false`). Only one app per profile can be set to `true`.

#### visible

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this app is visible to users assigned to this profile (`true`) or not (`false`).

## ProfileCategoryGroupVisibility Type

ProfileCategoryGroupVisibility determines whether a data category group is visible to a user assigned to this profile.

### Version

Introduced in API version 41.0.

### Fields

#### dataCategories

- **Type:** string[]
- **Required:** No
- **Description:** Array of one or more data category names.

#### dataCategoryGroup

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the data category group.

#### visibility

- **Type:** CategoryGroupVisibility (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates the visibility of the data category.
- **Possible values:**
  - **ALL**
  - **CUSTOM**
  - **NONE**

## ProfileCustomMetadataTypeAccess Type

ProfileCustomMetadataTypeAccess represents the custom metadata type access for users assigned to a profile.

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

## ProfileCustomPermissions Type

ProfileCustomPermissions represents the custom permissions access for users assigned to a profile. Only enabled custom permissions are retrieved.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the custom permission is enabled (`true`) or not (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom permission name.

## ProfileCustomSettingAccess Type

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes

#### name

- **Type:** string
- **Required:** Yes

## ProfileCustomSettingAccesses Type

ProfileCustomSettingAccesses represents the custom setting access for users assigned to a profile.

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

## ProfileExternalDataSourceAccess Type

ProfileExternalDataSourceAccess represents the data source access for users with identity type of Available in API version 27.0 and later.`Per User`.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the data source is enabled (`true`) or not (`false`).

#### externalDataSource

- **Type:** string
- **Required:** Yes
- **Description:** The name of the external data source.

## ProfileFieldLevelSecurity Type

ProfileFieldLevelSecurity represents the field level security for users assigned to a profile. In API version 30.0 and later, permissions for required fields can’t be retrieved or deployed.

### Fields

#### editable

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this field is editable (`true`) or not (`false`).

In API version 30.0 and later, when deploying a new custom field, this field is `false` by default.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates the name of the field.

When referencing shared Activity fields, specify Event or Task. For example, `Event.Meeting__c`.

#### hidden

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this field is hidden (`true`) or not (`false`). This field is available in API version 22.0 and earlier.

For portal profiles, this field is set to `true` by default in API version 19.0 and later.

#### readable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 23.0
- **Description:** Indicates whether this field is readable (`true`) or not (`false`). It replaces the `hidden` field.

In API version 30.0 and later, when deploying a new custom field, this field is `false` by default.

For portal profiles, this field is set to `false` by default.

## ProfileFlowAccess Type

ProfileFlowAccess represents which flows a profile grants access to.

### Version

Introduced in API version 47.0.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether users assigned this profile can access the flow (`true`) or not (`false`). The default value is `false`.

#### flow

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the flow to which access is granted.

## ProfileGenComputingSummaryDefAccess Type

ProfileGenComputingSummaryDefAccess represents the enhanced summary access configuration for users assigned through a profile.

### Version

Introduced in API version 66.0.

### Fields

#### configName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The enhanced summary access configuration name given by the admin.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the configuration is enabled (`true`) or not (`false`).

## ProfileLayoutAssignment Type

### Fields

#### layout

- **Type:** string
- **Required:** Yes

#### recordType

- **Type:** string
- **Required:** No

## ProfileLayoutAssignments Type

ProfileLayoutAssignments determines which layout to use for a profile and a given entity.

### Fields

#### layout

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates the layout for this particular entity.

#### recordType

- **Type:** string
- **Required:** No
- **Description:** This field is optional. If the `recordType` of the record matches a layout assignment rule, it uses the specified layout.

## ProfileLoginHours Type

ProfileLoginHours restricts the days and times within which users with a particular profile can log in.

### Fields

#### fridayEnd

- **Type:** string
- **Required:** No

#### fridayStart

- **Type:** string
- **Required:** No

#### mondayEnd

- **Type:** string
- **Required:** No

#### mondayStart

- **Type:** string
- **Required:** No

#### saturdayEnd

- **Type:** string
- **Required:** No

#### saturdayStart

- **Type:** string
- **Required:** No

#### sundayEnd

- **Type:** string
- **Required:** No

#### sundayStart

- **Type:** string
- **Required:** No

#### thursdayEnd

- **Type:** string
- **Required:** No

#### thursdayStart

- **Type:** string
- **Required:** No

#### tuesdayEnd

- **Type:** string
- **Required:** No

#### tuesdayStart

- **Type:** string
- **Required:** No

#### wednesdayEnd

- **Type:** string
- **Required:** No

#### wednesdayStart

- **Type:** string
- **Required:** No

### Additional Information

To delete login hour restrictions from a profile that previously had them, you must explicitly include an empty loginHours tag without any start or end times.

## ProfileLoginIpRange Type

ProfileLoginIpRange IP defines an IP address range that users with a particular profile can log in from.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Use this field to identify the purpose of the range, such as which part of a network corresponds to this range.

#### endAddress

- **Type:** string
- **Required:** Yes
- **Description:** Required. The end IP address for the range.

#### startAddress

- **Type:** string
- **Required:** Yes
- **Description:** Required. The start IP address for the range.

## ProfileObjectPermissions Type

ProfileObjectPermissions represents a user's access to objects.

**note:** - In API version 18.0 and later, these permissions are disabled in new custom objects for any profiles where “View All Data” or “Modify All Data” is disabled.
- In API version 50.0 and later, editing standard objects on standard profiles is disabled.

**note:** In API version 18.0 and later, these permissions are disabled in new custom objects for any profiles where “View All Data” or “Modify All Data” is disabled. In API version 50.0 and later, editing standard objects on standard profiles is disabled.

### Fields

#### allowCreate

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the object referenced by the `object` field can be created by the users assigned to this profile (`true`) or not (`false`).

This field is named `revokeCreate` before version 14.0 and the logic is reversed. The field name change and the update from `true` to `false` and the reverse is automatically handled between versions and doesn’t require any manual editing of existing XML component files.

#### allowDelete

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the object referenced by the `object` field can be deleted by the users assigned to this profile (`true`) or not (`false`).

This field is named The field name change and the update from `revokeDelete` before version 14.0 and the logic is reversed. `true` to `false` and the reverse is automatically handled between versions and doesn’t require any manual editing of existing XML component files.

#### allowEdit

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the object referenced by the `object` field can be edited by the users assigned to this profile (`true`) or not (`false`).

This field is named The field name change and the update from `revokeEdit` before version 14.0 and the logic is reversed. `true` to `false` and the reverse is automatically handled between versions and doesn’t require any manual editing of existing XML component files.

#### allowRead

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the object referenced by the `object` field can be seen by the users assigned to this profile (`true`) or not (`false`).

This field is named The field name change and the update from `revokeRead` before version 14.0 and the logic is reversed. `true` to `false` and the reverse is automatically handled between versions and doesn’t require any manual editing of existing XML component files.

#### modifyAllRecords

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 15.0
- **Description:** Indicates whether all records for the object referenced by the `object` field can be read, edited, or deleted by the users assigned to this profile (`true`) or not (`false`), regardless of the sharing settings for the object. This setting is equivalent to the Modify All Data user permission limited to the individual object level. This field isn’t available for all objects. Refer to the profile in the user interface to determine which objects currently support these permissions. Profiles with Modify All Data ignore `modifyAllRecords` entries in Metadata API and don't return an error if Modify All Data is enabled on the profile.

#### object

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the object whose permissions are altered by this profile, for example, `MyCustomObject__c`.

#### viewAllFields

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether all fields and field data for the object referenced by the `object` field can be read by the users assigned to this profile (`true`) or not (`false`).

#### viewAllRecords

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 15.0
- **Description:** Indicates whether all records for the object referenced by the `object` field can be read by the users assigned to this profile (`true`) or not (`false`), regardless of the sharing settings for the object. This setting includes private records (records with no parent object). This setting is equivalent to the View All Data user permission limited to the individual object level. This field isn’t available for all objects. Refer to the profile in the user interface to determine which objects currently support these permissions. Profiles with "View All Data" ignore `viewAllRecords` entries in the Metadata API and don't return an error if View All Data is enabled on the profile.

## ProfileRecordTypeVisibility Type

ProfileRecordTypeVisibility represents the visibility of record types for this profile. Record types let you offer different business processes, picklist values, and page layouts to different users.

### Fields

#### default

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the record type is the default when users with this profile create records for this object (`true`) or not (`false`).

#### personAccountDefault

- **Type:** boolean
- **Required:** No
- **Description:** When Person Accounts is enabled, this field indicates whether the record type is this profile’s default person account record type (`true`) or not (`false`). When Person Accounts is disabled, this field’s value has no impact.

Person accounts aren’t enabled by default in Salesforce. To request person accounts, contact Salesforce.

#### recordType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The record type name, for example `Account.MyRecordType`.

#### visible

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this record type is visible to users assigned to this profile (`true`) or not (`false`).

## ProfileServicePresenceStatusAccess Type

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

## ProfileTabVisibility Type

ProfileTabVisibility represents the visibility of tabs for this profile. For version 17.0 and later, ProfileTabVisibility supports visibility of tabs for standard objects. The manifest file must include the standard object corresponding to a standard tab to retrieve the tab visibility in a profile.

### Fields

#### tab

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the tab.

#### visibility

- **Type:** TabVisibility (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates the visibility of the tab.

In API version 36.0 and earlier, `Hidden` is returned only if `visibility` was set using the API. If it was set to `Hidden` from the profile in Salesforce, the API doesn’t return a visibility value. For version 37.0 and later, when tab visibility is set to hidden, the API returns `Hidden`, regardless of how the value was set.
- **Possible values:**
  - **DefaultOff** — The tab is available on the All Tabs page. Users can individually customize their display to make the tab visible in any app.
  - **DefaultOn** — The tab is available on the All Tabs page and appears in the visible tabs for its associated app. Users can individually customize their display to hide the tab or make it visible in other apps.
  - **Hidden** — The tab isn’t available on the All Tabs page or visible in any apps.

## ProfileUserPermission Type

ProfileUserPermission represents an app or system permission for a profile. Use one of these elements for each permission.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the permission is enabled (`true`) or disabled (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The permission name.

## Declarative Metadata Sample Definition

The definition of a profile in an organization with a custom app, custom object, record type, tab, and user permission is:

```
<?xml version="1.0" encoding="UTF-8"?>
<Profile xmlns="http://soap.sforce.com/2006/04/metadata">
    <applicationVisibilities>
        <application>PubApps__Myriad_Publishing</application>
        <default>false</default>
        <visible>true</visible>
    </applicationVisibilities>
    <custom>true</custom>
    <objectPermissions>
        <object>TestWeblinks__c</object>
        <allowCreate>true</allowCreate>
        <allowDelete>true</allowDelete>
        <allowEdit>true</allowEdit>
        <allowRead>true</allowRead>
        <viewAllRecords>false</viewAllRecords>
        <modifyAllRecords>false</modifyAllRecords>
        <viewAllFields>false</viewAllFields>
    </objectPermissions>
    <recordTypeVisibilities>
        <default>true</default>
        <recordType>TestWeblinks__c.My First Recordtype</recordType>
        <visible>true</visible>
    </recordTypeVisibilities>
    <tabVisibilities>
        <tab>Myriad Publications</tab>
        <visibility>DefaultOn</visibility>
    </tabVisibilities>
    <userPermissions>
        <enabled>true</enabled>
        <name>APIEnabled</name>
    </userpermissions>
</Profile>
```

## Java Sample

This sample uses picklists, profiles, record types, and a custom app:

```
public void profileSample() {
 try {
 // Create an expense report record, tab and app...
 CustomObject expenseRecord = new CustomObject();
 expenseRecord.setFullName("ExpenseReport__c");
 expenseRecord.setLabel("Expense Report");
 expenseRecord.setPluralLabel("Expense Reports");
 
 expenseRecord.setDeploymentStatus(DeploymentStatus.Deployed);
 expenseRecord.setSharingModel(SharingModel.ReadWrite);
 
 CustomField nameField = new CustomField();
 nameField.setType(FieldType.AutoNumber);
 nameField.setLabel("Expense Report Number");
 nameField.setDisplayFormat("ER-{0000}");
 expenseRecord.setNameField(nameField);
 
 AsyncResult[] arsExpenseRecord =
 metadataConnection.create(new Metadata[] {expenseRecord});
 
 Picklist expenseStatus = new Picklist();
 PicklistValue unsubmitted = new PicklistValue();
 unsubmitted.setFullName("Unsubmitted");
 PicklistValue submitted = new PicklistValue();
 submitted.setFullName("Submitted");
 PicklistValue approved = new PicklistValue();
 approved.setFullName("Approved");
 PicklistValue rejected = new PicklistValue();
 rejected.setFullName("Rejected");
 expenseStatus.setPicklistValues(new PicklistValue[] {
 unsubmitted, submitted, approved, rejected}
 );
 
 CustomField expenseStatusField = new CustomField();
 expenseStatusField.setFullName(
 "ExpenseReport__c.ExpenseStatus__c"
 );
 expenseStatusField.setLabel("Expense Report Status");
 expenseStatusField.setType(FieldType.Picklist);
 expenseStatusField.setPicklist(expenseStatus);
 AsyncResult[] arsStatusField =
 metadataConnection.create(new Metadata[] 
 {expenseStatusField});
 
 CustomTab expenseTab = new CustomTab();
 expenseTab.setFullName("ExpenseReport__c");
 expenseTab.setMotif("Custom70: Handsaw");
 expenseTab.setCustomObject(true);
 AsyncResult[] arsTab =
 metadataConnection.create(new Metadata[] {expenseTab});
 
 CustomApplication application = new CustomApplication();
 application.setFullName("ExpenseForce");
 application.setTab(new String[] {expenseTab.getFullName()});
 AsyncResult[] arsApp =
 metadataConnection.create(new Metadata[] {application});
 
 // Employees and managers have the same app visibility...
 ProfileApplicationVisibility appVisibility =
 new ProfileApplicationVisibility();
 appVisibility.setApplication("ExpenseForce");
 appVisibility.setVisible(true);
 
 Profile employee = new Profile(); 
 employee.setFullName("Employee");
 employee.setApplicationVisibilities(
 new ProfileApplicationVisibility[] {appVisibility}
 );
 AsyncResult[] arsProfileEmp =
 metadataConnection.create(new Metadata[] {employee});
 
 Profile manager = new Profile();
 manager.setFullName("Manager");
 manager.setApplicationVisibilities(
 new ProfileApplicationVisibility[] {appVisibility}
 );
 AsyncResult[] arsProfileMgr =
 metadataConnection.create(new Metadata[] {manager});
 
 // But employees and managers have different access
 // to the state of the expense sheet
 RecordType edit = new RecordType();
 edit.setFullName("ExpenseReport__c.Edit");
 RecordTypePicklistValue editStatuses =
 new RecordTypePicklistValue();
 editStatuses.setPicklist("ExpenseStatus__c");
 editStatuses.setValues(new PicklistValue[] 
 {unsubmitted, submitted});
 edit.setPicklistValues(new RecordTypePicklistValue[] 
 {editStatuses});
 AsyncResult[] arsRecTypeEdit =
 metadataConnection.create(new Metadata[] {edit});
 
 RecordType approve = new RecordType();
 approve.setFullName("ExpenseReport__c.Approve");
 RecordTypePicklistValue approveStatuses =
 new RecordTypePicklistValue();
 approveStatuses.setPicklist("ExpenseStatus__c");
 approveStatuses.setValues(new PicklistValue[] 
 {approved, rejected});
 approve.setPicklistValues(new RecordTypePicklistValue[]
 {approveStatuses});
 AsyncResult[] arsRecTypeApp =
 metadataConnection.create(new Metadata[] {approve});
 } catch (ConnectionException ce) {
 ce.printStackTrace();
 }
}
```

## Usage

To create custom profiles, we recommend that you use the Profile object instead of the `deploy()` call on the Profile Metadata type. The Profile object allows you to create empty profiles that start without any permissions enabled except for required permissions for the profile’s user license.

When you use the `retrieve()` call to get information about profiles, the returned `.profile` files only include security settings for the other metadata types referenced in the retrieve request. Exceptions include user permissions, IP address ranges, and login hours, which are always retrieved. For example, the following `package.xml` file contains a `types` element that matches all custom objects. The returned profiles contain object and field permissions for all custom objects in your organization but don’t include permissions for standard objects, such as Account, and standard fields.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>*</members>
 <name>CustomObject</name>
 </types>
 <types>
 <members>*</members>
 <name>Profile</name>
 </types>
 <version>68.0</version>
</Package>
```

The wildcard “*” on CustomObject doesn’t match standard objects. This wildcard behavior helps you to avoid making unintended, high-impact profile changes. If you create a few custom objects in a Developer Edition organization, `retrieve()` the information, and later `deploy()` the custom objects to your production org, the profile and field-level security for all your standard objects and fields aren’t overwritten. You can only overwrite these standard objects and fields by explicitly creating separate `types` elements for the objects or fields.

Metadata API intentionally makes it difficult to include standard fields in `retrieve()` calls to prevent unexpected profile changes. But you can still retrieve and deploy profile permissions for custom and standard fields in standard objects, such as Account.

This `package.xml` file allows you to return profile permissions for Account standard and custom fields. Note how the standard Account object is defined in a `types` element by specifying it as a member of a CustomObject type.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Account</members>
 <name>CustomObject</name>
 </types>
 <types>
 <members>*</members>
 <name>Profile</name>
 </types>
 <version>68.0</version>
</Package>
```

This `package.xml` file allows you to return profile permissions for the `MyCustomField__c` custom field in the Account object.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Account.MyCustomField__c</members>
 <name>CustomField</name>
 </types>
 <types>
 <members>*</members>
 <name>Profile</name>
 </types>
 <version>68.0</version>
</Package>
```

To retrieve field permissions for relationship fields, remove the “Id” part of the field. For example, in this `package.xml` file, to retrieve field permissions for the `AccountId` field for Contacts, you reference this field as `Contact.Account` not `Contact.AcccountId`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Contact.Account</members>
 <name>CustomField</name>
 </types>
 <types>
 <members>*</members>
 <name>Profile</name>
 </types>
 <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

