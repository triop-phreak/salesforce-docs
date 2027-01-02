---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ffb0a57507b1a89579b40f270f6231fc8796693c4f851ec7bc24efaac7893b0
title: ConvIntelligenceSignalRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-convintelligencesignalrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-convintelligencesignalrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09348184ec91ddc681ef70b0ab88f1a88be3e8c004318ea33a199a3e5ea41fcc
products:
  - Salesforce Platform
---

# ConvIntelligenceSignalRule

Represents the conversation intelligence signal rule. The rule triggers actions based on real-time intelligence signals from your telephony system or keywords mentioned by support reps or customers. The rule contains a set of conditions (subrules) and the filter logic used to evaluate those conditions to determine whether to trigger actions.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ConvIntelligenceSignalRule components have the suffix `.ConvIntelligenceSignalRule` and are stored in the `ConvIntelligenceSignalRule` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

This type requires an add-on license for Service Cloud Voice for Amazon Connect, Service Cloud Voice for Partner Telephony with Amazon Connect, Service Cloud Voice for Partner Telephony, or Digital Engagement.

## Fields

### actionType

- **Type:** ConvIntelligenceActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The conversation intelligence signal type. Values are:
- **Possible values:**
  - **AlertSupervisor** — Sends an alert to the supervisor.
  - **AlertSupervisorAndAgent** — Sends an alert to the rep and supervisor.
  - **LaunchFlow** — Triggers an auto-launched flow. If set, also set `ActionValue`.
  - **LaunchNBA** — Recommends the next best action to the rep.

### actionValue

- **Type:** string
- **Required:** No
- **Description:** Action to perform based on the `actionType` specified.

If `actionType` is set to LaunchFlow, this value is the `developerName` of the flow to be launched. For example, EmailAlert.

For all other `actionType` values, don’t set this parameter.

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the conversation intelligence signal rule is active (`true`) or inactive (`false`). The default value is `false`.

### channelAddressIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. ID (`ChannelAddressIdentifier`) of the Messaging channel or name (`InternalName`) of the Voice channel.

### channelType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Channel type.

For Messaging,

For Voice, set this parameter to `Phone`.
- **Possible values:**
  - **AppleBusinessChat** — Represents Apple Messages for Business.
  - **Custom** — Represents Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS.
  - **EmbeddedMessaging** — Represents Messaging for In-App and Web.
  - **Facebook**
  - **Text**
  - **WhatsApp**

### criteria

- **Type:** string
- **Required:** Yes
- **Description:** Required. Filter logic applied to the rule conditions (subrules). For example, ((1 AND 2) OR 3). The numbers in the formula are derived from the `ConvIntelligenceSignalSubRule.order` value plus 1. For example, filter logic (1 AND 2) is calculated by adding the first condition (`order`=0) with the second condition (`order`=1).

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of the conversation intelligence signal rule.

### participantRole

- **Type:** ConvParticipantRole (enumeration of type string)
- **Required:** No
- **Description:** If `service` is set to KeywordMatch, this value determines whether the rule applies to utterances made by reps, customers, or both roles. Possible values are:

### ruleName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the conversation intelligence signal rule.

### service

- **Type:** ConvIntelligenceService (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Salesforce- or partner-provided intelligence source.

For Salesforce-provided intelligence sources, set this parameter to `KeywordMatch`.

For partner-provided intelligence sources,

If none of the options apply to you, contact your Salesforce representative for the service name.
- **Possible values:**
  - **KeywordMatch**
  - **AmazonConnectContactLens**

### subrule

- **Type:** [ConvIntelligenceSignalSubRule[]](#convintelligencesignalsubrule-type)
- **Required:** No
- **Description:** A set of intelligence rules used to measure an agent or customer’s sentiment during a voice call.

## ConvIntelligenceSignalSubRule Type

Represents a condition (subrule) within a conversation intelligence signal rule.

### Fields

#### operandValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. Value of the signal type used to determine if the rule condition is met.

#### operator

- **Type:** ConvIntelligenceOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Filter logic operator used to determine if the rule condition is met.
- **Possible values:**
  - **Equals**
  - **GreaterThan**
  - **In**
  - **LessThan**
  - **NotEquals**

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required. Order the condition appears in relation to the other conditions in the list, with zero (0) being the first condition listed. If `type` is set to Keyword, the maximum value is 24. For all other `type` values, the maximum value is 4. This value is used when applying filter logic to the rule.

#### type

- **Type:** ConvIntelligenceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of conversation intelligence signal used by the rule to determine whether to trigger an action. This value depends on the `ConvIntelligenceSignalRule.channelType` and `ConvIntelligenceSignalRule.service` values.

## Declarative Metadata Sample Definition

The following is an example of a ConvIntelligenceSignalRule component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConvIntelligenceSignalRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionType>AlertSupervisor</actionType>
    <active>true</active>   <channelAddressIdentifier>a12bc345-1303-44c2-866c-f30d546b58de</channelAddressIdentifier>
    <channelType>Phone</channelType>
    <criteria>1 OR 2</criteria>
    <developerName>ConvIntelligenceRuleAPIName</developerName>
    <participantRole>AgentOrCustomer</participantRole>
    <ruleName>ConvIntelligenceRuleName</ruleName>
    <service>KeywordMatch</service>
    <subrule>
        <operandValue>escalate_level_1</operandValue>
        <operator>Equals</operator>
        <order>0</order>
        <type>Keyword</type>
    </subrule>
    <subrule>
        <operandValue>escalate_level_2</operandValue>
        <operator>Equals</operator>
        <order>1</order>
        <type>Keyword</type>
    </subrule>
</ConvIntelligenceSignalRule>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConversationIntelligenceSignalRule</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

