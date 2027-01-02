---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f432675ac6a8dc2e80931a06f56f198ec5e69787ae9dc884cc96362028800db
title: SharingRules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sharingrules.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ec7917bd70ecb87548b26490e037e1de25adf28224d159542c415a03742a6df
products:
  - Salesforce Platform
---
# SharingRules

Represents the base container for sharing rules, which can be criteria-based, ownership-based, territory-based, or for guest user access. SharingRules enables you to share records with a set of users, using rules that specify the access level for the target user group.

For more information, see “Sharing Rules” in Salesforce Help.

In API version 33.0 and later, retrieving, deleting, or deploying of all sharing rules in an organization is available. Wildcard support is also available. You can’t retrieve, delete, or deploy manual sharing rules or sharing rules by their type (owner, criteria-based, territory, or guest user).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

In API version 33.0 and later, components are stored in the sharingRules folder and their file name matches the object name with the suffix `.sharingRules`. Criteria-based, owner-based, territory-based, and guest user sharing rules are all contained in a `object.sharingRule` file.

Before API version 33.0, SharingRules components are stored in their corresponding object directory and the file name matches the object name. For example, the `accountSharingRules` directory contains an `Account.sharingRules` file for account sharing rules. SharingRules for custom objects are stored in the `customObjectSharingRules` directory, which contains files with the `.sharingRules` extension such as `ObjA__c.sharingRules`, where ObjA refers to the developer name of a custom object type.

## Version

Introduced in API version 24.0.

SharingRules components are available in API version 24.0 and later, but these components are no longer available in API version 33.0 and later: AccountSharingRules, CampaignSharingRules, CaseSharingRules, ContactSharingRules, LeadSharingRules, OpportunitySharingRules, AccountTerritorySharingRules, CustomObjectSharingRules, UserSharingRules.

