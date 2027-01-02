---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8f4fff601ec79cebd3524173b29ba0bde6e588cd54420052cd2c10812897242
title: MatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-matchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-matchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3131e417f981384c4d04261851c20360d9f56b198b9ace144993b0e153ceaa6f
products:
  - Salesforce Platform
---
# MatchingRule

Represents a matching rule that is used to identify duplicate records.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Matching rule components have the `.matchingRule` suffix and are stored in the `matchingRules` folder. The name of the component file is the standard or custom object name that is associated with the matching rule.

In API version 39.0 and later, MatchingRule supports the Person Account object.

- The component file name is `PersonAccount.matchingRule`.
- The component directory is `matchingRules`.

## Version

Introduced in API version 33.0.

## Fields

### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** Specifies filter logic conditions.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the matching rule.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the matching rule.

### matchingRuleItems

- **Type:** [MatchingRuleItem[]](#matchingruleitem-type)
- **Required:** No
- **Description:** The criteria that make up a matching rule.

### ruleStatus

- **Type:** MatchingRuleStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The activation status of the matching rule. Values are:

- `Inactive`
- `Deactivating`
- `DeactivationFailed`
- `Active`
- `Activating`
- `ActivationFailed`

**important:** The only valid values you can declare when deploying a package are `Active` and `Inactive` .

## MatchingRuleItem Type

### Fields

#### blankValueBehavior

- **Type:** BlankValueBehavior (enumeration of type string)
- **Required:** No
- **Description:** Specifies how blank fields affect whether the fields being compared are considered matches. Valid values are:

- `MatchBlanks`
- `NullNotAllowed` (default)

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates which field to compare when determining if a record is similar enough to an existing record to be considered a match.

#### matchingMethod

- **Type:** MatchingMethod (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Defines how the fields are compared. Choose between the exact matching method and various fuzzy matching methods. Valid values are:

- `Exact`
- `FirstName`
- `LastName`
- `CompanyName`
- `Phone`
- `City`
- `Street`
- `Zip`
- `Title`

For details on each matching method, see “Matching Methods Used with Matching Rules” in the Salesforce Help.

## Declarative Metadata Sample Definition

The following is a sample XML definition of a matching rule. A matching rule can be associated with either a standard or a custom object.

```
<?xml version="1.0" encoding="UTF-8"?>
<MatchingRules xmlns="http://soap.sforce.com/2006/04/metadata">
<matchingRules>
<fullName>AccountMatchingRule</fullName>
<label>Matching rule for accounts</label>
<description>this is sample rule description</description>
<matchingRuleItems>
<blankValueBehavior>NullNotAllowed</blankValueBehavior>
<fieldName>BillingCity</fieldName>
<matchingMethod>City</matchingMethod>
</matchingRuleItems>

<matchingRuleItems>
<blankValueBehavior>NullNotAllowed</blankValueBehavior>
<fieldName>Name</fieldName>
<matchingMethod>CompanyName</matchingMethod>
</matchingRuleItems>

<ruleStatus>Inactive</ruleStatus>
</matchingRules>
</MatchingRules>
```

The following `package.xml` shows how to reference a matching rule by name. It specifies the type name of MatchingRule.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>Account.AccountMatchingRule</members>
<name>MatchingRule</name>
</types>
<version>68.0</version>
</Package>
```

The following `package.xml` shows how to reference all matching rules by specifying the plural MatchingRules type name and using a wildcard to include all members.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>*</members>
<name>MatchingRules</name>
</types>
<version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

