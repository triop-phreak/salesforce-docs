---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23cf4948d43ca7538fb599d784b595fe306fd01c2c589e2aea04a59e51424674
title: Audience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2727bfb87a043450faf6d8e6f3135749c7ca3a1e29c9b6bc4757153086bb2fd1
products:
  - Salesforce Platform
---

# Audience

Represents the audience in an Experience Builder site. An audience consists of different types of criteria, where the audience can be assigned and used for targeting in a site.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Audience components have the suffix `.audience` and are stored in the `audience` folder.

## Version

Introduced in API version 44.0.

## Special Access Rules

Access to the Audience type requires the AudienceMetadata permission. This permission is on by default for orgs that have Networks enabled.

Access to permission criteria for the Audience type requires the AudiencePermissionCriteria permission. This permission is available in API version 45.0 and later and is on by default for orgs that have Networks enabled.

## Fields

### audienceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the audience.

### container

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the site or org that contains the audience.

### criteria

- **Type:** [AudienceCriteria](#audiencecriteria-type)
- **Required:** Yes
- **Introduced:** API version 47.0
- **Description:** Required. Criteria in an audience.

### criterion

- **Type:** [AudienceCriterion[]](#audiencecriterion-type)
- **Required:** No
- **Description:** Removed. List of criteria in an audience.

This field is available in API version 44.0–46.0. In API version 47.0 and later, use `criteria` instead.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the audience.

### formula

- **Type:** string
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Formula used to determine the audience.

### formulaFilterType

- **Type:** FormulaFilterType (enumeration of type string)
- **Required:** No
- **Description:** Indicates the audience’s formula type.
- **Possible values:**
  - **AllCriteriaMatch**
  - **AnyCriterionMatches**
  - **CustomLogicMatches** — (available in API version 45.0 and later)

### isDefaultAudience

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the audience is the default audience (`true`) or not (`false`). This field is available and required in API version 48.0. In API version 49.0 and later, this field is optional.

The default audience file name is of format `Default_Network Name.audience`.

### targets

- **Type:** [PersonalizationTargetInfos](#personalizationtargetinfos-type)
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Targets for the audience.

## AudienceCriteria Type

Represents criteria for an audience. This subtype is available in API version 47.0 and later.

### Fields

#### criterion

- **Type:** [AudienceCriterion[]](#audiencecriterion-type)
- **Required:** No
- **Description:** List of criteria for an audience. An audience can have up to 100 criteria.

## AudienceCriteriaValue Type

Represents the value of a criterion in an audience. For a list of AudienceCriteriaValue fields that you can use with each AudienceCriterion `type` field value, see this table.

### Fields

#### audienceDeveloperName

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Developer name of the audience. You can use this field only when the value of the AudienceCriterion `type` field is `Audience`.

#### city

- **Type:** string
- **Required:** No
- **Description:** City of a user. You can use this field only when the value of the AudienceCriterion `type` field is `GeoLocation`.

#### country

- **Type:** string
- **Required:** No
- **Description:** Country of a user. You can use this field only when the value of the AudienceCriterion `type` field is `GeoLocation`.

#### domain

- **Type:** string
- **Required:** No
- **Description:** Domain of a user. You can use this field only when the value of the AudienceCriterion `type` field is `Domain`.

#### entityField

- **Type:** string
- **Required:** No
- **Description:** Field of an object. You can use this field only when the value of the AudienceCriterion `type` field is `FieldBased`.

#### entityType

- **Type:** string
- **Required:** No
- **Description:** Type of object. You can use this field only when the value of the AudienceCriterion `type` field is `FieldBased`.

#### fieldValue

- **Type:** string
- **Required:** No
- **Description:** Value of a field. You can use this field only when the value of the AudienceCriterion `type` field is `FieldBased`.

#### isEnabled

- **Type:** string
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Indicates whether the permission is enabled (`true`) or not (`false`) for a user. You can use this field used only when the value of the AudienceCriterion `type` field is `Permission`.

#### permissionName

- **Type:** string
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Valid API name of a standard user or custom permission. You can use this field only when the value of the AudienceCriterion `type` field is `Permission`.

#### permissionType

- **Type:** string
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Type of permission. Valid values are `Standard` and `Custom`. You can use this field only when the value of the AudienceCriterion `type` field is `Permission`.

#### profile

- **Type:** string
- **Required:** No
- **Description:** Profile of a user. You can use this field only when the value of the AudienceCriterion `type` field is `Profile`.

#### subdivision

- **Type:** string
- **Required:** No
- **Description:** Subdivision of a user. You can use this field only when the value of the AudienceCriterion `type` field is `GeoLocation`.

### AudienceCriterion Type and AudienceCriteriaValue Fields

<a id="meta_audience/AudCritTypeAudCritValueTable"></a>

This table summarizes which AudienceCriteriaValue fields you can use with the different AudienceCriterion `type` field values.

| AudienceCriterion Type | AudienceCriteriaValue Fields |
| --- | --- |
| `GeoLocation` | `city`<br>`country`<br>`subdivision` |
| `Domain` | `domain` |
| `Profile` | `profile` |
| `FieldBased` | `entityField`<br>`entityType`<br>`fieldValue` |
| `Permission` | `isEnabled`<br>`permissionName`<br>`permissionType` |
| `Audience` | `audienceDeveloperName` |

## AudienceCriterion Type

Represents a criterion for an audience.

### Fields

#### criteriaNumber

- **Type:** int
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** The number associated with the criterion in a formula, for example (1 AND 2) OR 3.

#### criterionValue

- **Type:** [AudienceCriteriaValue](#audiencecriteriavalue-type)
- **Required:** No
- **Description:** The value of the criterion.

#### operator

- **Type:** AudienceCriterionOperator (enumeration of type string)
- **Required:** No
- **Description:** The operator associated with this criterion.
- **Possible values:**
  - **Equal**
  - **NotEqual**
  - **GreaterThan**
  - **GreaterThanOrEqual**
  - **LessThan**
  - **LessThanOrEqual**
  - **Contains**
  - **StartsWith**
  - **Includes** — (available in API version 45.0 and later)
  - **NotIncludes** — (available in API version 45.0 and later)

#### type

- **Type:** AudienceCriterionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. For a list of AudienceCriteriaValue fields that you can use with each AudienceCriterion `type` field value, see this table.
- **Possible values:**
  - **GeoLocation**
  - **Domain**
  - **Profile**
  - **FieldBased**
  - **Permission** — (available in API version 45.0 and later)
  - **Default** — (available in API version 47.0 and later)
  - **Audience** — (available in API version 53.0 and later)

## PersonalizationTargetInfo Type

Represents a target for an audience. This subtype is available in API version 47.0 and later.

### Fields

#### groupName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Group name of the target. Groups bundle related target and audience pairs. You can have up to 2,000 groups and 500 targets per group.

To determine the target group name, see [Communities dev personalization names](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_personalization_names.htm) in the Experience Cloud Developer Guide.

#### priority

- **Type:** int
- **Required:** No
- **Description:** Priority of the target. Within a group, priority determines which target is returned when the user matches more than one audience.

#### targetType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of target, indicating the nature of the data being targeted. Supported values include:

You can have up to 2,500 `ExperienceVariation` targets and 25,000 record targets.

For more information on the `ExperienceVariation` target type, see [ExperienceBundle](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-experiencebundle.md).
- **Possible values:**
  - **ExperienceVariation** — (API version 47.0 and later)
  - **NavigationLinkSet** — (API version 49.0 and later)
  - **Report** — (API version 49.0 and later)
  - **Dashboard** — (API version 49.0 and later)

#### targetValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. Value of the target, which is the developer name of the experience variation, such as `ContactSupport_ContactSupportFor​California_Page` for a page variation.

To determine the target developer name, see [Communities dev personalization names](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_personalization_names.htm) in the Experience Cloud Developer Guide.

## PersonalizationTargetInfos Type

Represents targets for an audience. This subtype is available in API version 47.0 and later.

When deploying an audience, you must include [ExperienceBundle](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-experiencebundle.md) in your package to support experience variation targets.

### Fields

#### target

- **Type:** [PersonalizationTargetInfo[]](#personalizationtargetinfo-type)
- **Required:** No
- **Description:** List of targets for an audience.

## Declarative Metadata Sample Definition

The following is an example of an Audience component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Audience xmlns="http://soap.sforce.com/2006/04/metadata">
    <audienceName>Audience Metadata</audienceName>
    <container>Customer</container>
    <criteria>
        <criterion>
            <criteriaNumber>1</criteriaNumber>
            <criterionValue>
                <country>United States</country>
                <subdivision>Nevada</subdivision>
            </criterionValue>
            <operator>Equal</operator>
            <type>GeoLocation</type>
        </criterion>
        <criterion>
            <criteriaNumber>2</criteriaNumber>
            <criterionValue>
                <profile>customer community user</profile>
            </criterionValue>
            <operator>Equal</operator>
            <type>Profile</type>
        </criterion>
        <criterion>
            <criteriaNumber>3</criteriaNumber>
            <criterionValue>
                <domain>sampledomain.example.com</domain>
            </criterionValue>
            <operator>Equal</operator>
            <type>Domain</type>
        </criterion>
        <criterion>
            <criteriaNumber>4</criteriaNumber>
            <criterionValue>
                <entityField>Manager.Profile.CreatedBy.Contact.MailingCountry</entityField>
                <entityType>User</entityType>
                <fieldValue>USA</fieldValue>
            </criterionValue>
            <operator>StartsWith</operator>
            <type>FieldBased</type>
        </criterion>
        <criterion>
            <criteriaNumber>5</criteriaNumber>
            <criterionValue>
                <entityField>RecordTypeId</entityField>
                <entityType>CollaborationGroup</entityType>
                <fieldValue>CollaborationGroup.Group_RT2</fieldValue>
            </criterionValue>
            <operator>Equal</operator>
            <type>FieldBased</type>
        </criterion>
        <criterion>
            <criteriaNumber>6</criteriaNumber>
            <criterionValue>
                <isEnabled>true</isEnabled>
                <permissionName>ManageUsers</permissionName>
                <permissionType>Standard</permissionType>
            </criterionValue>
            <operator>Equal</operator>
            <type>Permission</type>
        </criterion>
        <criterion>
            <criteriaNumber>7</criteriaNumber>
            <criterionValue>
                <isEnabled>false</isEnabled>
                <permissionName>NamespaceXYZ__CustomPermABC</permissionName>
                <permissionType>Custom</permissionType>
            </criterionValue>
            <operator>Equal</operator>
            <type>Permission</type>
        </criterion>
        <criterion>
            <criteriaNumber>8</criteriaNumber>
            <criterionValue>
                <audienceDeveloperName>Audience1</audienceDeveloperName>
            </criterionValue>
            <operator>Equal</operator>
            <type>Audience</type>
        </criterion>
    </criteria>
    <formula>1 AND (2 OR 3 OR 4 OR 5 OR 6 OR 7) AND 8</formula>
    <formulaFilterType>CustomLogicMatches</formulaFilterType>
    <isDefaultAudience>false</isDefaultAudience>
    <targets>
        <target>
            <groupName>c194d79c-5c6b-4c6a-8d14-0e7042564355$#$Branding</groupName>
            <priority>1</priority>
            <targetType>ExperienceVariation</targetType>
            <targetValue>Customer_Service_testBrandingSet_Branding</targetValue>
        </target>
    </targets>
</Audience>
```

## Usage

You can’t use Metadata API to delete an audience.

In API version 47.0 and later, you can’t create an audience without criteria.

The list of targets provided in the input for an audience is considered the state of target assignments that you want. For example, see the following information for deleting, creating, and updating targets.

If you don’t have a default audience, updating targets can result in the UI erroneously showing a target assigned to the default audience. The target assignment data in the API is correct. To work around the UI issue, temporarily assign another target to the default audience and then delete it.

Personalization using audience targeting varies what the user can see in the browser but doesn’t secure data in any way. To prevent users accessing sensitive data, use standard Salesforce security features, such as sharing rules and permission sets.

- **Delete targets**: To delete a single target from an audience, deploy the entire list of targets for the audience minus the one that you want to delete.

 To delete all the targets from an audience, deploy the audience with empty targets tags. For example:

 ```
 <?xml version="1.0" encoding="UTF-8"?>
 <Audience
 xmlns="http://soap.sforce.com/2006/04/metadata">
 <audienceName>testAudience</audienceName>
 <container>testContainer</container>
 <criteria>
 <criterion>
 <criteriaNumber>1</criteriaNumber>
 <criterionValue>
 <country>United States</country>
 <subdivision>Nevada</subdivision>
 </criterionValue>
 <operator>Equal</operator>
 <type>GeoLocation</type>
 </criterion>
 </criteria>
 <formulaFilterType>AllCriteriaMatch</formulaFilterType>
 <isDefaultAudience>false</isDefaultAudience>
 <targets>
 </targets>
 </Audience>
 ```
- **Update an audience without updating targets**: To update an audience without updating targets, deploy the audience without targets tags. For example:

 ```
 <?xml version="1.0" encoding="UTF-8"?>
 <Audience
 xmlns="http://soap.sforce.com/2006/04/metadata">
 <audienceName>testAudience</audienceName>
 <container>testContainer</container>
 <criteria>
 <criterion>
 <criteriaNumber>1</criteriaNumber>
 <criterionValue>
 <country>United States</country>
 <subdivision>Nevada</subdivision>
 </criterionValue>
 <operator>Equal</operator>
 <type>GeoLocation</type>
 </criterion>
 </criteria>
 <formulaFilterType>AllCriteriaMatch</formulaFilterType>
 <isDefaultAudience>false</isDefaultAudience>
 </Audience>
 ```
- **Create targets**: To create a target, deploy the entire list of targets for the audience plus the one that you want to create.
- **Update the priority of a target**: To change the priority of a target within an audience, deploy the entire list of targets for the audience with the new priority values for the targets.

 To change the priority of a target that affects priority in another audience, deploy both audiences with their entire list of targets with the new priority values for the targets.
- **Update the target assignment for an audience**: To reassign a target to a new audience, deploy both audiences with their entire list of targets. Deploy one list with the target removed, and the other list with the target added.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

