---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f1f69fb693bb4dcfb9f037a8165e9b5e7d688168d341103c5e648db638d9876
title: Territory2Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-territory2rule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-territory2rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b32829683bc9832c1d37a0cf89e9df95e2744176b194970ab64fddb5c3832f51
products:
  - Salesforce Platform
---
# Territory2Rule

Represents the metadata associated with a territory assignment rule associated with an object, such as Account. Available if Sales Territories has been enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Territory2Rule components have the suffix `territory2Rule` and are stored in the `rules` folder under the folder for the corresponding Territory2Model.

## Version

Introduced in API version 32.0.

## Special Access Rules

The Territory2Model object has a `State` field in SOAP API. States include `Planning`, `Active`, `Archived`, and several other states, such as `Cloning`, that indicate that a process is underway. Users who don’t have the Manage Territories permission can access rules that belong to the model in `Active` state. The Manage Territories permission is required for `deploy()` calls for all territory management entities, in addition to the permissions required by Metadata API. Using `retrieve()` without the Manage Territories permission returns only entities that belong to a Territory2Model in `Active` state. We recommend against retrieving without the Manage Territories permission because the call retrieves only partial data.

The SOAP API and the user interface require that a user attempting to create or edit a rule has field-level security access to the fields referenced in the rule item. This restriction is relaxed for Metadata API `deploy()` operations, as they require both Manage Territories and either the Modify Metadata Through Metadata API Functions or Modify All Data permissions.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the rule is active (`true`) or inactive (`false`). Via the API, active rules run automatically when object records are created and edited. The exception is when the value of the ` IsExcludedFromRealign` field on an object record is `true`, which prevents record assignment rules from evaluating that record.

### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** An advanced filter condition. For example: `(1 AND 2) OR 3`. Numbering must start at 1 and must be contiguous.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label for the rule.

### objectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The object that the rule is defined for. For API version 32.0, the only available object is Account.

### ruleItems

- **Type:** [Territory2RuleItem[]](#territory2ruleitem-type)
- **Required:** No
- **Description:** The items that define a rule’s the selection criteria, such as `Billing State` `equals` `California`.

## Territory2RuleItem Type

Represents the association of a rule item to a rule.

### Version

Introduced in API version 32.0.

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** The standard or custom object field that the rule item operates on.

#### operation

- **Type:** FilterOperation (enumeration of type string)
- **Required:** Yes
- **Description:** The criterion to apply for the rule item. For example: `equals` or `starts with`.
- **Possible values:**
  - **equals**
  - **notEqual**
  - **lessThan**
  - **greaterThan**
  - **lessOrEqual**
  - **greaterOrEqual**
  - **contains**
  - **notContain**
  - **startsWith**
  - **includes**
  - **excludes**
  - **within** — (`DISTANCE` criteria only)

#### value

- **Type:** string
- **Required:** No
- **Description:** The field value or values to evaluate. For example: if the field is `Billing ZIP/Postal Code`, a value could be `94105`.

## Declarative Metadata Sample Definition

The following example shows the definition of a Territory2RuleItem component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Territory2Rule xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Northern CA</label>
    <description>To capture northern CA based accounts</description>
    <objectType>Account</objectType>
    <active>True</active>
    <ruleItems>
        <field>BillingZip</field>
        <operation>contains</operation>
        <value><94105,94404,94536/value>
    </ruleItems>
    <ruleItems>
        <field>Industry</field>
        <operation>equals</operation>
        <value>IT</value>
    </ruleItems>
    <ruleItems>
        <field>someCustomField__c</field>
        <operation>greater_than</operation>
        <value>50000</value>
    </ruleItems>
    <booleanFilter>(1 OR 2) AND 3</booleanFilter>
</Territory2Rule>
```

The following is a `package.xml` sample. `FY13` and `FY14` represent names of territory models and demonstrate that rules can have *identical* developer names within *different* models. A wildcard character (*) in place of the model name can be used to retrieve all rules in all models in an org.

```
<?xml version="1.0" encoding="UTF-8"?> 
<Package xmlns="http://soap.sforce.com/2006/04/metadata"> 
        <types> 
            <members>FY13</members>
            <members>FY14</members> 
            <name>Territory2Model</name> 
        </types>
        
        <types>
            <members>FY13.AccRule1</members>
            <members>FY14.AccRule1</members>
            <name>Territory2Rule</name>
        </types>
        
        <version>68.0</version>
</Package>
```

## Usage

- A territory rule can have up to 10 rule items.
- The sort order of rule items is implicitly derived from the position of the rule items in the XML
- Rules can’t be run via Metadata API.
- Territory Management 2.0 components don’t support packaging or change sets and aren’t supported in CRUD calls.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

