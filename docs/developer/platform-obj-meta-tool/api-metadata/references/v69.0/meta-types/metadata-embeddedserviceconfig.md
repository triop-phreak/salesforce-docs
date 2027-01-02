---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e1d111e41e2021b3c323dc28167a2fbd0df8d880c1b4498216d9dcefbf75f4f
title: EmbeddedServiceConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-embeddedserviceconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-embeddedserviceconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c32010679dbcd8ae49849819c34a8ab1cb02209a0c78afedb21a41c7dbe89d4e
products:
  - Salesforce Platform
---

# EmbeddedServiceConfig

Represents a setup node for creating an Embedded Service for Web deployment.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EmbeddedServiceConfig components have the suffix `.EmbeddedServiceConfig` and are stored in the `EmbeddedServiceConfig` folder.

## Version

Introduced in API version 37.0.

## Fields

### areGuestUsersAllowed

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Specifies whether a user must be logged in to access an embedded component.

### authMethod

- **Type:** EmbeddedServiceAuthMethod (enumeration of type string)
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Type of login method selected for this Embedded Service deployment.
- **Possible values:**
  - **CommunitiesLogin** — Customers log in using Communities.
  - **CustomLogin** — Customers log in using your own custom authentication.

### branding

- **Type:** string
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** The branding set that has all of the branding configurations for this Embedded Service configuration.

### clientVersion

- **Type:** EmbeddedServiceClientVersion (enumeration of type string)
- **Required:** No

### customMinimizedComponent

- **Type:** string
- **Required:** No
- **Version:** Available in API version 43.0 to 45.0.
- **Description:** The custom Lightning component that’s used in this Embedded Service deployment in its minimized state.

### deploymentFeature

- **Type:** EmbeddedServiceDeploymentFeature (enumeration of type string)
- **Required:** Yes
- **Description:** The conversation type of this Embedded Service deployment. Available in API version 52.0 and later.
- **Possible values:**
  - **EmbeddedMessaging** — Messaging for In-App and Messaging for Web deployments
  - **Flows**
  - **FieldService**
  - **LiveAgent**
  - **None**

### deploymentType

- **Type:** EmbeddedServiceDeploymentType (enumeration of type string)
- **Required:** Yes
- **Description:** The platform this Embedded Service is deployed to. Available in API version 51.0 and later.
- **Possible values:**
  - **Mobile** — For future use
  - **Web**
  - **API**

### embeddedServiceAppointmentSettings

