---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4d409d424c8a26a9460b308b4a580c0bcf00aed479db5a9b2d74962c69b5c6e
title: ConvMessageSendRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convmessagesendrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convmessagesendrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17d17793031671a4d837a00840b395585fed4faed443affa603456363607b8df
products:
  - Salesforce Platform
---

# ConvMessageSendRequest

Represents a request to send a template-based messaging component to a series of messaging users in an enhanced messaging channel or Messaging for In-App.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Messaging and its associated objects are available only in Enterprise, Unlimited, and Developer Editions for Service Cloud or Sales Cloud with the Digital Engagement add-on license.

## Fields

### AllowExistingSessionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Indicates whether the message can be sent only at certain times.
- **Possible values:**
  - **Any** — Any — Send the message regardless of whether the messaging user is engaged in an active messaging session with the business.
  - **Closed** — Closed — Send the message unless the messaging user is engaged in a messaging session with a status other than Error or Ended, in which case it’s never sent.
  - **NonActive** — NonActive — Send the message unless the messaging user is engaged in a messaging session with a status of Active, in which case it’s never sent.

### CommSubscriptionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The ID of the related communication subscription, if applicable. This field is a relationship field that refers to CommSubscription.
- **Relationship name:** CommSubscription
- **Relationship type:** relationship
- **Refers to:** [CommSubscription](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscription.html)

### CompletedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date and time when the request completes and all messages associated with the request are sent or failed to be sent.

### FailedMessageCount

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The number of messages that failed to be delivered to a messaging user. For example, if a flow sends the message to 50 messaging users and 4 don’t receive the message, this value is 4.
- **Default value:** 0

### FailedMessageErrorReasons

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The error reason for each of the failed messages. For example, if 4 messages fail to send, this field shows the error reason for each failed message.

### FailedMessageIdentifiers

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The IDs of the messages that failed to send. For example, if 4 messages fail to send, this field shows 4 message IDs.

### FailedMeuPlatformKeys

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0
- **Description:** A list of platform keys for messaging end users with messages that failed to send.

### InProgressMessageCount

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The number of messages in the process of being sent.
- **Default value:** 0

### InProgressMessageIdentifiers

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A list of IDs of the messages being sent.

### InProgressMessagingEndUserIds

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** A list of IDs of messaging end users with messages that are being sent.

### InProgressMessagingSessionIds

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** A list of IDs of messaging sessions with messages that are being sent.

### InProgressMeuPlatformKeys

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** A list of platform keys for messaging end users with messages that are being sent.

### MessageDefinition

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** The name of the messaging component being sent. Only active messaging components can be sent.

### MessageDefinitionParameters

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0
- **Description:** A list of parameters used to dynamically construct the message that is being sent.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated ID for the request that uses the format MSJ-{00000000}.

### PendingMessageCount

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of messages that haven’t yet been sent.

### PendingMessageIdentifiers

- **Type:** textarea
- **Properties:** Nillable
- **Description:** A list of IDs of the pending messages.

### PendingMessagingEndUserIds

- **Type:** textarea
- **Properties:** Nillable

### PendingMeuPlatformKeys

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0
- **Description:** A list of platform keys of the messaging end users with pending messages.

### RequestConsentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Indicates whether the flow applies the consent settings of the messaging end user or the communication subscription.
- **Possible values:**
  - **CommunicationSubscription** — CommunicationSubscription
  - **MessagingEndUser** — MessagingEndUser

### RequestStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the request.
- **Possible values:**
  - **Completed** — Completed
  - **Pending** — Pending
  - **In Progress** — In Progress — The system is actively trying to send the message. If a message can’t be sent, the RequestStatus returns to Pending and sending is tried again later.

### RequestType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of request.
- **Possible values:**
  - **SendNotificationMessages** — SendNotificationMessages

### SessionLongevityPreference

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0
- **Description:** Indicates whether to end the session after the message is sent.
- **Possible values:**
  - **KeepSessionOpen** — KeepSessionOpen — After the flow sends the message, keep the messaging session in a New state. If the end user doesn’t respond within 48 hours, the session ends. Use this option if you expect customers to respond to automated messages and want service reps to see their response in context.
  - **EndSession** — EndSession — After the flow sends the message, end the messaging session. If the customer responds, a new messaging session is created and routed to your support team.
  - **KeepSessionOpenOrAppend** — KeepSessionOpenOrAppend — If there’s an existing session with the messaging end user in the New state, use that session to send the message. Otherwise, follow the behavior documented for the `KeepSessionOpen` option. Available in API version 65.0 and later.

### ShouldEnforceChannelConsent

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the existing Messaging channel consent preferences are applied when determining who receives the message. Setting this value to `true` is the most common approach. The default value, `false`, allows you to add custom consent logic—for example, to customize a flow to send the message to both implicitly opted-in users and explicitly opted-in users.
- **Default value:** false

### SuccessMessageCount

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The number of messages that were successfully sent to messaging users. Delivery can occur much later than sending, depending on factors such as the connectivity status of the recipient. Delivery is reflected in the messaging session transcript.
- **Default value:** 0

### SuccessMessageIdentifiers

- **Type:** textarea
- **Properties:** Nillable
- **Description:** A list of IDs of the messages that were sent.

### SuccessMeuPlatformKeys

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0
- **Description:** A list of platform keys for messaging end users with messages that were sent.

### TotalMessageCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of messages that the related flow attempted to send.

This field is a calculated field.

## Usage

A ConvMessageSendRequest can be generated by a flow, Apex code, or REST API call that invokes the sendConversationMessages invocable action. Use the ConvMessageSendRequest object to query messages sent by the sendConversationMessages invocable action.

