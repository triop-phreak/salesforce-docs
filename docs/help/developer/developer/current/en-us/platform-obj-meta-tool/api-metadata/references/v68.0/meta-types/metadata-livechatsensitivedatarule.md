---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b21844ba10e1a7478cfdeeb82e642a9c3f4b91f4b2ad666085312ee26a0a0489
title: LiveChatSensitiveDataRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-livechatsensitivedatarule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-livechatsensitivedatarule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7076f82323a6e2278fcd6151129b36384f8cf3e54393548a4e2c78512029dacf
products:
  - Salesforce Platform
---
# LiveChatSensitiveDataRule

Represents a rule for masking or deleting data of a specified pattern. Written as a regular expression (regex).

Use this object to mask or delete data of specified patterns, such as credit card, social security, phone and account numbers, or even profanity.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LiveChatSensitiveDataRule components have the suffix `.liveChatSensitiveDataRule` and are stored in the `liveChatSensitiveDataRule` folder.

## Version

Introduced in API version 35.0.

## Fields

### actionType

- **Type:** SensitiveDataActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The action to take on the text when the sensitive data rule is triggered. Possbile values are:
- **Possible values:**
  - **Remove**
  - **Replace**

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the sensitive data rule—for example, “Block social security numbers.”

### enforceOn

- **Type:** int
- **Required:** Yes
- **Description:** Required. Determines the roles on which the rule is enforced. The value is determined using bitwise OR operation. There are seven possible values:

1. Rule enforced on Agent
2. Rule enforced on Visitor
3. Rule enforced on Agent and Visitor
4. Rule enforced on Supervisor
5. Rule enforced on Agent and Supervisor
6. Rule enforced on Visitor and Supervisor
7. Rule enforced on Agent, Visitor, and Supervisor

### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Specifies whether a sensitive data rule is active (`true`) or not (`false`). Default value (if none is provided) is `false`.

### pattern

- **Type:** string
- **Required:** Yes
- **Description:** Required. The pattern of text blocked by the rule. Written as a JavaScript regular expression (regex).

### priority

- **Type:** int
- **Required:** Yes

### processingType

- **Type:** SensitiveDataRuleProcessing (enumeration of type string)
- **Required:** Yes

### replacement

- **Type:** string
- **Required:** No
- **Description:** The string of characters that replaces the blocked text (if `ActionType` `Replace` is selected).

### version

- **Type:** SensitiveDataRuleVersion (enumeration of type string)
- **Required:** Yes

## Declarative Metadata Sample Definition

The following is an example of a LiveChatSensitiveDataRule component.

```
<LiveChatSensitiveDataRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionType>REPLACE</actionType>
    <enforceOn>7</enforceOn> 
    <isEnabled>true</isEnabled> 
    <pattern>[aeiou]</pattern> 
    <replacement>œ</replacement>
</LiveChatSensitiveDataRule>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <!-- To be used from support.liveagent.testsuite.unifiedouting.testDeployButtonMDAPIWithExistingQueue -->
    <apiAccessLevel>Unrestricted</apiAccessLevel>

    <types>        
        <members>Change_For_all</members>    
        <name>LiveChatSensitiveDataRule</name>
    </types>

    <version>35.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

