---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c1934bd21f10605853bc09a91a752d743f25f667423cec776fa6a645b619418
title: CriteriaBasedSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-cbsrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-cbsrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0773aba1dd0e6335df3fc55aac4e6bd06809dd44a6908a3b6051b5f05c5c83d6
products:
  - Salesforce Platform
---

# CriteriaBasedSharingRule

This component is removed as of API version 33.0 and is available in earlier versions only. Use [SharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md) instead. Represents a criteria-based sharing rule. CriteriaBasedSharingRule enables you to share records based on specific criteria.

It extends the [BaseSharingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-basesharingrule.md) metadata type and inherits its `sharedTo` field. For more information, see “Criteria-Based Sharing Rules Overview” in Salesforce Help.

**note:** You can’t create a CriteriaBasedSharingRule component directly. Use the child components instead.

## Declarative Metadata File Suffix and Directory Location

CriteriaBasedSharingRule components are stored within the `SharingRules` component in the `criteriaBasedRules` field.

## Version

CriteriaBasedSharingRule components are available in API version 24.0 and later.

## Special Access Rules

As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object, and only users with the Manage Sharing permission can edit this object.

## Fields

The following information assumes that you’re familiar with implementing sharing rules for standard objects and custom objects. For more information on these fields, see Sharing Settings in Salesforce Help.

### criteriaItems

- **Field Type**: [FilterItem](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md#filteritem)[]
- **Description**: List that represents the criteria for the sharing rule.
- **Possible values**:

  - `field`
  - `operation`
  - `value`

## AccountCriteriaBasedSharingRule

Represents a criteria-based sharing rule for accounts. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

AccountCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [AccountSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#accountsharingrules).

### accountAccessLevel

- **Field Type**: `ShareAccessLevelNoNone` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that the user or group has to the account.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### caseAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that the user or group has to cases associated with the account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

### contactAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that the user or group has to contacts associated with the account.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters.

  This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

### opportunityAccessLevel

- **Field Type**: `ShareAccessLevelNoAll` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a target group is granted for any associated opportunity.
- **Possible values**:

  - `None`
  - `Read`
  - `Edit`

## CampaignCriteriaBasedSharingRule

Represents a criteria-based sharing rule for campaigns. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

CampaignCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [CampaignSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#campaignsharingrules).

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### campaignAccessLevel

- **Field Type**: `ShareAccessLevelNoNone` (enumeration of type string)
- **Description**: Required. A value that represents the level of access that a target group is granted for a campaign.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## CaseCriteriaBasedSharingRule

Represents a criteria-based sharing rule for cases. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

CaseCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [CaseSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#casesharingrules).

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### caseAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access being granted for a case.
- **Possible values**:

  - `Read`
  - `Edit`

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## ContactCriteriaBasedSharingRule

Represents a criteria-based sharing rule for contacts. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

ContactCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [ContactSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#contactsharingrules).

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### contactAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of access being granted to the target group, role, or user for a contact.
- **Possible values**:

  - `Read`
  - `Edit`

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## LeadCriteriaBasedSharingRule

Represents a criteria-based sharing rule for leads. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

LeadCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [LeadSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#leadsharingrules).

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### leadAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of allowed access.
- **Possible values**:

  - `Read`
  - `Edit`

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## OpportunityCriteriaBasedSharingRule

Represents a criteria-based sharing rule for opportunities. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

OpportunityCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [OpportunitySharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#opportunitysharingrules).

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### opportunityAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the level of allowed access.
- **Possible values**:

  - `Read`
  - `Edit`

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## CustomObjectCriteriaBasedSharingRule

Represents a criteria-based sharing rule for custom objects. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

CustomObjectCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [CustomObjectSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#customobjectsharingrules).

### accessLevel

- **Field Type**: string
- **Description**: Required. A value that represents the type of allowed sharing.
- **Possible values**:

  - `Read`
  - `Edit`
  - `All`

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

## UserCriteriaBasedSharingRule

Represents a criteria-based sharing rule for users. It extends the CriteriaBasedSharingRule metadata type and inherits its `criteriaItems` field.

UserCriteriaBasedSharingRule is used by the `criteriaBasedRules` field in [UserSharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md#usersharingrules).

### booleanFilter

- **Field Type**: string
- **Description**: Represents the filter logic of the sharing rule.

### description

- **Field Type**: string
- **Description**: Represents the description of the sharing rule. Maximum of 1000 characters. This field is available in API version 29.0 and later.

### name

- **Field Type**: string
- **Description**: Required. Name for the sharing rule. Corresponds to **Label** in the user interface.

### userAccessLevel

- **Field Type**: `ShareAccessLevelReadEdit` (enumeration of type string)
- **Description**: Required. A value that represents the type of allowed sharing.
- **Possible values**:

  - `Read`
  - `Edit`

## Declarative Metadata Sample Definition

This example defines two owner-based sharing rules and one criteria-based sharing rule containing two criteria items. The file name corresponds to the Account.sharingRules file under the accountSharingRules directory.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<AccountSharingRules xmlns="http://soap.sforce.com/2006/04/metadata">
  <ownerRules>
    <fullName>G1Dev_G2New</fullName>
    <sharedTo>
      <group>G2New</group>
    </sharedTo>
    <sharedFrom>
      <group>G1Dev</group>
    </sharedFrom>
    <accountAccessLevel>Read</accountAccessLevel>
    <caseAccessLevel>None</caseAccessLevel>
    <contactAccessLevel>Read</contactAccessLevel>
  </ownerRules>
    <fullName>G2New_R1New</fullName>
    <sharedTo>
      <roleAndSubordinates>R1New</roleAndSubordinates>
    </sharedTo>
    <sharedFrom>
      <group>G2New</group>
    </sharedFrom>
    <accountAccessLevel>Edit</accountAccessLevel>
    <caseAccessLevel>Read</caseAccessLevel>
    <contactAccessLevel>Edit</contactAccessLevel>
    <name>G2New_R1New</name>
    <opportunityAccessLevel>None</opportunityAccessLevel>
  </ownerRules>
  <criteriaBasedRules>
    <fullName>AccountCriteria</fullName>
    <sharedTo>
      <group>G1</group>
    </sharedTo>
    <criteriaItems>
      <field>BillingCity</field>
      <operation>equals</operation>
      <value>San Francisco</value>
    </criteriaItems>
    <criteriaItems>
      <field>MyChkBox__c</field>
      <operation>notEqual</operation>
      <value>False</value>
    </criteriaItems>
    <accountAccessLevel>Read</accountAccessLevel>
    <booleanFilter>1 OR 2</booleanFilter>
    <caseAccessLevel>None</caseAccessLevel>
    <contactAccessLevel>Read</contactAccessLevel>
    <name>AccountCriteria</name>
    <opportunityAccessLevel>None</opportunityAccessLevel>
  </criteriaBasedRules>
</AccountSharingRules>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