- **Type:** [EmbeddedServiceAppointmentSettings](#embeddedserviceappointmentsettings-type)
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** The settings of the Embedded Service deployment whose `deploymentFeature` is `FieldService`.

### embeddedServiceCustomComponents

- **Type:** [EmbeddedServiceCustomComponent[]](#embeddedservicecustomcomponent-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** The custom components used in this Embedded Service deployment.

### embeddedServiceCustomizations

- **Type:** [EmbeddedServiceCustomization[]](#embeddedservicecustomization-type)
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The customizations used in this Embedded Service deployment. Each customization is associated with a static resource.

### embeddedServiceCustomLabels

- **Type:** [EmbeddedServiceCustomLabel[]](#embeddedservicecustomlabel-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** The custom labels used in this Embedded Service deployment.

### embeddedServiceFlowConfig

- **Type:** [EmbeddedServiceFlowConfig](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-embeddedserviceflowconfig.md)
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** Represents a setup node for creating an embedded flow.

### embeddedServiceFlows

- **Type:** [EmbeddedServiceFlow[]](#embeddedserviceflow-type)
- **Required:** No
- **Introduced:** API version 45.0
- **Description:** All of the flows used by this Embedded Service deployment.

### embeddedServiceForms

- **Type:** [EmbeddedServiceForm[]](#embeddedserviceform-type)
- **Required:** No

### embeddedServiceLayouts

- **Type:** [EmbeddedServiceLayout[]](#embeddedservicelayout-type)
- **Required:** No
- **Introduced:** API version 44.0
- **Description:** The layout of an Appointment Management deployment of an Embedded Service.

### embeddedServiceMessagingChannel

- **Type:** [EmbeddedServiceMessagingChannel](#embeddedservicemessagingchannel-type)
- **Required:** No

### isEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if this Embedded Service deployment is enabled (true).

### isTermsAndConditionsEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether Terms and Conditions is displayed. Displaying Terms and Conditions is supported if the `deploymentFeature` is either `EmbeddedMesssaging` or `LiveAgent`. The default is `false`.

### isTermsAndConditionsRequired

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether acceptance of the Terms and Conditions is required before starting a chat. Displaying Terms and Conditions is supported if the `deploymentFeature` is either `EmbeddedMesssaging` or `LiveAgent`. The default is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 37.0
- **Description:** Required. The name of the Embedded Service configuration node.

### shouldHideAuthDialog

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Specifies whether the prompt that the customer log in again during a flow is hidden (`true`) or not (`false`). When it’s hidden, the customer is taken directly to your login page. This field is set to `false` by default.

### site

- **Type:** string
- **Required:** No
- **Introduced:** API version 37.0
- **Description:** Required. The name of the Experience site or website connected to this Embedded Service deployment.

## EmbdMsgChannelInvitationCondition Type

### Fields

#### conditionType

- **Type:** EswInvitationConditionResource (enumeration of type string)
- **Required:** Yes

#### customVariableName

- **Type:** string
- **Required:** No

#### operand

- **Type:** EswInvitationConditionOperator (enumeration of type string)
- **Required:** Yes

#### sequence

- **Type:** int
- **Required:** Yes

#### value

- **Type:** string
- **Required:** Yes

## EmbeddedServiceAppointmentSettings Type

Returns the settings of an Embedded Service deployment whose `deploymentFeature` is `FieldService`.

### Version

Introduced in API version 46.0.

### Fields

#### appointmentConfirmImg

- **Type:** string
- **Required:** No
- **Description:** The URL of the image to display when an appointment is confirmed.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether this deployment is enabled. The default is `false`.

#### homeImg

- **Type:** string
- **Required:** No
- **Description:** The URL of the image to display on the appointment management widget home screen.

#### logoImg

- **Type:** string
- **Required:** No
- **Description:** The URL of the logo to display in the appointment management widget.

#### shouldShowExistingAppointment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether existing appointments are displayed in the appointment management widget. The default is `false`.

#### shouldShowNewAppointment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether new appointments are displayed in the appointment management widget. The default is `false`.

## EmbeddedServiceCustomComponent Type

Returns a custom component that’s associated with an EmbeddedServiceConfig setup.

### Fields

#### componentBundleType

- **Type:** EmbeddedServiceComponentBundleType (enumeration of type string)
- **Required:** No

#### customComponent

- **Type:** string
- **Required:** No
- **Description:** The name of the custom component.

#### customComponentType

- **Type:** EmbeddedServiceCustomComponentType (enumeration of type string)
- **Required:** No
- **Description:** The type of custom component.
- **Possible values:**
  - **LA_Prechat** — (component for pre-chat in Embedded Chat)
  - **LA_Minimized** — (component for the minimized chat window)
  - **LA_PlainTextChatMessage** — (component for the text area in Embedded Chat)
  - **MIAW_Prechat** — (component for the prechat form in Messaging for In-App and Web)
  - **MIAW_Header** — (component for the header of the messaging conversation window in Messaging for In-App and Web)
  - **MIAW_TextMessage** — (component for the text message bubbles in a Messaging for In-App and Web conversation)

## EmbeddedServiceCustomization Type

Returns the customization associated with the Embedded Service feature.

### Version

Introduced in API version 50.0.

### Fields

#### customizationName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the customization applied to the embedded service. This name can contain only underscores and alphanumeric characters and must be unique in an EmbeddedServiceConfig setup. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the customization.

#### embeddedServiceResources

- **Type:** [EmbeddedServiceResource[]](#embeddedserviceresource-type)
- **Required:** No
- **Description:** Required. The reference to the static resource that contains the javascript file of the customization.

## EmbeddedServiceCustomLabel Type

Returns a custom label that’s associated with an EmbeddedServiceConfig setup.

### Fields

#### customLabel

- **Type:** string
- **Required:** No
- **Description:** The customized label that appears in the embedded component.

#### feature

- **Type:** EmbeddedServiceFeature (enumeration of type string)
- **Required:** No
- **Description:** The feature that this embedded component uses.
- **Possible values:**
  - **Base**
  - **ChannelMenu**
  - **EmbeddedMessaging** — Messaging for In-App and Messaging for Web deployments
  - **FieldService**
  - **Flows**
  - **LiveAgent**
  - **NotInUse**

#### labelKey

- **Type:** EmbeddedServiceLabelKey (enumeration of type string)
- **Required:** No
- **Description:** The type of label for this embedded component. The value corresponds to the label within a label group (substate of chat state or page type).

## EmbeddedServiceFlow Type

Returns an embedded flow that’s associated with an EmbeddedServiceConfig setup.

### Fields

#### flow

- **Type:** string
- **Required:** Yes
- **Description:** The developer name of the flow.

#### flowType

- **Type:** EmbeddedServiceFlowType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of flow.
- **Possible values:**
  - **FS_CancelAppointment**
  - **FS_Flow**
  - **FS_ModifyAppointment**
  - **FS_NewAppointment**
  - **LA_Survey**

#### isAuthenticationRequired

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether users are required to log in to access the Embedded Service component. The value can’t be `true` for the `FS_Flow` value and must be `true` for all other values.

## EmbeddedServiceForm Type

Returns the form that’s used for pre-chat.

### Version

Introduced in API version 62.0.

### Fields

#### displayContext

- **Type:** EmbeddedServiceFormDisplayContext (enumeration of type string)
- **Required:** No
- **Description:** Required. Indicates when we display this form. Values are:
- **Possible values:**
  - **Session** — The pre-chat form is displayed every session.
  - **Conversation** — Tthe pre-chat form is displayed every conversation.
  - **None** — Don’t select this option.

#### embeddedServiceFormFields

- **Type:** [EmbeddedServiceFormField[]](#embeddedserviceformfield-type)
- **Required:** No

#### formType

- **Type:** EmbeddedServiceFormType (enumeration of type string)
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the form is active. The default value is false.

## EmbeddedServiceFormField Type

Represents an individual field in a prechat form. Available in API version 62.0 or higher.

### Fields

#### choiceList

- **Type:** string
- **Required:** No
- **Description:** The choice list that's associated with `EmbeddedServiceFormField`. ChoiceList can only be associated if the formField is set to CustomMessagingChannelParameter and messagingChannelParameterType is set to Custom.

#### displayOrder

- **Type:** int
- **Required:** Yes
- **Description:** Indicates the relative order of the form field in the prechat form. For Prechat fields where `isHidden` is set to `true` displayOrder must be set to -1. For Prechat fields where `isHidden` is set to `false`, this value must be greater than or equal to 0.

#### embeddedServiceCustomLabels

- **Type:** [EmbeddedServiceCustomLabel[]](#embeddedservicecustomlabel-type)
- **Required:** No
- **Description:** The custom label for this field.

#### formField

- **Type:** string
- **Required:** Yes
- **Description:** Required. Maps to either a StandardMessingChannelParameter or a CustomMessagingChannelParameter

#### formFieldType

- **Type:** EmbeddedServiceFormFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates the type of data is passed by the End User when filling out the Prechat form. Valid values are:

- Text
- Email
- Phone
- Number
- Checkbox
- Choicelist

#### isHidden

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a Prechat form field is displayed in the UI. `isHidden` can only be set to `true` if the `formField` field is set to `CustomMessagingChannelParameter` and `messagingChannelParameterType` is set to `Custom`.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a Prechat form field is required. If `isHidden` is set to `true`, `isRequired` must be set to `false`.

#### messagingChannelParameterType

- **Type:** MessagingChannelParameterType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates whether `formField` points to a StandardMessagingChannelParameter or a CustomMessagingChannelParameter. Please match the Enum value here to the formField passed in. Valid values for MessagingChannelParameterType are: Valid values for StandardMessagingChannelParameter are:
- **Possible values:**
  - **Standard** — select this field when you want to reference a StandardMessagingChannelParameter
  - **Custom** — select this field when you want to reference a CustomMessagingChannelParameter
  - **FirstName**
  - **LastName**
  - **Email**
  - **Subject**

## EmbeddedServiceLayout Type

Returns the layout of an Embedded Service deployment whose `deploymentFeature` is `FieldService`.

### Version

Introduced in API version 44.0.

### Fields

#### embeddedServiceLayoutRules

- **Type:** [EmbeddedServiceLayoutRule[]](#embeddedservicelayoutrule-type)
- **Required:** No
- **Description:** The appointment statuses that the layout of the Embedded Service deployment is valid for.

#### layout

- **Type:** string
- **Required:** Yes
- **Description:** The FlexiPage that represents the layout of this Embedded Service deployment.

#### layoutType

- **Type:** EmbeddedServiceLayoutType (enumeration of type string)
- **Required:** No
- **Description:** The type of layout applied to the Embedded Service deployment.

Values are:
- **Possible values:**
  - **FS_AppointmentHome**

## EmbeddedServiceLayoutRule Type

Returns an appointment status for which the Embedded Service layout is valid for. This subtype is for Embedded Service deployments whose `deploymentFeature` is `FieldService`.

### Version

Introduced in API version 44.0.

### Fields

#### appointmentStatus

- **Type:** string
- **Required:** Yes
- **Description:** The service appointment status that the EmbeddedServiceLayout subtype is valid for.

## EmbeddedServiceMessagingChannel Type

Returns the settings of an Embedded Service deployment whose `deploymentFeature` is EmbeddedMessaging. Available in API version 62.0 or higher.

### Fields

#### businessHours

- **Type:** string
- **Required:** No
- **Description:** The Business Hours record that’s associated with this specific embedded service deployment.

#### displayNameFormat

- **Type:** string
- **Required:** No

#### embdMsgChannelInvitationConditions

- **Type:** [EmbdMsgChannelInvitationCondition[]](#embdmsgchannelinvitationcondition-type)
- **Required:** No

#### fabDisplayModeForMobileWeb

- **Type:** EmbeddedServiceChatFabDisplay (enumeration of type string)
- **Required:** No

#### fabDisplayModeForWeb

- **Type:** EmbeddedServiceChatFabDisplay (enumeration of type string)
- **Required:** No

#### formula

- **Type:** string
- **Required:** No

#### isChatInvitationCustomizable

- **Type:** boolean
- **Required:** No

#### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this embedded service deployment is enabled.

#### isInvitationEnabled

- **Type:** boolean
- **Required:** No

#### isSendInvtAllowedAfterAccept

- **Type:** boolean
- **Required:** No

#### isSendInvtAllowedAfterReject

- **Type:** boolean
- **Required:** No

#### messagingChannel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The MessagingChannel record that’s associated with this specific embedded service deployment.

#### shouldShowAgentforceTagline

- **Type:** boolean
- **Required:** Yes

#### shouldShowDeliveryReceipts

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether delivery receipts are shown in the UI.

#### shouldShowEmojiSelection

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether emoji selection is shown in the UI.

#### shouldShowReadReceipts

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether read reciepts are shown in the UI.

#### shouldShowTypingIndicators

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether typing indicators are shown in the UI.

#### shouldStartNewLineOnEnter

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether pressing Enter starts a new line of text in the UI.

## EmbeddedServiceResource Type

Returns the static resource associated with the Embedded Service Chat feature customization.

### Version

Introduced in API version 50.0.

### Fields

#### resource

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the static resource that contains the javascript file of the customization.

#### resourceType

- **Type:** EmbeddedServiceResourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The embedded service feature to customize.
- **Possible values:**
  - **ChatInvitation** — Use for Chat deployments.
  - **SettingsFile** — Use if you’re configuring a settings file for a Channel Menu deployment.

## Declarative Metadata Sample Definition

The following is an example of an EmbeddedServiceConfig file.

```
<?xml version="1.0" encoding="UTF-8"?>
<EmbeddedServiceConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <areGuestUsersAllowed>false</areGuestUsersAllowed>
    <deploymentType>Mobile</deploymentType>
    <deploymentFeature>EmbeddedMessaging</deploymentFeature>
    <masterLabel>ESWOne</masterLabel>
    <shouldHideAuthDialog>false</shouldHideAuthDialog>

    <embeddedServiceMessagingChannel>
        <isEnabled>true</isEnabled>
        <shouldShowTypingIndicators>false</shouldShowTypingIndicators>
        <shouldShowReadReceipts>false</shouldShowReadReceipts>
        <shouldShowDeliveryReceipts>false</shouldShowDeliveryReceipts>
        <shouldShowEmojiSelection>false</shouldShowEmojiSelection>
        <shouldStartNewLineOnEnter>false</shouldStartNewLineOnEnter>
        <messagingChannel>EM1</messagingChannel>
    </embeddedServiceMessagingChannel>

    <embeddedServiceForms>
        <isActive>true</isActive>
        <displayContext>Session</displayContext>

        <embeddedServiceFormFields>
            <displayOrder>0</displayOrder>
            <formField>_FirstName</formField>
            <messagingChannelParameterType>Standard</messagingChannelParameterType>
            <formFieldType>Text</formFieldType>
            <isHidden>false</isHidden>
            <isRequired>true</isRequired>
            <embeddedServiceCustomLabels>
                <customLabel>EM_PreChat_Base_PrechatCustomFieldLabel_133xx0000004GG2_5523048</customLabel>
                <labelKey>EM_PreChat_Base_PrechatCustomFieldLabel</labelKey>
                <feature>EmbeddedMessaging</feature>
            </embeddedServiceCustomLabels>
        </embeddedServiceFormFields>
        <embeddedServiceFormFields>
            <displayOrder>1</displayOrder>
            <formField>_LastName</formField>
            <messagingChannelParameterType>Standard</messagingChannelParameterType>
            <formFieldType>Text</formFieldType>
            <isHidden>false</isHidden>
            <isRequired>true</isRequired>
            <embeddedServiceCustomLabels>
                <customLabel>EM_PreChat_Base_PrechatCustomFieldLabel_133xx0000004GG2_5523058</customLabel>
                <labelKey>EM_PreChat_Base_PrechatCustomFieldLabel</labelKey>
                <feature>EmbeddedMessaging</feature>
            </embeddedServiceCustomLabels>
        </embeddedServiceFormFields>
        <embeddedServiceFormFields>
            <displayOrder>2</displayOrder>
            <formField>FavoriteFood_name</formField>
            <messagingChannelParameterType>Custom</messagingChannelParameterType>
            <formFieldType>ChoiceList</formFieldType>
            <isHidden>false</isHidden>
            <isRequired>true</isRequired>
            <choiceList>Food</choiceList>
        </embeddedServiceFormFields>
    </embeddedServiceForms>
</EmbeddedServiceConfig>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

