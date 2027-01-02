---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d350d16adf442bd952bd34b6eea8ef709c4fd10c5db90054c26566ea80ed33c6
title: UserAccessPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-useraccesspolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-useraccesspolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e61d85b794321968f9db67370621e2f62ab9f36098657104c248fe013c9d8e
products:
  - Salesforce Platform
---
# UserAccessPolicy

Represents a user access policy.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UserAccessPolicy components have the suffix `.useraccesspolicy` and are stored in the `useraccesspolicies` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

To create or modify user access policies, users must have the Manage User Access Policies permission.

## Fields

### booleanFilter

- **Type:** string
- **Required:** Yes
- **Description:** Required. The logic that determines how your user criteria filters are applied in the user access policy. For example, if you have two user access policy filters with the `sortOrder` equal to `1` and `2`, respectively, the `booleanFilter` can be `1 AND 2` or `1 OR 2`.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the user access policy.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for the user access policy, which is defined when the user access policy is created.

### order

- **Type:** int
- **Required:** No
- **Description:** Indicates the order for which active policy is applied when a user meets the criteria for multiple policies. Must be an integer from 0 to 10,000. Only the active policy with the lowest `order` value is applied. This field is required only if the `status` field is set to `Active`.

### status

- **Type:** UserAccessPolicyStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The status of the user access policy.

Values are:

If you deploy a policy with a status of `Active`, the status is changed to `Design`. A Salesforce admin can then set the status to `Active` by automating the policy in Setup.
- **Possible values:**
  - **Active**
  - **Completed**
  - **Design**
  - **Failed**
  - **Migrate**
  - **Testing**
  - **Updating**

### triggerType

- **Type:** UserAccessPolicyTriggerType (enumeration of type string)
- **Required:** No
- **Description:** The type of user record trigger for which this user access policy runs.

Values are:
- **Possible values:**
  - **Create** — The user access policy runs when a user who matches the policy criteria is created.
  - **CreateAndUpdate** — The user access policy runs when a user who matches the policy criteria is either created or updated.
  - **Update** — The user access policy runs when a user who matches the policy criteria is updated.

### userAccessPolicyActions

- **Type:** [UserAccessPolicyAction[]](#useraccesspolicyaction-type)
- **Required:** No
- **Description:** The actions applied by the user access policy to grant access to or revoke access from an access mechanism.

### userAccessPolicyFilters

- **Type:** [UserAccessPolicyFilter[]](#useraccesspolicyfilter-type)
- **Required:** No
- **Description:** The filters used to define the users that the user access policy is applied to.

## UserAccessPolicyAction Type

Represents an action applied by a user access policy.

### Fields

#### action

- **Type:** UserAccessPolicyActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates whether the user access policy grants or revokes the target access mechanism.

Values are:
- **Possible values:**
  - **Grant**
  - **Revoke**

#### target

- **Type:** string
- **Required:** Yes
- **Description:** Required. Developer name of the access mechanism that the user access policy applies.

#### type

- **Type:** UserAccessPolicyActionTargetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of access mechanism that the user access policy applies.

Values are:
- **Possible values:**
  - **Group**
  - **PackageLicense**
  - **PermissionSet**
  - **PermissionSetGroup**
  - **PermissionSetLicense**
  - **Queue**

## UserAccessPolicyFilter Type

Represents a user criteria filter for a user access policy.

### Fields

#### columnName

- **Type:** string
- **Required:** No
- **Description:** If `type` is set to `User`, this is the user field that your user criteria filter is based on. If you set `type` to any value other than `User`, then this field isn’t used.

#### operation

- **Type:** UserAccessPolicyFilterOperation (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The operator of the user criteria filter.

Values are:

Select `in` if you want to reference multiple profiles or roles in the same user criteria filter via the `target` field.
- **Possible values:**
  - **equals**
  - **equalsIgnoreCase** — Available in API version 59.0 and later.
  - **in** — Available in API version 58.0 and later.
  - **includes** — Available in API version 59.0 and later.
  - **notEquals**

#### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required. The numeric reference used to identify the specific user criteria filter.

#### target

- **Type:** string
- **Required:** Yes
- **Description:** Required. If `type` is set to `User`, then set this field to `User` as well. If `type` is set to any other value, then set this field to the developer name of the specific resource used in the user criteria filter.

#### type

- **Type:** UserAccessPolicyFilterTargetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of resource that the user criteria filter is based on.

Values are:
- **Possible values:**
  - **Group**
  - **PackageLicense**
  - **PermissionSet**
  - **PermissionSetGroup**
  - **PermissionSetLicense**
  - **Profile**
  - **Queue**
  - **User**
  - **UserRole**

#### value

- **Type:** string
- **Required:** No
- **Description:** If `type` is set to `User`, this field is the value of the user field specified in `columnName` that your user filter is operating on. If you set `type` to any value other than `User`, then this field isn’t used.

## Declarative Metadata Sample Definition

The following is an example of a UserAccessPolicy component.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserAccessPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
    <booleanFilter>1 AND 2</booleanFilter>
    <description>Policy to assign Sales Rep PSG to active Sales Reps.</description>
    <masterLabel>Sales Rep Migration</masterLabel>
    <order>3</order>
    <status>Design</status>
    <triggerType>CreateAndUpdate</triggerType>
    <userAccessPolicyActions>
        <action>Grant</action>
        <target>SalesRepPSG</target>
        <type>PermissionSetGroup</type>
    </userAccessPolicyActions>
    <userAccessPolicyFilters>
        <operation>equals</operation>
        <sortOrder>1</sortOrder>
        <target>SalesRepCustomProfile</target>
        <type>Profile</type>
    </userAccessPolicyFilters>
    <userAccessPolicyFilters>
        <columnName>IsActive</columnName>
        <operation>equals</operation>
        <sortOrder>2</sortOrder>
        <target>User</target>
        <type>User</type>
        <value>true</value>
    </userAccessPolicyFilters>
</UserAccessPolicy>
```

To reference multiple profiles or roles, in UserAccessPolicyFilter, set the `operator` field to `in`. Then, reference the resources’ developer names in the `target` field, separated by commas.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserAccessPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
    <booleanFilter>1</booleanFilter>
    <description>Policy to remove AMER Sales group from employees with one of two roles</description>
    <masterLabel>Remove AMER Sales Group</masterLabel>
    <status>Design</status>
    <userAccessPolicyActions>
        <action>Revoke</action>
        <target>AMERSalesPublicGroup</target>
        <type>Group</type>
    </userAccessPolicyActions>
    <userAccessPolicyFilters>
        <operation>in</operation>
        <sortOrder>1</sortOrder>
        <target>SalesOps,InsideSalesRep</target>
        <type>UserRole</type>
    </userAccessPolicyFilters>
</UserAccessPolicy>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>UserAccessPolicy</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