In API version 33.0 and later, use [SharingCriteriaRule](#sharingcriteriarule-type), [SharingOwnerRule](#sharingownerrule-type) and [SharingTerritoryRule](#sharingterritoryrule-type).

## Special Access Rules

As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object, and only users with the Manage Sharing permission can edit this object.

## Fields

### sharingCriteriaRules

- **Type:** [SharingCriteriaRule[]](#sharingcriteriarule-type)
- **Required:** No
- **Introduced:** API version 33.0
- **Description:** An array of criteria-based sharing rules.

### sharingGuestRules

- **Type:** [SharingGuestRule[]](#sharingguestrule-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** An array of guest user sharing rules.

### sharingOwnerRules

- **Type:** [SharingOwnerRule[]](#sharingownerrule-type)
- **Required:** No
- **Introduced:** API version 33.0
- **Description:** An array of ownership-based sharing rules.

### sharingTerritoryRules

- **Type:** [SharingTerritoryRule[]](#sharingterritoryrule-type)
- **Required:** No
- **Introduced:** API version 33.0
- **Description:** An array of territory-based sharing rules.

## AccountSharingRules Type

Represents the sharing rules for accounts. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** AccountCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** AccountOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## AccountTerritorySharingRules Type

Represents the sharing rules for account territories in the original territory management feature. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### rules

- **Type:** AccountTerritorySharingRule (enumeration of type string)[]
- **Required:** No
- **Description:** List that defines user membership-based rules. The list of acceptable values for the `sharedFrom` fields are:
- **Possible values:**
  - **territory**
  - **territoryAndSubordinates**

## CampaignSharingRules Type

Represents the sharing rules for campaigns. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** CampaignCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** CampaignOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## CaseSharingRules Type

Represents the sharing rules for cases. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** CaseCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** CaseOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## ContactSharingRules Type

Represents the sharing rules for contacts. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** ContactCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** ContactOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## CustomObjectSharingRules Type

Represents the sharing rules for custom objects. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** CustomObjectCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** CustomObjectOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## LeadSharingRules Type

Represents the sharing rules for leads. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** LeadCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** LeadOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## OpportunitySharingRules Type

Represents the sharing rules for opportunities. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** OpportunityCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### ownerRules

- **Type:** OpportunityOwnerSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## SharingCriteriaRule Type

Defines a criteria-based sharing rule.

### Parent Type

This type extends [SharingBaseRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingbaserule.md) and inherits its fields.

### Version

Introduced in API version 33.0.

### Fields

#### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** Advanced filter conditions that are specified for the sharing rule.

#### criteriaItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** An array of the boolean criteria (conditions) for the sharing rule.

#### includeRecordsOwnedByAll

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether records owned by users who can’t have an assigned role are included in the records shared (`true`) or not (`false`). Examples of users who can’t have an assigned role are high-volume users and system users such as automated process users.or Salesforce system users.

You can’t edit this field after the sharing rule is created.

## SharingGuestRule Type

Defines a guest user sharing rule. **note:** For SharingGuestRule, the `accessLevel` field can be set only to `Read`.

### Parent Type

This type extends [SharingBaseRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingbaserule.md) and inherits its fields.

### Version

Introduced in API version 47.0.

**note:** For SharingGuestRule, the `accessLevel` field can be set only to `Read` .

### Fields

#### booleanFilter

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Advanced filter conditions that are specified for the sharing rule.

#### criteriaItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** An array of the boolean criteria (conditions) for the sharing rule.

#### includeHVUOwnedRecords

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 52.0
- **Description:** Required. Indicates whether records owned by high-volume community or site users are included in the records shared (`true`) or not (`false`). By default, only records owned by authenticated users, guest users, and queues are included in sharing rules. This field has a default value of `false`. You can’t edit this field after the sharing rule is created.

## SharingOwnerRule Type

Defines an ownership-based sharing rule.

### Parent Type

This type extends [SharingBaseRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingbaserule.md) and inherits its fields.

### Version

Introduced in API version 33.0.

### Fields

#### sharedFrom

- **Type:** [SharedTo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharedto.md)
- **Required:** Yes
- **Description:** Required. Specifies the record owners.

If you’re using Sales Territories, use `modelName.territoryName` for the shared-to and shared-from `territory` and `territoryAndSubordinates` values on the SharedTo type, where:

- `modelName` equals the name of the active territory model in the API.
- `territoryName` equals the territory’s name in the API.

## SharingTerritoryRule Type

Defines a territory-based sharing rule.

### Parent Type

This type extends [SharingOwnerRule](#sharingownerrule-type) and inherits its fields.

### Version

Introduced in API version 33.0.

## UserSharingRules Type

Represents the sharing rules for users. With user sharing rules, you can share members of a group with members of another group. It extends the SharingRules metadata type and inherits its `fullName` field. Only available in API version 32.0 and earlier.

### Fields

#### criteriaBasedRules

- **Type:** UserCriteriaBasedSharingRule[]
- **Required:** No
- **Description:** List that defines user criteria-based rules.

#### membershipRules

- **Type:** UserMembershipSharingRule[]
- **Required:** No
- **Description:** List that defines user membership-based rules.

## Declarative Metadata Sample Definition

For retrieving sharing rules, see `package.xml` sample at SharingRules.

The following sample XML definition represents a criteria-based sharing rule in API version 33.0.

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <sharingCriteriaRules>
        <fullName>AccountCriteriaShareWithCEO</fullName>
        <accessLevel>Edit</accessLevel>
        <accountSettings>
            <caseAccessLevel>Read</caseAccessLevel>
            <contactAccessLevel>Edit</contactAccessLevel>
            <opportunityAccessLevel>Edit</opportunityAccessLevel>
        </accountSettings>
        <criteriaItems>
            <field>Name</field>
            <operation>startsWith</operation>
            <value>Test</value>
        </criteriaItems>
        <description>my account criteria rule description</description>
        <label>AccountCriteriaShareWithCEO</label>
        <sharedTo>
            <role>CEO</role>
        </sharedTo>
    </sharingCriteriaRules>
</SharingRules>
```

The following sample XML definition represents an ownership-based sharing rule in API version 33.0.

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <sharingOwnerRules>
        <fullName>MyCase</fullName>
        <accessLevel>Edit</accessLevel>
        <description>my case test owner sharing rule desc</description>
        <label>MyCase</label>
        <sharedFrom>
            <role>COO</role>
        </sharedFrom>
        <sharedTo>
            <role>CEO</role>
        </sharedTo>
    </sharingOwnerRules>
</SharingRules>
```

The following sample XML definition represents a territory-based sharing rule in API version 33.0.

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <sharingTerritoryRules>
        <fullName>MyAccountTerritoryRule</fullName>
        <accessLevel>Read</accessLevel>
        <accountSettings>
            <caseAccessLevel>None</caseAccessLevel>
            <contactAccessLevel>Read</contactAccessLevel>
            <opportunityAccessLevel>None</opportunityAccessLevel>
        </accountSettings>
        <description>MyAccountTerritoryRule desc</description>
        <label>MyAccountTerritoryRule</label>
        <sharedFrom>
            <territory>My_territory</territory>
        </sharedFrom>
        <sharedTo>
            <role>CEO</role>
        </sharedTo>
    </sharingTerritoryRules>
</SharingRules>
```

The following is the definition of two account owner-based sharing rules in API version 32.0 and earlier. The file name corresponds to `Account.sharingRules` under the `accountSharingRules` directory. In this definition, ownerRules corresponds to AccountOwnerSharingRule.

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountSharingRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <ownerRules>
        <fullName>G1Dev_G2New</fullName>
        <sharedFrom>
            <group>G1Dev</group>
        </sharedFrom>
        <sharedTo>
            <group>G2New</group>
        </sharedTo>
        <accountAccessLevel>Read</caseAccessLevel>
        <caseAccessLevel>None</caseAccessLevel>
        <contactAccessLevel>Read</contactAccessLevel>
        <name>G1Dev_G2New</name>
        <opportunityAccessLevel>Edit</opportunityAccessLevel>
    </ownerRules>
    <ownerRules>
        <fullName>G2New_R1New</fullName>
        <sharedFrom>
            <group>G2New</group>
        </sharedFrom>
        <sharedTo>
            <roleAndSubordinates>R1New</roleAndSubordinates>
        </sharedTo>
        <accountAccessLevel>Edit</accountAccessLevel>
        <caseAccessLevel>Read</caseAccessLevel>
        <contactAccessLevel>Edit</contactAccessLevel>
        <name>G2New_R1New</name>
        <opportunityAccessLevel>None</opportunityAccessLevel>
    </ownerRules>
</AccountSharingRules>
```

The following is the definition of a user criteria-based sharing rule and a user membership-based sharing rule in API version 32.0 and earlier. The file name corresponds to `User.sharingRules` under the `userSharingRules` directory.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserSharingRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <criteriaBasedRules>
        <fullName>shareUsers2</fullName>
        <sharedTo>
            <group>Asia_Division</group>
        </sharedTo>
        <criteriaItems>
            <field>FirstName</field>
            <operation>equals</operation>
            <value>John</value>
        </criteriaItems>
        <name>shareUsers2</name>
        <userAccessLevel>Read</userAccessLevel>
    </criteriaBasedRules>
    <membershipRules>
        <fullName>shareUsers1</fullName>
        <sharedTo>
            <group>South_America_Division</group>
        </sharedTo>
        <sharedFrom>
            <group>Asia_Division</group>
        </sharedFrom>
        <name>shareUsers1</name>
        <userAccessLevel>Read</userAccessLevel>
    </membershipRules>
</UserSharingRules>
```

The following shows a sample `package.xml` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ObjA__c.*</members>
        <name>SharingCriteriaRule</name>
    </types>
    <types>
        <members>ObjA__c.*</members>
        <name>SharingOwnerRule</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

