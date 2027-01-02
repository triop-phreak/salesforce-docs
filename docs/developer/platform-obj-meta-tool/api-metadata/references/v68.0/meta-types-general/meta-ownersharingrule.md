---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbfd97982744a04fbe0c453008870168bf1a0e0013d4a42815bdaf0c2076d26a
title: OwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-ownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-ownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79380c16ac80b9e0d68e1f85e1f10c144654ca15b9ecc4b3ef0c2d1cc20911a5
products:
  - Salesforce Platform
---

# OwnerSharingRule

Represents an ownership-based sharing rule. OwnerSharingRule enables you to share records owned by a set of users with another set, using rules that specify the access level of the target user group. This component is removed as of API version 33.0 and is available in earlier versions only.

OwnerSharingRule extends the [BaseSharingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-basesharingrule.md) metadata type and inherits its SharedTo field. For more information, see “Sharing Rules” in the Salesforce online help.

**note:** You can’t create a OwnerSharingRule component directly. Use the child components instead.

## Declarative Metadata File Suffix and Directory Location

OwnerSharingRules components are stored within the `SharingRules` component in the `ownerRules` field.

## Version

OwnerSharingRules components are available in API version 24.0 and later.

## Special Access Rules

As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object, and only users with the Manage Sharing permission can edit this object.

## Fields

The following information assumes that you are familiar with implementing sharing rules for standard objects and custom objects. For more information on these fields, see “Sharing Settings” in the Salesforce online help.

### sharedFrom

- **Field Type**: [SharedTo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharedto.md)
- **Description**: Required. Specifies the record owners.

### sharedTo

- **Field Type**: [SharedTo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharedto.md)
- **Description**: Required. Specifies who the record should be shared with.

### fullName

- **Field Type**: string
- **Description**: The unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

## AccountOwnerSharingRule

Represents a sharing rule for an account with users other than the owner. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

AccountOwnerSharingRule is used by the `ownerRules` field in [AccountSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#accountsharingrules).

### accountAccessLevel

- **Field Type**: `ShareAccessLevelNoNone` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role has to the account.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### caseAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role has to cases associated with the account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

### contactAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role has to contacts associated with the account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

### opportunityAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role is granted for any associated opportunity.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

## CampaignOwnerSharingRule

Represents a sharing rule for a campaign with users other than the owner. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

CampaignOwnerSharingRule is used by the `ownerRules` field in [CampaignSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#campaignsharingrules).

### campaignAccessLevel

- **Field Type**: `ShareAccessLevelNoNone` (enumeration of type string)
- **Description**: A value that represents the level of access that a group or role is granted for a campaign.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Name for the sharing rule. Corresponds to **Label** in the user interface.

## CaseOwnerSharingRule

Represents a sharing rule for a case with users other than the owner. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

CaseOwnerSharingRule is used by the `ownerRules` field in [CaseSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#casesharingrules). All the following fields are required.

### caseAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role is granted for a case.
- **Possible values**:

  - `Read`
  - `Edit`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## ContactOwnerSharingRule

Represents a sharing rule for a contact with users other than the owner. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

ContactOwnerSharingRule is used by the `ownerRules` field in [ContactSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#contactsharingrules).

### contactAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role is granted for a contact.
- **Possible values**:

  - `Read`
  - `Edit`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## LeadOwnerSharingRule

Represents a sharing rule for a lead with users other than the owner. It extends the OwnerSharingRule metadata type and inherits its fullName, `sharedFrom`, and `sharedTo` fields.

LeadOwnerSharingRule is used by the `ownerRules` field in [LeadSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#leadsharingrules).

### leadAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role is granted for a lead.
- **Possible values**:

  - `Read`
  - `Edit`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## OpportunityOwnerSharingRule

Represents a sharing rule for an opportunity with users other than the owner. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

OpportunityOwnerSharingRule is used by the `ownerRules` field in [OpportunitySharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#opportunitysharingrules).

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### opportunityAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role is granted for an opportunity.
- **Possible values**:

  - `Read`
  - `Edit`

## AccountTerritorySharingRule

Represents a rule for sharing an account within a territory. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

AccountTerritorySharingRule is used by the `ownerRules` field in [AccountTerritorySharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#accountterritorysharingrules).

### accountAccessLevel

- **Field Type**: `ShareAccessLevelNoNone` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a Territory or TerritoryAndSubordinates group is granted for an account territory.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### caseAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a Territory or TerritoryAndSubordinates group is granted for all child cases to an account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

### contactAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a Territory or TerritoryAndSubordinates group is granted for all related contacts on an account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

### opportunityAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a Territory or TerritoryAndSubordinates group is granted for all opportunities associated with an account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

## CustomObjectOwnerSharingRule

Represents a sharing rule for custom objects. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

CustomObjectOwnerSharingRule is used by the `ownerRules` field in [CustomObjectSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#customobjectsharingrules).

### accessLevel

- **Field Type**: string
- **Description**: Required. A value that represents the level of access that a group or role is granted to a custom object.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.

  This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## UserMembershipSharingRule

Represents a sharing rule to share members of a group with another group of users. It extends the OwnerSharingRule metadata type and inherits its `fullName`, `sharedFrom`, and `sharedTo` fields.

UserMembershipSharingRule is used by the `ownerRules` field in [UserSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#usersharingrules).

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

### userAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a group or role is granted for a user.
- **Possible values**:

  - `Read`
  - `Edit`

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
