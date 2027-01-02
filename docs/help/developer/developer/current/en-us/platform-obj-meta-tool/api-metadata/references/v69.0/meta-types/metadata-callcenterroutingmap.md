---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de0f46f308b13f02da02e69d695cf568cdb38594d37638f1172db85bbe3d0a3a
title: CallCenterRoutingMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-callcenterroutingmap.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-callcenterroutingmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69979984b0a472d2f22a5c24a05a6aee3b869ba7b35c875f74bea5e0f138baea
products:
  - Salesforce Platform
---

# CallCenterRoutingMap

Represents the mapping between a user or queue in a Salesforce org to a user or queue in an external system’s call center.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CallCenterRoutingMap components have the suffix `.callCenterRoutingMap` and are stored in the `callCenterRoutingMaps` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

This type requires Contact Center Admin, Contact Center Admin (Partner Telephony), Contact Center Supervisor, or Manage Call Centers permission.

## Fields

### callCenter

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Reference to a call center.

### developerName

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The developer name is a combination of the Salesforce user ID or queue name, and the `callCenter` value, with an underscore between these two values.
- **Possible values:**
  - **[SALESFORCE_USER_ID]_[CALL_CENTER]**
  - **[SALESFORCE_QUEUE_NAME]_[CALL_CENTER]**

### externalId

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Unique identifier for the external system’s user or queue.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the CallCenterRoutingMap.

### quickConnect

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The Amazon Connect QuickConnectId ARN used to determine agent availability for Omni-Channel call transfers.

### referenceRecord

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Lookup field to a Salesforce user or queue.

## Declarative Metadata Sample Definition

The following is an example of a CallCenterRoutingMap component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CallCenterRoutingMap xmlns="http://soap.sforce.com/2006/04/metadata">
    <callCenter>ExampleCallCenter</callCenter>
<developerName>User_001ABC00000FjYIIA0_04vZ6000000Cagl</developerName>
<externalId>arn:aws:connect:ap-northeast-1:484907484500:instance/examplestring-9c18-4aa5-b5fe-cda6f34d99a0/agent/a69f7afe-5b04-4aa8-b5ee-108a84d0f504</externalId>
    <masterLabel>001ABC00000FjYIIA0</masterLabel>
    <referenceRecord>example.d2b87b8182fa@salesforce.com</referenceRecord>
</CallCenterRoutingMap>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>User_001ABC00000FjYIIA0_04vZ6000000Cagl</members>
        <name>CallCenterRoutingMap</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

