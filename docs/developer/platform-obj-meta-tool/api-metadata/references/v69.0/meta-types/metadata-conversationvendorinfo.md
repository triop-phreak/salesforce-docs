---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4efe2d39a6726b16f8978f06f5ed9969045a713458d3a2380a278ef142a14c8
title: ConversationVendorInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-conversationvendorinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-conversationvendorinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efdd4c92f2b2bb3d998bfd3d7fded0d9fbb2492eba9a6338044d24bdcbaa71b1
products:
  - Salesforce Platform
---

# ConversationVendorInfo

Represents the connection between the partner vendor system and the Service Cloud feature. For example, for Service Cloud Voice, this type contains information about the partner telephony system or Contact Center as a Service (CCaaS) system. For Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS, this type contains information about the partner messaging system or CCaaS system.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ConversationVendorInfo components have the suffix `.ConversationVendorInformation` and are stored in the `ConversationVendorInformation` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

This type requires an add-on license for Service Cloud Voice for Partner Telephony or Digital Engagement.

## Fields

### agentSSOSupported

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, agents can single sign-on (SSO) into their contact center using Salesforce as the identity provider (IdP). Behind the scenes, Salesforce is used as the SAML IdP in the Single Sign-On external client app for the contact center. If set to `false`, an IdP other than Salesforce is used or an IdP isn’t used at all. The default value is `false`.

### awsAccountKey

- **Type:** string
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** The 12-digit AWS subaccount ID that’s automatically provisioned for you when Service Cloud Voice was turned on.

### awsRootEmail

- **Type:** string
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** The email address used by Salesforce to create the root user for the provisioned AWS subaccount when Service Cloud Voice was turned on.

### awsTenantVersion

- **Type:** double
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** The version number of the SVCTenantStack AWS CloudFormation stack that’s deployed. The stack is deployed in AWS region "us-east-1".

### bridgeComponent

- **Type:** string
- **Required:** No
- **Description:** The Lightning component used to communicate between the telephony or messaging system and other Lightning components.

### clientAuthMode

- **Type:** ClientAuthMode (enumeration of type string)
- **Required:** No
- **Description:** The client authentication mode.

### connectorUrl

- **Type:** string
- **Required:** No
- **Description:** The URL that hosts your Service Cloud Voice or Bring Your Own Channel for CCaaS connector. This value could be a Visualforce page or a public URL.

### customConfig

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** The foreign key to the CustomEntityDefinition, which contains partner-specific custom settings.

### customIcon

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** ID of the static resource used to identify the contact center integration, such as a Contact Center as a Service (CCaaS) provider logo. The static resource must be in SVG format. This field is optional.

### customLoginUrl

- **Type:** string
- **Required:** No
- **Description:** The URL that hosts your telephony system or CCaaS system login page.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique name of the type in the API.

### einsteinConversationInsightsSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** If set to `true`, Einstein Conversation Insights is turned on. The default value is `false`.

### integrationClass

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** The foreign key to the partner Apex class implementing supported interfaces.

### integrationClassName

- **Type:** string
- **Required:** No
- **Version:** Deprecated in API version 53.0.
- **Description:** Don't set this field. Instead, use `integrationClass`.

### intelligenceSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** If set to `true`, Salesforce ingests real-time signals sent from a partner telephony system. If set to `false`, Salesforce won't ingest real-time intelligence signals from a partner telephony system. The default value is `false`.

### isTaxCompliant

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether the Amazon tax settings for the AWS subaccount provisioned for Service Cloud Voice have been confirmed (`true`). The default value is `false`. Applies to the following implementation:

- Service Cloud Voice with Amazon Connect

### keyProvisioningSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** If set to `true`, key provisioning and renewal are automated. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The partner vendor's display name as it appears in the UI. This name appears in several places in the UI, so include the partner vendor name for easy identification. For Service Cloud Voice, this label also represents the telephony provider name in the contact center record.

### multiVendorConfigSupported

