---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aefe226ffd90a9d51314748b8f632b04eca4b119412e580fa2d72731c39b49c
title: ConversationVendorInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conversationvendorinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationvendorinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b07f6ced6319562bced5eeea8f61f1b7345f66e5a0dfd6287f99845eeabc7aff
products:
  - Salesforce Platform
---

# ConversationVendorInfo

This setup object connects the partner vendor system to the Service Cloud feature.

**note:** Service Cloud Voice is now Salesforce Voice. You may see references to Service Cloud Voice in Salesforce applications and documentation.

## Version

Introduced in API version 51.0.

This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object requires an add-on license for Salesforce Voice for Partner Telephony or Digital Engagement.

## Fields

### AwsAccountKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The 12-digit AWS subaccount ID that’s automatically provisioned for you when Salesforce Voice was turned on.

Applies to the following implementation:

- Salesforce Voice with Amazon Connect

### AwsMpaType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0

### AwsRootEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The email address used by Salesforce to create the root user for the provisioned AWS subaccount when Salesforce Voice was turned on.

Applies to the following implementation:

- Salesforce Voice with Amazon Connect

### AwsTenantVersion

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The version number of the SVCTenantStack AWS CloudFormation stack that’s deployed. The stack is deployed in AWS region "us-east-1".

Applies to the following implementation:

- Salesforce Voice with Amazon Connect

### BridgeComponent

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Lightning component used to communicate between the telephony or messaging system and other Lightning components.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect
- Bring Your Own Channel for CCaaS

### CapabilitiesSupportsAgentSSO

- **Type:** boolean

### CapabilitiesSupportsEinsteinConversationInsights

- **Type:** boolean

### CapabilitiesSupportsIntelligence

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 59.0
- **Description:** If set to `true`, Salesforce ingests real-time signals sent from a partner telephony system. If set to `false`, Salesforce doesn't ingest real-time intelligence signals from a partner telephony system. The default value is `false`.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony

### CapabilitiesSupportsKeyProvisioning

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 54.0
- **Description:** If set to `true`, Salesforce has permission to automatically provision public keys to contact centers. The default value is `false`.

Applies to the following implementation:

- Salesforce Voice with Partner Telephony

### CapabilitiesSupportsMultiVendorConfig

- **Type:** boolean

### CapabilitiesSupportsNamedCredential

- **Type:** boolean

### CapabilitiesSupportsPartnerContactCenterList

- **Type:** boolean

### CapabilitiesSupportsPartnerPhoneNumbers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 54.0
- **Description:** If set to `true`, Salesforce has permission to access relevant agents’ phone numbers while configuring contact center channels. The default value is `false`.

Applies to the following implementation:

- Salesforce Voice with Partner Telephony

### CapabilitiesSupportsPartnerTransferDestinations

- **Type:** boolean

### CapabilitiesSupportsPhoneNumberProcurement

- **Type:** boolean

### CapabilitiesSupportsQueueManagement

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 56.0
- **Description:** If set to `true`, support queue management. The default value is `false`.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect
- Bring Your Own Channel for CCaaS

### CapabilitiesSupportsUnifiedRouting

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 63.0
- **Description:** Indicates whether unified routing is supported (`true`) or not supported (`false`) for inbound voice calls in voice channels. The default value is `false`. Once this value is set to `true`, it can’t be changed to `false`.

Applies to the following implementation:

- Salesforce Voice with Partner Telephony

### CapabilitiesSupportsUniversalCallRecordingAccess

- **Type:** boolean

### CapabilitiesSupportsUserSyncing

- **Type:** boolean

### CapabilitiesSupportsVoicemailPersonalization

- **Type:** boolean

### ConnectorUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL that hosts your Salesforce Voice or Bring Your Own Channel for CCaaS connector. This value could be a Visualforce page or a public URL.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect
- Bring Your Own Channel for CCaaS

### CustomConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** CustomConfig
- **Relationship type:** relationship
- **Refers to:** CustomEntityDefinition

### CustomIconId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** ID of the static resource used to identify the contact center integration, such as a Contact Center as a Service (CCaaS) provider logo. The static resource must be in SVG format. This field is optional.

This field is a relationship field.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony
- Bring Your Own Channel for CCaaS
- **Relationship name:** CustomIcon
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### CustomLoginUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL that hosts your telephony system or CCaaS system login page.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect
- Bring Your Own Channel for CCaaS (supported when combined with a telephony CCaaS integration)

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API.

  **note:** Only users with View DeveloperName or View Setup and Configuration permissions can view, group, sort, and filter this field.

### IntegrationClassId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** IntegrationClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### IsTaxCompliant

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates whether the Amazon tax settings for the AWS subaccount provisioned for Salesforce Voice have been confirmed (`true`). The default value is `false`.

Applies to the following implementation:

- Salesforce Voice with Amazon Connect

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the master label (`MasterLabel`) in the user interface.

Applies to the following implementations:

- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect
- Bring Your Own Channel for CCaaS

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The partner vendor's display name as it appears in the UI. This name appears in several places in the UI, so include the partner vendor name for easy identification. For Salesforce Voice, this label also represents the telephony provider name in the contact center record.

For Salesforce Voice with Amazon Connect, this field is always set to `Service Cloud Voice`.

### NamedCredentialId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** NamedCredential
- **Relationship type:** relationship
- **Refers to:** [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html)

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that’s associated with this object.

Applies to the following implementations:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect
- Bring Your Own Channel for CCaaS

### TelephonySettingsComponent

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The name of the Lightning Web Component (LWC) that is used to display additional agent settings in the Omni-Channel widget. This value is in the format `mynamespace:componentName`, where `mynamespace` is the namespace associated with the Service Cloud Voice package that was created, and `componentName` is the FQDN of the Lightning component.

Applies to the following implementation:

- Salesforce Voice with Partner Telephony

### VendorType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The Service Cloud feature the partner vendor supports.

If you're inserting or updating the record, this field must be set.
- **Possible values:**
  - **Amazon_Connect** — Amazon_Connect — For Salesforce Voice with Amazon Connect.
  - **BringYourOwnChannelPartner** — BringYourOwnChannelPartner — For Bring Your Own Channel for Messaging. Available in API version 60.0 and later.
  - **BringYourOwnContactCenter** — BringYourOwnContactCenter — For Bring Your Own Channel for Contact Center as a Service (CCaaS). Available in API version 60.0 and later.
  - **ServiceCloudVoicePartner** — ServiceCloudVoicePartner — For Salesforce Voice with Partner Telephony or Salesforce Voice with Partner Telephony from Amazon Connect.

