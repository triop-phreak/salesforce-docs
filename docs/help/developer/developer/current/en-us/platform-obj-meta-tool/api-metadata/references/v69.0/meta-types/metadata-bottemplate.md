---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec8ce1420239bd4166a7c513754c9b61a5a77494c7b0040583129e9ca59cd91d
title: BotTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-bottemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-bottemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a09b4309a9f3932a7c84a355beffc827f0d58c4515a40db176333c8d3bfc166c
products:
  - Salesforce Platform
---

# BotTemplate

Represents the configuration details for a specific Einstein Bot template, including dialogs and variables.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BotTemplate components have the suffix `.botTemplate` and are stored in the `botTemplates` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

BotTemplate is available only if Chat and Einstein Bots are enabled in your org.

Bot metadata deployment and retrieval are not supported for Lead Nurturing and Sales Coach Agents.

## Fields

### agentType

- **Type:** GenAiAgentType
- **Required:** No

### botDialogGroups

- **Type:** [BotDialogGroup[]](./metadata-botversion.md#botdialoggroup-type)
- **Required:** No
- **Description:** The list of dialog groups in this bot template.

### botDialogs

- **Type:** [BotDialog[]](#botdialog-type)
- **Required:** No
- **Description:** The list of dialogs in this bot template.

### contextVariables

- **Type:** [ConversationContextVariable[]](#conversationcontextvariable-type)
- **Required:** No
- **Description:** Represents the context variables that enable your bot to gather customer information regardless of channel.

### conversationGoals

- **Type:** [ConversationDefinitionGoal[]](./metadata-botversion.md#conversationdefinitiongoal-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The list of goals in this bot template.

### conversationLanguages

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Specifies the language of the bot template.

### conversationSystemDialogs

- **Type:** [ConversationSystemDialog[]](./metadata-botversion.md#conversationsystemdialog-type)
- **Required:** No
- **Description:** A system function assigned to a dialog.

### conversationVariables

- **Type:** [ConversationVariable[]](#conversationvariable-type)
- **Required:** No
- **Description:** A container that stores a specific piece of data collected from the customer. You can use variables within dialog actions as both inputs and outputs.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the bot template.

### entryDialog

- **Type:** string
- **Required:** No
- **Description:** A reference to the first dialog that the bot presents to your customer. For example, `Welcome`.

### icon

- **Type:** string
- **Required:** No
- **Description:** The icon used to identify the template.

### mainMenuDialog

- **Type:** string
- **Required:** No
- **Description:** A reference to the dialog identified as the main menu dialog. For example, `Main Menu`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly label for BotTemplate, which is defined when the BotTemplate is created.

### mlDomain

- **Type:** [LocalMlDomain](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-bot.md#localmldomain-type)
- **Required:** No
- **Description:** Required.

Represents the Einstein Intent Set that groups intents, entities, and variables associated with a template.

### permissionSet

- **Type:** string
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** The permission set associated with the bot template.

### richContentEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the template is available for enhanced bots (`true`) or for standard bots (`false`). The default is `false`.

### type

- **Type:** BotType (enumeration of type string)
- **Required:** No
- **Description:** This field represents the configuration type of the bot. The default value is `Bot`.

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

## ConversationContextVariable Type

### Fields

#### contextVariableMappings

- **Type:** [ConversationContextVariableMapping[]](#conversationcontextvariablemapping-type)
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

## ConversationContextVariableMapping Type

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes

#### messageType

- **Type:** MessageType (enumeration of type string)
- **Required:** Yes

#### SObjectType

- **Type:** string
- **Required:** Yes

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

The following is an example of a BotTemplate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BotTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
    <botDialogGroups>
        <developerName>dialog_group1</developerName>
        <label>dialog group1</label>
    </botDialogGroups>
    <botDialogs>
        <developerName>Test_Dialog_1</developerName>
        <label>Test_Dialog_1</label>
        <showInFooterMenu>false</showInFooterMenu>
    </botDialogs>
    <botDialogs>
        <developerName>Test_Dialog_2</developerName>
        <label>Test_Dialog_2</label>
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
    <contextVariables>
        <contextVariableMappings>
            <SObjectType>LiveChatTranscript</SObjectType>
            <fieldName>LiveChatTranscript.ChatKey</fieldName>
            <messageType>WebChat</messageType>
        </contextVariableMappings>
        <dataType>Text</dataType>
        <developerName>ChatKey</developerName>
        <label>Chat Key</label>
    </contextVariables>
    <conversationLanguages>en_US</conversationLanguages>
    <conversationSystemDialogs>
        <dialog>No_Agent_Available</dialog>
        <type>TransferFailed</type>
    </conversationSystemDialogs>
    <conversationSystemDialogs>
        <dialog>Test_Dialog_1</dialog>
        <type>ErrorHandling</type>
    </conversationSystemDialogs>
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
    <description>Description of BotTemplate</description>
    <entryDialog>Test_Dialog_1</entryDialog>
    <icon>AA8qwqXXXXX</icon>
    <mainMenuDialog>Test_Dialog_2</mainMenuDialog>
    <masterLabel>Astro Bot</masterLabel>
    <mlDomain>
        <label>Astro Bot</label>
        <mlIntents>
            <developerName>End_Chat</developerName>
            <label>End Chat</label>
            <mlIntentUtterances>
                <utterance>Utterance1</utterance>
                <language>es</language>
            </mlIntentUtterances>
            <mlIntentUtterances>
                <utterance>Utterance2</utterance>
                <language>es</language>
            </mlIntentUtterances>
            <mlIntentUtterances>
                <utterance>Utterance3</utterance>
                <language>es</language>
            </mlIntentUtterances>
        </mlIntents>
        <mlIntents>
            <developerName>Main_Menu</developerName>
            <label>Main Menu</label>
            <description>Main Menu Intent</description>
        </mlIntents>
        <mlIntents>
            <developerName>Welcome</developerName>
            <label>Welcome</label>
            <description>Welcome Intent</description>
        </mlIntents>
        <name>Astro_Bot_ld1</name>
    </mlDomain>
    <richContentEnabled>true</richContentEnabled>
</BotTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>BotTemplate</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

