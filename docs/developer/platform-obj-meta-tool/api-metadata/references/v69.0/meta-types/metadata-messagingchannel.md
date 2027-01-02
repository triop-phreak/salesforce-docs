---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 845107de1c3a0065fd18897ffca1dc6647e504738a78da885d4a81593bab0b09
title: MessagingChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-messagingchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-messagingchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a93b4a6f56029cf6f66d57e178199f86bb1d97f958550e70828bafd5dc8118
products:
  - Salesforce Platform
---
# MessagingChannel

Represents the metadata associated with an Embedded Service Messaging channel.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MessagingChannel components have the suffix `messagingChannel` and are stored in the `messagingChannels` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

This type is available if your org has the “Configure Messaging” and “View Setup and Configuration” permissions for Messaging enabled.

## Fields

### automatedResponses

- **Type:** [MessagingAutoResponse[]](#messagingautoresponse-type)
- **Required:** No
- **Description:** The auto-responses associated with the messaging channel.

### channelUsages

- **Type:** [MessagingChannelUsage[]](#messagingchannelusage-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The deployment types and consent configuration for the messaging channel.

### countryCode

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The ISO country code for the messaging channel.

### customParameters

- **Type:** [MessagingChannelCustomParameter[]](#messagingchannelcustomparameter-type)
- **Required:** No
- **Description:** The custom parameters associated with the messaging channel.

### description

- **Type:** string
- **Required:** No
- **Description:** The channel description.

### embeddedConfig

- **Type:** [EmbeddedMessagingChannel](#embeddedmessagingchannel-type)
- **Required:** No
- **Description:** The settings associated with the messaging channel.

### endInactiveSessionTimeOut

- **Type:** int
- **Required:** No

### endUserIdleAction

- **Type:** EndUserIdleAction (enumeration of type string)
- **Required:** No

### endUserIdleTimeOut

- **Type:** int
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** The number of minutes of end-user inactivity until the conversation is automatically marked inactive. Valid values are from 5 through 30.

### externalAccountId

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The external account identifier for the messaging channel.

### isEndUserDataCaptured

- **Type:** boolean
- **Required:** No

### isEstimatedWaitTimeEnabled

- **Type:** boolean
- **Required:** No

### isFeedbackEnabled

- **Type:** boolean
- **Required:** No

### isQueuePositionEnabled

- **Type:** boolean
- **Required:** No

### isSynchronousChatEnabled

- **Type:** boolean
- **Required:** No

### isVoiceModeEnabled

- **Type:** boolean
- **Required:** No

### isVoiceRecordingEnabled

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The channel label.

### messagingChannelType

- **Type:** MessagingChannelType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 65.0
- **Description:** Required. Values are:

Third-party Messaging channels in Salesforce, such as WhatsApp and Facebook Messenger, don’t use this metadata type.
- **Possible values:**
  - **AppleMessagesForBusiness** — Apple Messages for Business. Available in API version 65.0 and later.
  - **Custom** — Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS. Available in API version 61.0 and later.
  - **EmbeddedMessaging** — Enhanced Chat.
  - **Facebook** — Facebook Messenger. Available in API version 65.0 and later.
  - **Line** — Line. Available in API version 65.0 and later.
  - **PstnVoice** — Agentforce Voice (PSTN). Available in API version 65.0 and later.
  - **Text** — SMS. Available in API version 65.0 and later.
  - **SipVoice** — Represents an Agentforce Voice channel that uses SIP. Available in API version 65.0 and later.
  - **Voice** — Service Cloud Voice. Available in API version 58.0 and later.
  - **WhatsApp** — WhatsApp. Available in API version 65.0 and later.
  - **WhatsAppVoice** — Available in API version 65.0 and later.

### messagingKeywords

- **Type:** [MessagingKeyword[]](#messagingkeyword-type)
- **Required:** No
- **Description:** Keywords associated with the messaging channel.

### platformKey

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The platform key for the messaging channel.

### queueRoutingConfig

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The queue routing configuration for the messaging channel.

### sessionHandlerAsa

- **Type:** string
- **Required:** No

### sessionHandlerFlow

- **Type:** string
- **Required:** No
- **Description:** The Omni-Channel flow used to route the channel’s messaging sessions.

### sessionHandlerQueue

- **Type:** string
- **Required:** No
- **Description:** Required. The queue used to route messages. If a sessionHandlerFlow is also selected, sessionHandlerQueue is the fallback queue used if a message can’t be routed using the selected flow.

### sessionHandlerType

- **Type:** MessagingSessionHandlerType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The method used to route messages in the channel. Values are:
- **Possible values:**
  - **AgentforceServiceAgent**
  - **Flow**
  - **Queue**
  - **User**

### sessionHandlerUser

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The user to handle routing for the messaging channel.

### standardParameters

- **Type:** [MessagingChannelStandardParameter[]](#messagingchannelstandardparameter-type)
- **Required:** No
- **Description:** Parameters added to the messaging channel.

## EmbeddedConfig Type

Represents settings specific to an embedded messaging channel.

### Fields

#### anonymousUserJwtExpirationTime

- **Type:** Integer
- **Required:** No
- **Description:** If `authMode` is set to `false`, this value represents the JWT expiry value in minutes.

#### authMode

- **Type:** EmbeddedServiceAuthModeType
- **Required:** Yes
- **Description:** Required. Auth/UnAuth Mode Types For Embedded Chat. Valid values are:

- Auth
- UnAuth

#### isAttachmentUploadEnabled

- **Type:** Boolean
- **Required:** No
- **Description:** Indicates whether inbound file attachments are allowed. The default value is false.

#### isEstimatedWaitTimeEnabled

- **Type:** Boolean
- **Required:** No
- **Description:** Indicates whether estimated wait time is enabled. The default value is false.

#### isSaveTranscriptEnabled

- **Type:** Boolean
- **Required:** No
- **Description:** Indicates whether transcripts can be downloaded. The default value is false.

#### messagingAuthorizations

- **Type:** [MessagingAuthorization](#messagingauthorization-type)
- **Required:** No
- **Description:** Represents authorization settings specific to a given MessagingChannel.

#### verifiedUserJwtExpirationTime

- **Type:** Integer
- **Required:** No
- **Description:** If `authMode` is set to `true`, this value represents the JWT expiry value in minutes.

## EmbeddedMessagingChannel Type

### Fields

#### allowedFileTypes

- **Type:** string
- **Required:** No

#### anonymousUserJwtExpirationTime

- **Type:** int
- **Required:** No

#### authMode

- **Type:** EmbeddedServiceAuthModeType
- **Required:** Yes

#### chatAbandonmentTimeout

- **Type:** int
- **Required:** No

#### connectedApp

- **Type:** string
- **Required:** No

#### isAbandonedChatsEnabled

- **Type:** boolean
- **Required:** No

#### isAgentAvlCheckEnabled

- **Type:** boolean
- **Required:** No

#### isAttachmentUploadEnabled

- **Type:** boolean
- **Required:** No

#### isEstimatedWaitTimeEnabled

- **Type:** boolean
- **Required:** No

#### isFallbackMessageEnabled

- **Type:** boolean
- **Required:** No

#### isFileAttachmentExtUnrestricted

- **Type:** boolean
- **Required:** No

#### isFileTransferRepInitiated

- **Type:** boolean
- **Required:** No

#### isSaveTranscriptEnabled

- **Type:** boolean
- **Required:** No

#### maxFileSize

- **Type:** int
- **Required:** No

#### messagingAuthorizations

- **Type:** [MessagingAuthorization[]](#messagingauthorization-type)
- **Required:** No

#### offlineFormFlow

- **Type:** string
- **Required:** No

#### queueLimitType

- **Type:** EmbeddedMsgQueueLimitType
- **Required:** No

#### queueThreshold

- **Type:** int
- **Required:** No

#### verifiedUserJwtExpirationTime

- **Type:** int
- **Required:** No

## MessagingAuthorization Type

This junction entity stores the messaging channel authorization for a Messaging Channel (Embedded Messaging Channel). On this entity, we configure different authorization methods supported by the Messaging for In-App and Web `(Embedded Messaging) channel. This entity is available in API version 62.0 or later.

### Fields

#### authIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents an identifier for the MessagingAuthorization entity. The value must begin with a letter. Only alphanumeric characters and _ are allowed.

#### authorizationType

- **Type:** MessagingAuthorizationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates whether MessagingAuthorization has been configured to reference a PublicKeyCertificateSet or an AuthProvider.
- **Possible values:**
  - **PublicKeyCertificateSet** — Indicates that a PublicKeyCertificateSet is referenced in the MessagingAuthorization entity. This is the only option that will lead to a fully functional User Verification setup.
  - **AuthProvider** — This option should never be selected. It indicates that an AuthProvider is referenced in the MessagingAuthorization, but we don’t support it.

#### authProviderName

- **Type:** string
- **Required:** No
- **Description:** This field should never be set. Although this field is exposed, it isn't supported. The field represents the name of the AuthProvider that’s referenced in the MessagingAuthorization. It’s a required field if authorizationType is set to AuthProvider.

#### enabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether messaging authorization is enabled. Defaults to false.

#### publicKeyCertificateSetName

- **Type:** string
- **Required:** No
- **Description:** Name of the public key certificate set that's referenced in the MessagingAuthorization entity. This is a required field if `authorizationType` is set to `PublicKeyCertificateSet`.

## MessagingAutoResponse Type

Represents an automated response used in a channel.

### Fields

#### autoResponseContentType

- **Type:** AutoResponseContentType (enumeration of type string)
- **Required:** Yes
- **Description:** The content type of the auto-response: TextResponse or MessageDefinition.

#### language

- **Type:** string
- **Required:** No
- **Description:** The language of the auto response.

#### messageDefinitionName

- **Type:** string
- **Required:** No
- **Description:** The name of the messaging component.

#### response

- **Type:** string
- **Required:** No
- **Description:** The text of the auto response.

#### responseTimeoutInMins

- **Type:** int
- **Required:** No
- **Description:** The number of minutes after which a response can no longer be sent. The value can range from 5 to 60.

#### type

- **Type:** MessagingAutoResponseType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of response, which determines when it’s used in a messaging session. Values are:
- **Possible values:**
  - **AgentEndEngagementResponse**
  - **AgentEngagedResponse**
  - **CustomResponse** — (Available in API version 65.0 and later.)
  - **DoubleOptInPrompt** — (Available in API version 65.0 and later.)
  - **EndUserIdleResponse** — (Available in API version 65.0 and later.)
  - **EndUserInactiveResponse** — (Available in API version 65.0 and later.)
  - **HelpResponse** — (Available in API version 65.0 and later.)
  - **InitialResponse**
  - **OptInConfirmation** — (Available in API version 65.0 and later.)
  - **OptInPrompt** — (Available in API version 65.0 and later.)
  - **OptOutConfirmation** — (Available in API version 65.0 and later.)
  - **RerouteResponse** — (Available in API version 68.0 and later.)

## MessagingChannelActionParameterMapping Type

Represents a mapping between a parameter and an Omni-Channel flow or agent task.

### Fields

#### actionParameterName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the flow that the custom or standard parameters are mapped to.

## MessagingChannelCustomParameter Type

Represent a custom parameter added to a channel.

### Fields

#### actionParameterMappings

- **Type:** [MessagingChannelActionParameterMapping[]](#messagingchannelactionparametermapping-type)
- **Required:** No
- **Description:** The mapping used to map the parameter value to a flow or task.

#### externalParameterName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The external name of the parameter.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the parameter.

#### maxLength

- **Type:** int
- **Required:** No
- **Description:** The maximum length of the parameter value.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the parameter.

#### parameterDataType

- **Type:** FlowDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The format of the parameter. Values are:
- **Possible values:**
  - **Apex**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Multipicklist**
  - **Number**
  - **Picklist**
  - **SObject**
  - **String**
  - **Time**

## MessagingChannelStandardParameter Type

Represents a standard parameter used to pass information into a channel.

### Fields

#### actionParameterMappings

- **Type:** [MessagingChannelActionParameterMapping[]](#messagingchannelactionparametermapping-type)
- **Required:** No
- **Description:** The mapping associated with the parameter.

#### externalInteractionId

- **Type:** MessagingChannelStandardParameterType (enumeration of type string)
- **Required:** No
- **Description:** An ID assigned to the external interaction, such as a campaign ID.
- **Possible values:**
  - **FirstName**
  - **LastName**
  - **Email**
  - **Subject**

#### externalInteractionName

- **Type:** MessagingChannelStandardParameterType (enumeration of type string)
- **Required:** No
- **Description:** The name of the external interaction, such as a campaign name.
- **Possible values:**
  - **FirstName**
  - **LastName**
  - **Email**
  - **Subject**

#### externalInteractionType

- **Type:** MessagingChannelStandardParameterType (enumeration of type string)
- **Required:** No
- **Description:** The type of external interaction, such as MarketingCampaign.
- **Possible values:**
  - **FirstName**
  - **LastName**
  - **Email**
  - **Subject**

#### parameterType

- **Type:** MessagingChannelStandardParameterType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of parameter. Values are:
- **Possible values:**
  - **Email**
  - **FirstName**
  - **LastName**
  - **Subject**

## MessagingChannelUsage Type

Represents the deployment type and consent configuration for a messaging channel.

### Version

Introduced in API version 62.0.

### Fields

#### channelConsentType

- **Type:** MessagingChannelConsentType (enumeration of type string)
- **Required:** No
- **Description:** Optional. The consent type for the messaging channel. Values are:
- **Possible values:**
  - **ImplicitOptIn**
  - **ExplicitOptIn**
  - **DoubleOptIn**

#### deploymentType

- **Type:** MessagingChannelUsageDeploymentType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The deployment type for the messaging channel. Values are:
- **Possible values:**
  - **DigitalEngagementConversation**
  - **UnifiedConversation**
  - **MessagingEngagement**
  - **MarketingJourneyBuilder**

## MessagingKeyword Type

Represents settings specific to an EmbeddedMessaging MessagingChannel.

### Version

Introduced in API version 62.0.

### Fields

#### keyword

- **Type:** string[]
- **Required:** No
- **Description:** The messaging keyword value.

#### keywordType

- **Type:** MessagingKeywordType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of messaging keyword for the auto response. Valid values are:

- OptIn
- DoubleOptIn
- OptOut
- Help
- Custom

#### language

- **Type:** string
- **Required:** Yes
- **Description:** Required. The language of the messaging keyword

## Declarative Metadata Sample Definition

The following is an example of a MessagingChannel component. This messaging channel passes custom and standard parameters from the messaging channel to a flow, and it routes to a flow with a fallback queue.

```
<?xml version="1.0" encoding="UTF-8"?>
<MessagingChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Test in-app messaging channel</description>
    <masterLabel>TestInAppChannel</masterLabel>
    <messagingChannelType>EmbeddedMessaging</messagingChannelType>
    <sessionHandlerQueue>Demo_Queue</sessionHandlerQueue>
    <sessionHandlerType>Queue</sessionHandlerType>
    <embeddedConfig>
        <authMode>Auth</authMode>
        <isAttachmentUploadEnabled>true</isAttachmentUploadEnabled>
        <isSaveTranscriptEnabled>false</isSaveTranscriptEnabled>
        <isEstimatedWaitTimeEnabled>false</isEstimatedWaitTimeEnabled>
        <verifiedUserJwtExpirationTime>360</verifiedUserJwtExpirationTime>
        <messagingAuthorizations>
            <authorizationType>PublicKeyCertificateSet</authorizationType>
            <authProviderName></authProviderName>
            <publicKeyCertificateSetName>pcks1</publicKeyCertificateSetName>
            <enabled>false</enabled>
            <authIdentifier>auth_identifier_one</authIdentifier>
        </messagingAuthorizations>
    </embeddedConfig>
    <automatedResponses>
        <autoResponseContentType>MessageDefinition</autoResponseContentType>
        <messageDefinitionName>Sample</messageDefinitionName>
        <type>EndUserInactiveResponse</type>
        <responseTimeoutInMins>10</responseTimeoutInMins>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>MessageDefinition</autoResponseContentType>
        <messageDefinitionName>Sample</messageDefinitionName>
        <type>InitialResponse</type>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>MessageDefinition</autoResponseContentType>
        <messageDefinitionName>Sample</messageDefinitionName>
        <type>AgentEndEngagementResponse</type>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>MessageDefinition</autoResponseContentType>
        <messageDefinitionName>Sample</messageDefinitionName>
        <type>AgentEngagedResponse</type>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>TextResponse</autoResponseContentType>
        <language>en_US</language>
        <response>You've opted out of receiving messages from us, so we won't contact you again.</response>
        <type>OptOutConfirmation</type>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>TextResponse</autoResponseContentType>
        <language>en_US</language>
        <response>Custom response1</response>
        <type>CustomResponse</type>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>TextResponse</autoResponseContentType>
        <language>en_US</language>
        <response>Opt In Confirmation response</response>
        <type>OptInConfirmation</type>
    </automatedResponses>
    <automatedResponses>
        <autoResponseContentType>TextResponse</autoResponseContentType>
        <language>en_US</language>
        <response>Text STOP to opt out of further messages.</response>
        <type>HelpResponse</type>
    </automatedResponses>
    <messagingKeywords>
        <keyword>stopall</keyword>
        <keyword>cancel</keyword>
        <keyword>stop</keyword>
        <keyword>unsubscribe</keyword>
        <keyword>end</keyword>
        <keyword>quit</keyword>
        <keywordType>OptOut</keywordType>
        <language>en_US</language>
    </messagingKeywords>
    <messagingKeywords>
        <keyword>help</keyword>
        <keywordType>Help</keywordType>
        <language>en_US</language>
    </messagingKeywords>
    <messagingKeywords>
        <keyword>customkeyword1</keyword>
        <keywordType>Custom</keywordType>
        <language>en_US</language>
    </messagingKeywords>
    <messagingKeywords>
        <keyword>OptInkeyword1</keyword>
        <keywordType>OptIn</keywordType>
        <language>en_US</language>
    </messagingKeywords>
</MessagingChannel>
```

If you route the messaging channel to a queue, there’s no fallback flow.

```
<?xml version="1.0" encoding="UTF-8"?>
<MessagingChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>EmbeddedChannel2</masterLabel>
    <messagingChannelType>EmbeddedMessaging</messagingChannelType>
    <sessionHandlerQueue>DemoQueueName</sessionHandlerQueue>
    <sessionHandlerType>Queue</sessionHandlerType>
</MessagingChannel>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MessagingChannel</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