- **Type:** boolean
- **Required:** No

### namedCredential

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A sample-named credential that can be used for Apex callouts to the partner system.

### namedCredentialSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A sample-named credential that can be used for Apex callouts to the partner system.

### partnerContactCenterListSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** If set to `true`, enables the customer to select one contact center from a list of multiple contact centers to connect with Salesforce. The default value is `false`.

### partnerPhoneNumbersSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** If set to `true`, displays a list of phone numbers used to create contact center channels. The default value is `false`.

### partnerTransferDestinationsSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** If set to `true`, allows Salesforce to fetch contact center queues so that Salesforce and contact center queues can be mapped. The default value is `false`.

### phoneNumberProcurementSupported

- **Type:** boolean
- **Required:** No

### queueManagementSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** If set to `true`, support queue management. The default value is `false`.

### serverAuthMode

- **Type:** ServerAuthMode (enumeration of type string)
- **Required:** No
- **Description:** Deprecated in API 53.0. Server authentication mode. Set this value to `None`.

### telephonySettingsComponent

- **Type:** string
- **Required:** No
- **Description:** The name of the Lightning Web Component (LWC) that is used to display additional agent settings in the Omni-Channel widget. This value is in the format `mynamespace:componentName`, where `mynamespace` is the namespace associated with the Service Cloud Voice package that was created, and `componentName` is the FQDN of the Lightning component.

### unifiedRoutingSupported

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether unified routing is supported (`true`) or not supported (`false`) for voice calls in voice channels. The default value is `false`. Once this value is set to `true`, it can’t be changed to `false`.

### universalCallRecordingAccessSupported

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, Universal Call Recording Access is turned on. The default value is `false`.

### userSyncingSupported

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** If set to `true`, supports automated user syncing whenever a user is added to or removed from a contact center. The default value is `false`.

### vendorType

- **Type:** ConversationVendorType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** The Service Cloud feature the partner vendor supports.
- **Possible values:**
  - **Amazon_Connect** — For Service Cloud Voice with Amazon Connect.
  - **BringYourOwnChannelPartner** — For Bring Your Own Channel for Messaging. Available in API version 60.0 and later.
  - **BringYourOwnContactCenter** — For Bring Your Own Channel for Contact Center as a Service (CCaaS). Available in API version 60.0 and later.
  - **ServiceCloudVoicePartner** — For Service Cloud Voice with Partner Telephony or Service Cloud Voice with Partner Telephony from Amazon Connect.

### voicemailPersonalizationSupported

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a ConversationVendorInfo component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConversationVendorInfo xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <einsteinConversationInsightsSupported>true</einsteinConversationInsightsSupported>
    <partnerContactCenterListSupported>true</partnerContactCenterListSupported>
    <namedCredentialSupported>true</namedCredentialSupported>
    <partnerTransferDestinationsSupported>true</partnerTransferDestinationsSupported>
    <agentSSOSupported>true</agentSSOSupported>
    <keyProvisioningSupported>true</keyProvisioningSupported>
    <universalCallRecordingAccessSupported>true</universalCallRecordingAccessSupported>
    <partnerPhoneNumbersSupported>true</partnerPhoneNumbersSupported>
    <queueManagementSupported>true</queueManagementSupported>
    <clientAuthMode>SSO</clientAuthMode>
    <connectorUrl>https://exampleconnectorurl.com</connectorUrl>
    <customConfig>exampleCustomConfig__c</customConfig>
    <customLoginUrl>testurl</customLoginUrl>
    <integrationClass>ExampleIntegrationImpl</integrationClass>
    <masterLabel>Example Partner Name</masterLabel>
    <developerName>exampledevname</developerName>
    <namedCredential>exampleNamedCredential</namedCredential>
    <userSyncingSupported>true</userSyncingSupported>
    <vendorType>BringYourOwnContactCenter</vendorType>
</ConversationVendorInfo>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConversationVendorInfo</name>
    </types>
    <version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

