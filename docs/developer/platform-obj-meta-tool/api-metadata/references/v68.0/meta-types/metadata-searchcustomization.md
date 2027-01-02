---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0de5c2f179570132f3208bd7393b65391fd4fbc4cc60999f55c12ece9f967cb
title: SearchCustomization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-searchcustomization.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-searchcustomization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80d149e80c51e572d2261b725b59f6413489ce8457160ee629212e040049c09e
products:
  - Salesforce Platform
---
# SearchCustomization

Represents the configuration of search settings created in Search Manager. The configuration includes the search channel, searchable objects and fields, and rules to filter search results.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SearchCustomization components have the suffix `.searchCustomization` and are stored in the `searchCustomizations` folder.

## Version

Introduced in API version 61.0.

## Special Access Rules

Only users with the View Setup and Configuration permission can access this object, and only users with the Customize Application permission can edit it.

## Fields

### channel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The search channel that the configuration applies to.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the configuration.

### objectOverride

- **Type:** [SearchCustomizationObjectOverride[]](#searchcustomizationobjectoverride-type)
- **Required:** No
- **Description:** A list of object configurations.

### objectToAlwaysSearch

- **Type:** string[]
- **Required:** No
- **Description:** A list of the objects that are always searched for the user profile if the search channel is Einstein Global Search Bar.

### profile

- **Type:** string
- **Required:** No
- **Version:** Removed in API version 62.0 and later.
- **Description:** Specifies user profile if the search channel is Einstein Global Search Bar.

### selectedObject

- **Type:** string[]
- **Required:** No
- **Description:** A list of the objects that are selected in the configuration if the search channel is LWR Experience Sites.

### selectedProfile

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Specifies all user profiles that are associated with a Search configuration if the search channel is Einstein Global Search Bar.

## SearchCustomizationExplicitFilter Type

### Fields

#### fieldPath

- **Type:** string
- **Required:** No

#### type

- **Type:** string
- **Required:** Yes

## SearchCustomizationFieldOverride Type

Represents the configuration for a specific field within an object.

### Fields

#### fieldApiName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the field that the configuration is applied to.

#### searchable

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether the field is searchable (`true`) or not (`false`).

## SearchCustomizationObjectOverride Type

Represents the configuration for a specific object.

### Fields

#### explicitFilter

- **Type:** [SearchCustomizationExplicitFilter[]](#searchcustomizationexplicitfilter-type)
- **Required:** No

#### fieldOverride

- **Type:** [SearchCustomizationFieldOverride[]](#searchcustomizationfieldoverride-type)
- **Required:** No
- **Description:** A list of field configurations.

#### objectApiName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the object that the configuration is applied to.

#### rule

- **Type:** [SearchCustomizationRule[]](#searchcustomizationrule-type)
- **Required:** No
- **Description:** A list of rules applied to filter search results.

#### searchable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the object is searchable (`true`) or not (`false`).

## SearchCustomizationRule Type

Represents the rules defined in an object to filter search results.

### Fields

#### fieldApiName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The field that the rule applies to.

#### operator

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The operator for the rule.

#### ruleValue

- **Type:** [SearchCustomizationRuleValue[]](#searchcustomizationrulevalue-type)
- **Required:** No
- **Description:** A list of rule values.

## SearchCustomizationRuleValue Type

Represents the value of a rule used to filter search results.

### Fields

#### targetObjectApiName

- **Type:** string
- **Required:** No
- **Description:** The API name of the target object, in case the rule applies to a lookup field.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The value of the rule.

## Declarative Metadata Sample Definition

The following is an example of a SearchCustomization component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SearchCustomization xmlns="http://soap.sforce.com/2006/04/metadata">
    <channel>GlobalSearch</channel>
    <masterLabel>My_Standard_User_Configuration</masterLabel>
    <objectOverride>
        <fieldOverride>
            <fieldApiName>Description</fieldApiName>
            <searchable>false</searchable>
        </fieldOverride>
        <fieldOverride>
            <fieldApiName>Rating</fieldApiName>
            <searchable>true</searchable>
        </fieldOverride>
        <objectApiName>Account</objectApiName>
        <rule>
            <fieldApiName>My_Custom_Field__c</fieldApiName>
            <operator>ne</operator>
            <ruleValue>
                <value>Other</value>
            </ruleValue>
        </rule>
        <rule>
            <fieldApiName>Rating</fieldApiName>
            <operator>in</operator>
            <ruleValue>
                <value>Hot</value>
            </ruleValue>
            <ruleValue>
                <value>Warm</value>
            </ruleValue>
        </rule>
    </objectOverride>
    <objectOverride>
        <objectApiName>Asset</objectApiName>
        <searchable>false</searchable>
    </objectOverride>
    <objectOverride>
        <objectApiName>Contact</objectApiName>
        <rule>
            <fieldApiName>AccountId</fieldApiName>
            <operator>ne</operator>
            <ruleValue>
                <targetObjectApiName>Account</targetObjectApiName>
                <value>A Company</value>
            </ruleValue>
        </rule>
        <rule>
            <fieldApiName>DoNotCall</fieldApiName>
            <operator>eq</operator>
            <ruleValue>
                <value>false</value>
            </ruleValue>
        </rule>
    </objectOverride>
    <objectToAlwaysSearch>Account</objectToAlwaysSearch>
    <objectToAlwaysSearch>Contact</objectToAlwaysSearch>
    <objectToAlwaysSearch>My_Custom_Object__c</objectToAlwaysSearch>
    <objectToAlwaysSearch>Product2</objectToAlwaysSearch>
    <profile>standard</profile>
</SearchCustomization>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>SearchCustomization</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

