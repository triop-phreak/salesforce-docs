---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0fb9f9526d0f18b20ced02f7525b6c835b12b40afbb4b9df55a557f2e29ca5d
title: MessagingChannelUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-messagingchannelusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannelusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc6bcc226ef265af80139b1b2f9befff247a761dd2229b7d5565cbdeb296bcdc
products:
  - Salesforce Platform
---
# MessagingChannelUsage

Represents the status of an enhanced Messaging channel or of an application in a Unified Messaging channel.

A MessagingChannel can be associated with up to three MessagingChannelUsage records, each with a unique DeploymentType. The role of a MessagingChannelUsage record differs slightly depending on whether it's used in an enhanced Messaging channel or a Unified Messaging channel.

- In enhanced WhatsApp, Facebook Messenger, Apple Messages for Business, and LINE channels, each channel has one associated MessagingChannelUsage record with a `DeploymentType` of `Conversation`. The MessagingChannelUsage record determines the channel's flow of messaging traffic. When you activate such a channel in Setup, its MessagingChannelUsage record updates to use a `DeploymentStatus` of `Active`, and messaging traffic can flow to and from Salesforce. Similarly, deactivating the channel in Setup causes its MessagingChannelUsage record to update to a `DeploymentStatus` of `Disabled`, and stops the flow of messaging traffic.
- In Unified Messaging channels, the MessagingChannelUsage record represents the status of a connected Service Cloud or Marketing Cloud application. For example, if a WhatsApp Unified Messaging channel is connected to both Service Cloud and Marketing Cloud, the MessagingChannel record has two associated MessagingChannelUsage records with a `DeploymentType` of `Conversation` and `MJ`, respectively. These MessagingChannelUsage records are created when a user selects the Marketing or Service application during Unified Messaging setup.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConsentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The level of customer consent required for your business to message a customer on this channel. Customers can opt out at any time.
- **Possible values:**
  - **Implicit Opt-In** — Implicit Opt-In
  - **Explicit Opt-In** — Explicit Opt-In
  - **Double Opt-In** — Double Opt-In

### DeploymentStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the connected channel or application. If the DeploymentStatus is `Active`, messages can be sent or received (if permitted).
- **Possible values:**
  - **New** — New — Admin selected the Marketing or Service application in Unified Messaging Setup, or created a new enhanced WhatsApp, Facebook Messenger, Apple Messages for Business, or LINE channel on the Messaging Settings page in Setup.
  - **Provisioning** — Provisioning — Admin clicked **Connect** on an application in Unified Messaging Setup, or **Activate** on an enhanced Messaging channel.
  - **Active** — Active — Provisioning was successful and the channel can be used to message with customers via the connected application or channel.
  - **Error** — Error — Provisioning or deprovisioning wasn’t successful. The admin can retry.
  - **Deprovisioning** — Deprovisioning — Admin clicked **Disconnect** on an application in Unified Messaging Setup, or **Deactivate** on an enhanced Messaging channel.
  - **Disabled** — Disabled — Deprovisioning was successful and the channel or application can no longer be used to message with customers.

### DeploymentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates whether the record is related to Service Cloud or Marketing Cloud.
- **Possible values:**
  - **Conversation** — Conversation — Relating to Service Cloud.
  - **MessagingEngagement** — MessagingEngagement — Relating to Marketing Cloud.
  - **MJ** — MJ — Relating to Marketing Cloud. J stands for Journey Builder.

### DisabledTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time the MessagingChannelUsage record entered the Disabled state after an admin clicked **Disconnect** or **Deactivate** on the application or channel.

When the record is disabled, all inbound and outbound messages aren’t sent via the connected application. Any sessions with a status other than Ended or Error are automatically ended within 48 hours unless the MessagingChannelUsage record is reenabled.

### ErrorDetails

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### ErrorReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** If an error occurs during connection, activation, disconnection, or deactivation of a MessagingChannelUsage record, the ErrorReason provides more information about what went wrong. For example, if an associated Service Cloud application for a Unified Messaging channel is missing a fallback queue or consent keywords, the connection attempt fails with an ErrorReason of `ProvisioningError`.
- **Possible values:**
  - **DeprovisioningError** — DeprovisioningError
  - **InternalError** — InternalError
  - **InvalidSelection** — InvalidSelection
  - **ProvisioningError** — ProvisioningError
  - **WHATSAPP_DEPROV_ERR_ChannelDetailDeleteFailed_3053** — WHATSAPP_DEPROV_ERR_ChannelDetailDeleteFailed_3053
  - **WHATSAPP_DEPROV_ERR_TemplateDeleteFailed_3052** — WHATSAPP_DEPROV_ERR_TemplateDeleteFailed_3052
  - **WHATSAPP_DEPROV_ERR_WabaDetailDeleteFailed_3052** — WHATSAPP_DEPROV_ERR_WabaDetailDeleteFailed_3052
  - **WHATSAPP_DEPROV_ERR_WabaDoesNotExist_3051** — WHATSAPP_DEPROV_ERR_WabaDoesNotExist_3051
  - **WHATSAPP_DEPROV_ERR_WabaNotActive_3051** — WHATSAPP_DEPROV_ERR_WabaNotActive_3051
  - **WHATSAPP_PROV_ERR_PhoneNumberDetailsFetchFailed_3041** — WHATSAPP_PROV_ERR_PhoneNumberDetailsFetchFailed_3041
  - **WHATSAPP_PROV_ERR_PhoneNumberMigrationFailed_3041** — WHATSAPP_PROV_ERR_PhoneNumberMigrationFailed_3041
  - **WHATSAPP_PROV_ERR_ProvisioningException_3040** — WHATSAPP_PROV_ERR_ProvisioningException_3040
  - **WHATSAPP_PROV_ERR_WabaAlreadyRegisteredWithDirect_3042** — WHATSAPP_PROV_ERR_WabaAlreadyRegisteredWithDirect_3042
  - **WHATSAPP_PROV_ERR_WabaContextMismatch_3041** — WHATSAPP_PROV_ERR_WabaContextMismatch_3041

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The enhanced Messaging channel or Unified Messaging channel that the MessagingChannelUsage record is associated with. A MessagingChannel can be associated with up to three MessagingChannelUsage records.

This field is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** masterdetail
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### RoutingOverride

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Applicable only to MessagingChannelUsage records with a deployment type of MJ (Marketing Cloud). RoutingOverride indicates how messages are delivered in a unified channel where both the Service and Marketing applications are connected.

Regardless of the RoutingOverride value, outbound messages are always handled by Service Cloud if the messaging user is engaged in an active Service Cloud messaging session. A session is considered active if its status isn't Ended or Error.
- **Possible values:**
  - **MJKeywordsOnly** — MJKeywordsOnly — If a messaging user sends a marketing keyword that is defined in Journey Builder, Journey Builder handles the message delivery and response. If a messaging user sends a non-keyword message, Omni-Channel handles the message delivery and response.
  - **NonSessionMessages** — NonSessionMessages — If a messaging user is engaged in an active Service Cloud messaging session, Service Cloud handles message delivery and response. If the user isn’t engaged in an active session, Journey Builder handles message delivery and response.

