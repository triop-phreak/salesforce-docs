---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b838923f22bfde2249d259b55b2b76f6453dedd79afc9894b7e423d9e078af6f
title: BotBlock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-botblock.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-botblock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f6eb8d314b4b01dfb90d35c0b5cc7d0344dfca6dbdfc104e89743fd2f4b091d
products:
  - Salesforce Platform
---

# BotBlock

Represents the configuration details for a specific Einstein Bot block, including dialogs and variables.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BotBlock components have the suffix `.botBlock` and are stored in the `botBlocks` folder.

## Version

Introduced in API version 58.0.

## Special Access Rules

BotBlock is available only if Chat and Einstein Bots are enabled in your org.

Bot metadata deployment and retrieval are not supported for Lead Nurturing and Sales Coach Agents.

## Fields

### botBlockVersions

- **Type:** [BotBlockVersion[]](#botblockversion-type)
- **Required:** No
- **Description:** The configuration details for specific Einstein Bot block versions, including dialogs and variables.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the bot block.

### icon

- **Type:** string
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly label for BotBlock, which is defined when the block is created.

### richContentEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the block is available for enhanced bots (`true`) or for only standard bots (`false`). The default is `false`.

## BotBlockVersion Type

Represents the configuration details for an Einstein Bot block version, including dialogs and variables.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### botDialogs

- **Type:** [BotDialog[]](#botdialog-type)
- **Required:** No
- **Description:** The list of dialogs in this bot block.

#### conversationGoals

- **Type:** [ConversationDefinitionGoal[]](./metadata-botversion.md#conversationdefinitiongoal-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The list of goals in this bot block.

#### conversationLanguages

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Specifies the language of the bot block.

#### conversationVariables

- **Type:** [ConversationVariable[]](#conversationvariable-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** A container that stores a specific piece of data collected from the customer. You can use variables within dialog actions as both inputs and outputs.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the bot block.

#### mlDomain

- **Type:** [LocalMlDomain](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-bot.md#localmldomain-type)
- **Required:** Yes
- **Description:** Required.

The Einstein Intent Set that groups intents, entities, and variables associated with a block.

#### permissionSet

- **Type:** string
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** The permission set associated with the bot block.

#### status

- **Type:** ConvDefBlockVersionStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Indicates whether a block is published or is a draft.

Values are:
- **Possible values:**
  - **Published**

## BotDialog Type

### Fields

#### botDialogGroup

- **Type:** string
- **Required:** No

#### botSteps

- **Type:** [BotStep[]](./metadata-botversion.md#botstep-type)
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### isPlaceholderDialog

- **Type:** boolean
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### mlIntent

- **Type:** string
- **Required:** No

#### mlIntentTrainingEnabled

- **Type:** boolean
- **Required:** No

#### showInFooterMenu

- **Type:** boolean
- **Required:** No

## ConversationVariable Type

### Fields

#### collectionType

- **Type:** ConversationVariableCollectionType (enumeration of type string)
- **Required:** No

#### dataType

- **Type:** ConversationDataType (enumeration of type string)
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### includeInPrompt

- **Type:** boolean
- **Required:** No

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### SObjectType

- **Type:** string
- **Required:** No

#### visibility

- **Type:** ConversationVariableVisibilityType (enumeration of type string)
- **Required:** No

## SynonymGroup Type

Represents a group of synonymous words or phrases.

### Fields

#### languages

- **Type:** Language (enumeration of type string)[]
- **Required:** No

#### terms

- **Type:** string[]
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a BotBlock component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BotBlock xmlns="http://soap.sforce.com/2006/04/metadata">
    <access xsi:nil="true"/>
    <botBlockVersions>
        <fullName>Published</fullName>
        <botDialogs>
            <developerName>Test_Dialog_1646070168572</developerName>
            <label>Test_Dialog_1646070168572</label>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <botDialogs>
            <developerName>Test_Dialog_1646070168926</developerName>
            <label>Test_Dialog_1646070168926</label>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <botDialogs>
            <botSteps>
                <stepIdentifier>s4</stepIdentifier>
                <type>Wait</type>
            </botSteps>
            <developerName>Main_Menu</developerName>
            <label>Main Menu</label>
            <mlIntent>Main_Menu</mlIntent>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <botDialogs>
            <botSteps>
                <botMessages>
                    <message>Goodbye! Click the &quot;End Chat&quot; button to end this chat</message>
                    <messageIdentifier>m2</messageIdentifier>
                </botMessages>
                <stepIdentifier>s6</stepIdentifier>
                <type>Message</type>
            </botSteps>
            <botSteps>
                <stepIdentifier>s7</stepIdentifier>
                <type>Wait</type>
            </botSteps>
            <developerName>End_Chat</developerName>
            <label>End Chat</label>
            <mlIntent>End_Chat</mlIntent>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <botDialogs>
            <botSteps>
                <botMessages>
                    <message>Unfortunately, there are no agents available at the moment</message>
                    <messageIdentifier>m3</messageIdentifier>
                </botMessages>
                <stepIdentifier>s8</stepIdentifier>
                <type>Message</type>
            </botSteps>
            <botSteps>
                <stepIdentifier>s9</stepIdentifier>
                <type>Wait</type>
            </botSteps>
            <developerName>No_Agent_Available</developerName>
            <label>No Agent</label>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <botDialogs>
            <botSteps>
                <botMessages>
                    <message>Hi! I&apos;m your helpful bot.</message>
                    <messageIdentifier>m1</messageIdentifier>
                </botMessages>
                <stepIdentifier>s1</stepIdentifier>
                <type>Message</type>
            </botSteps>
            <botSteps>
                <conversationRecordLookup>
                    <SObjectType>Account</SObjectType>
                    <conditions>
                        <leftOperand>Account.Phone</leftOperand>
                        <operatorType>Equal</operatorType>
                        <rightOperandValue>Value</rightOperandValue>
                        <sortOrder>0</sortOrder>
                    </conditions>
                    <lookupFields>
                        <fieldName>Account.Phone</fieldName>
                    </lookupFields>
                    <lookupFields>
                        <fieldName>Account.OwnerId</fieldName>
                    </lookupFields>
                    <maxLookupResults>1</maxLookupResults>
                    <sourceVariableName>_LastCustomerInput</sourceVariableName>
                    <sourceVariableType>ConversationVariable</sourceVariableType>
                    <targetVariableName>MyCustomVariable</targetVariableName>
                </conversationRecordLookup>
                <stepIdentifier>s2</stepIdentifier>
                <type>RecordLookup</type>
            </botSteps>
            <botSteps>
                <botNavigation>
                    <botNavigationLinks>
                        <targetBotDialog>Main_Menu</targetBotDialog>
                        <targetVariable xsi:nil="true"/>
                        <targetVariableType xsi:nil="true"/>
                    </botNavigationLinks>
                    <type>Redirect</type>
                </botNavigation>
                <stepIdentifier>s3</stepIdentifier>
                <type>Navigation</type>
            </botSteps>
            <developerName>Welcome</developerName>
            <label>Welcome</label>
            <mlIntent>Welcome</mlIntent>
            <showInFooterMenu>false</showInFooterMenu>
        </botDialogs>
        <conversationLanguages>en_US</conversationLanguages>
        <conversationVariables>
            <dataType>Text</dataType>
            <developerName>TestVariableABC</developerName>
            <label>TestVariableABC</label>
        </conversationVariables>
        <conversationVariables>
            <dataType>Text</dataType>
            <developerName>TestVariableXYZ</developerName>
            <label>TestVariableXYZ</label>
        </conversationVariables>
        <conversationVariables>
            <collectionType>List</collectionType>
            <dataType>Object</dataType>
            <developerName>MyCustomVariable</developerName>
            <label>MyCustomVariable</label>
        </conversationVariables>
        <description>Created for testing.</description>
        <mlDomain>
            <label>vPub</label>
            <mlIntents>
                <developerName>End_Chat</developerName>
                <label>End Chat</label>
                <mlIntentUtterances>
                    <language>es</language>
                    <utterance>Utterance1</utterance>
                </mlIntentUtterances>
                <mlIntentUtterances>
                    <language>es</language>
                    <utterance>Utterance2</utterance>
                </mlIntentUtterances>
                <mlIntentUtterances>
                    <language>es</language>
                    <utterance>Utterance3</utterance>
                </mlIntentUtterances>
            </mlIntents>
            <mlIntents>
                <description>Main Menu Intent</description>
                <developerName>Main_Menu</developerName>
                <label>Main Menu</label>
            </mlIntents>
            <mlIntents>
                <description>Welcome Intent</description>
                <developerName>Welcome</developerName>
                <label>Welcome</label>
            </mlIntents>
            <name>blockDevName0001_vPub</name>
        </mlDomain>
        <status>Published</status>
    </botBlockVersions>
    <description>Collects the user&apos;s first name, last name, email address, phone number, and company name.</description>
    <masterLabel>User Info Collection Block</masterLabel>
    <richContentEnabled>true</richContentEnabled>
</BotBlock>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>AgentTransfer</members>
        <name>BotBlock</name>
    </types>
    <version>58.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

