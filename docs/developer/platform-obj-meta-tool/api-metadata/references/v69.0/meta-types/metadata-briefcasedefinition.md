---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17decfa5b1d4b5fe991edd5f3fc1f956d0e9b1b6ceddf9affbd0afcdcc8e94c3
title: BriefcaseDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-briefcasedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-briefcasedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeca26288b7a1b374629bb8449ac663a3dc73c50192f1f15fa5f4dda55ad5fdc
products:
  - Salesforce Platform
---

# BriefcaseDefinition

Represents a briefcase definition. A briefcase makes selected records available for specific users and groups to view when they’re offline in the Salesforce Field Service mobile app for iOS and Android.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BriefcaseDefinition components have the suffix `.briefcaseDefinition` and are stored in the `briefcaseDefinitions` folder.

## Version

Introduced in API version 50.0.

## Fields

### briefcaseRules

- **Type:** [BriefcaseRule[]](#briefcaserule-type)
- **Required:** No
- **Description:** A list of rules that specify which records are included in the briefcase.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the briefcase.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the briefcase is active by default (`true`) or inactive (`false`). Activate a briefcase to make the selected records available to assignees.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the briefcase name that appears in the Salesforce user interface.

### type

- **Type:** BriefcaseType (enumeration of type string)
- **Required:** No
- **Description:** Applies if multiple briefcase types are available in your org. Valid values include:
- **Possible values:**
  - **Standard** — Standard briefcase that can be used with priming APIs.
  - **HighVolume** — Increased capacity briefcase that’s used with performance priming in the Salesforce Field Service mobile app.
  - **MobileAppSync** — Automatically generated briefcase that’s used for performance priming in the Salesforce Field Service mobile app.

## BriefcaseRule Type

Represents a rule that specifies records to be included in the BriefcaseDefinition.

### Fields

#### briefcaseRuleFilters

- **Type:** [BriefcaseRuleFilter[]](#briefcaserulefilter-type)
- **Required:** No
- **Description:** A list of filters on a rule.

#### filterLogic

- **Type:** string
- **Required:** No
- **Description:** The filter logic for record selection, for example, `1 AND 2` where 1 and 2 correspond to filter 1 and filter 2. Filter logic operators include `AND` and `OR`.

#### isAscendingOrder

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the records should be sorted in ascending order (`true`) or descending order (`false`).

#### isRelatedFilesRule

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 63.0 and later.
- **Description:** Indicates whether the briefcase rule is part of a hierarchical set of rules that configure the offline priming of file attachments. Available only for the Offline App (Salesforce Mobile App Plus).

To configure the offline priming of file attachments, create a set of four hierarchical briefcase rules:

- A rule with `targetEntity` set to the object with the file attachments at the first level
- A rule with `targetEntity` set to `ContentDocumentLink` at the second level
- A rule with `targetEntity` set to `ContentDocument` at the third level
- A rule with `targetEntity` set to `ContentVersion` at the fourth level

See the Declarative Metadata Sample Definition section for an example briefcase definition that configures the offline priming of file attachments.

The `ContentDocumentLink`, `ContentDocument`, and `ContentVersion` rules must all have `isRelatedFilesRule` set to `true`. To delete a briefcase configuration for file attachments, you must delete the `ContentDocumentLink` rule and all of its nested rules. You can’t delete a single rule within the hierarchy of `ContentDocumentLink`, `ContentDocument`, and `ContentVersion` rules.

When `isRelatedFilesRule` is set to true, you must use the `recordLimit` field to limit the number of file attachments returned by a briefcase rule. Apply the same `recordLimit` value across the `ContentDocumentLink`, `ContentDocument`, and `ContentVersion` rules. You can optionally filter file attachments by file size and file type through Briefcase Builder in Setup.

After you set a value for `isRelatedFilesRule`, you can no longer modify the field. The value that you set persists for the life of the rule.

#### orderBy

- **Type:** string
- **Required:** No
- **Description:** The field to order the records by, which determines how the records can be sorted. For example, Account Name or Created By.

#### queryScope

- **Type:** [FilterScope (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-listview.md#filterscope-type)
- **Required:** No
- **Description:** A group of records to restrict the scope of this rule. Valid values include:

The `AssignedToMe` scope is supported for the ServiceAppointment object only.
- **Possible values:**
  - **Everything**
  - **AssignedToMe**
  - **Mine**

#### recordLimit

- **Type:** int
- **Required:** No
- **Description:** The maximum number of records for an object on the briefcase rule. The maximum is 50,000 records that meet the criteria. However, the records returned by one briefcase rule must fit within the maximum limit of 50,000 records across active briefcases. If there are more records that match the criteria than the record limit allows, the `orderBy` field determines which records are returned.

#### relatedRules

- **Type:** [BriefcaseRule[]](#briefcaserule-type)
- **Required:** No
- **Description:** A list of rules that are related to the current rule.

#### relationshipField

- **Type:** string
- **Required:** No
- **Description:** Required for `relatedRules`. Defines the Salesforce object field that relates the `relatedRules` field to another `relatedRules` field or the `briefcaseRules` field on the BriefcaseDefinition metadata type that it's nested in. For example, an Account object rule can be related to a Contact object rule using the Account ID object field. In this example, the value for the related rule's `relationshipField` is `AccountID`.

#### relationshipType

- **Type:** BriefcaseRuleRelationshipType (enumeration of type string)
- **Required:** No
- **Description:** Required for `relatedRules`. Defines the relationship between the `relatedRules` field and another `relatedRules` field or the `briefcaseRules` field on the BriefcaseDefinition metadata type that it's nested in. Valid values include:
- **Possible values:**
  - **ParentToChild**
  - **ChildToParent**

#### targetEntity

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the standard object, custom object, or custom metadata type that the briefcase rule selects records from.

If the `targetEntity` is a custom metadata type, the briefcase rule can’t include any other fields. You can add only one briefcase rule for the same custom metadata type in a briefcase. Custom metadata types are supported as the `targetEntity` for top-level rules only–you can’t create a related rule with `targetEntity` as a custom metadata type.

## BriefcaseRuleFilter Type

Specifies filter criteria for a BriefcaseRule.

### Fields

#### filterOperator

- **Type:** BriefcaseFilterOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The comparison operator for this rule filter. Capitalization matters with date filter operators. Be sure to specify date literals in uppercase. Some valid date literals include TODAY, YESTERDAY and TOMORROW.

Valid values include:
- **Possible values:**
  - **d** — Ends with
  - **e** — Equals
  - **g** — Greater than
  - **h** — Greater than or equal
  - **l** — Less than
  - **m** — Less than or equal
  - **n** — Not equals. This value is applicable only when `filterValue` is empty.
  - **s** — Starts with

#### filterSeqNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. The filter number. When you apply multiple filters, the filters are numbered sequentially, 1, 2, 3, and so on.

#### filterValue

- **Type:** string
- **Required:** No
- **Description:** The value that the field and criteria evaluate. For example, `true` or `false` for a boolean field whose criteria or filter operator is Equals.

Be sure to specify date literals in uppercase. Some valid date literals include TODAY, YESTERDAY and TOMORROW.

For `targetEntityField` values that accept a user ID, such as `OwnerId` or `CreatedById`, enter `$User.Id` to pass the ID of the user making the request.

To evaluate `targetEntityField `by whether the field is empty or not empty, leave `filterValue` blank and set `filterOperator `to `e` (equals) or `n` (not equals).

#### targetEntityField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the field to filter by. This field is from the `targetEntity` on BriefcaseRule. Compound fields aren't supported. Fields encrypted with deterministic encryption can be used in filters with equals and not equals operators.

## Declarative Metadata Sample Definition

The following is an example of a BriefcaseDefinition component for account records.

The following is an example definition of a briefcase definition. If you include a rule filter, you must include a filter logic.

```
<?xml version="1.0" encoding="UTF-8"?>
<BriefcaseDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <briefcaseRules>
        <briefcaseRuleFilters>
           <filterOperator>g</filterOperator>
           <filterSeqNumber>1</filterSeqNumber>
           <filterValue>50000.00</filterValue>
           <targetEntityField>AnnualRevenue</targetEntityField>
        </briefcaseRuleFilters>
        <briefcaseRuleFilters>
            <filterOperator>l</filterOperator>
            <filterSeqNumber>2</filterSeqNumber>
            <filterValue>50</filterValue>
            <targetEntityField>NumberOfEmployees</targetEntityField>
        </briefcaseRuleFilters>
        <filterLogic>1 AND 2</filterLogic>
        <isAscendingOrder>false</isAscendingOrder>
        <orderBy>NumberOfEmployees</orderBy>
        <queryScope>Everything</queryScope>
        <recordLimit>1000</recordLimit>
        <targetEntity>Account</targetEntity>
    </briefcaseRules>
    <description>Account Briefcase</description>
    <isActive>true</isActive>
    <masterLabel>Account With Standard Fields</masterLabel>
</BriefcaseDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>AccountWithCustomFields</members>
        <name>BriefcaseDefinition</name>
    </types>
    <version>49.0</version>
</Package>
```

This example briefcase definition configures the offline priming of file attachments for the WorkOrder object. Files Priming is available only for the Offline App (Salesforce Mobile App Plus).

```
<?xml version="1.0" encoding="UTF-8"?>
<BriefcaseDefinition xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
   <briefcaseRules>
       <isAscendingOrder>false</isAscendingOrder>
       <orderBy>SystemModstamp</orderBy>
       <queryScope>Everything</queryScope>
       <recordLimit>25</recordLimit>
       <targetEntity>WorkOrder</targetEntity>
       <relatedRules>
           <targetEntity>ContentDocumentLink</targetEntity>
           <relationshipField>LinkedEntityId</relationshipField>
           <relationshipType>ParentToChild</relationshipType>
           <isAscendingOrder>false</isAscendingOrder>
           <isRelatedFilesRule>true</isRelatedFilesRule>
           <queryScope>Everything</queryScope>
           <recordLimit>2</recordLimit>
           <relatedRules>
               <targetEntity>ContentDocument</targetEntity>
               <relationshipField>ContentDocumentId</relationshipField>
               <relationshipType>ChildToParent</relationshipType>
               <isAscendingOrder>false</isAscendingOrder>
               <isRelatedFilesRule>true</isRelatedFilesRule>
               <queryScope>Everything</queryScope>
               <recordLimit>2</recordLimit>
               <relatedRules>
                   <targetEntity>ContentVersion</targetEntity>
                   <relationshipField>ContentDocumentId</relationshipField>
                   <relationshipType>ParentToChild</relationshipType>
                   <isAscendingOrder>false</isAscendingOrder>
                   <isRelatedFilesRule>true</isRelatedFilesRule>
                   <queryScope>Everything</queryScope>
                   <recordLimit>2</recordLimit>
               </relatedRules>
           </relatedRules>
       </relatedRules>
   </briefcaseRules>
   <description xsi:nil="true"/>
   <isActive>true</isActive>
   <masterLabel>WorkOrder with Related Files</masterLabel>
</BriefcaseDefinition>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## Usage

Briefcase objects are available in orgs that have Briefcase Builder and Field Service enabled.

