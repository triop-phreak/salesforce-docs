---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaa65a9cdcfcf1ca60d9ce5a191e6b20df1ef48efd1a80ae548e1505189c1a9d
title: ConversationVendorInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationvendorinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationvendorinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb84892983e9d9062ea2ad8baffd3251f6d97a3b1d3d726e2c32bf2078cd117b
products:
  - Salesforce Platform
---

# ConversationVendorInfo

This setup object connects the partner vendor system to the Service Cloud feature. For example, for Salesforce Voice with Telephony Providers, this object contains information about the partner telephony or Contact Center as a Service (CCaaS) partner system. For Bring Your Own Channel for Messaging this object contains information about the partner messaging system, and for Bring Your Own Channel for CCaaS, this object contains information about the CCaaS partner system. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AwsAccountKey`|AWS Account Key|string| |255| | |
|`AwsMpaType`|Aws Master Payer Account Type|picklist| |255| | |
|`AwsRootEmail`|AWS Root Email|email| |80| | |
|`AwsTenantVersion`|AWS Tenant Version|double| | |18|1|
|`BridgeComponent`|Bridge Lightning Component|string| |80| | |
|`CapabilitiesSupportsAgentSSO`|Supports Agent SSO|boolean| | | | |
|`CapabilitiesSupportsEinsteinConversationInsights`|Supports Einstein Conversation Insights|boolean| | | | |
|`CapabilitiesSupportsIntelligence`|Supports Intelligence|boolean| | | | |
|`CapabilitiesSupportsKeyProvisioning`|Supports Key Provisioning|boolean| | | | |
|`CapabilitiesSupportsMultiVendorConfig`|SupportsMultiVendorConfig|boolean| | | | |
|`CapabilitiesSupportsNamedCredential`|Supports Named Credential|boolean| | | | |
|`CapabilitiesSupportsPartnerContactCenterList`|Supports Partner Contact Center List|boolean| | | | |
|`CapabilitiesSupportsPartnerPhoneNumbers`|Supports Partner Phone Numbers|boolean| | | | |
|`CapabilitiesSupportsPartnerTransferDestinations`|Supports Partner Transfer Destinations|boolean| | | | |
|`CapabilitiesSupportsPhoneNumberProcurement`|SupportsPhoneNumberProcurement|boolean| | | | |
|`CapabilitiesSupportsQueueManagement`|SupportsQueueManagement|boolean| | | | |
|`CapabilitiesSupportsUnifiedRouting`|Supports Unified Routing|boolean| | | | |
|`CapabilitiesSupportsUniversalCallRecordingAccess`|SupportsUniversalCallRecordingAccess|boolean| | | | |
|`CapabilitiesSupportsUserSyncing`|Supports User Syncing|boolean| | | | |
|`CapabilitiesSupportsVoicemailPersonalization`|SupportsVoicemailPersonalization|boolean| | | | |
|`ConnectorUrl`|Connector URL|url| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomIconId`|Static Resource ID|reference| |18| | |
|`CustomLoginUrl`|Custom Login URL|url| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Conversation Vendor Information ID|id| |18| | |
|`IntegrationClassId`|Class ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTaxCompliant`|Is Tax Compliant|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Vendor Name|string| |80| | |
|`NamedCredentialId`|Named Credential ID|reference| |18| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TelephonySettingsComponent`|Telephony Vendor Settings Lightning Component|string| |80| | |
|`VendorType`|Vendor Type|picklist| |255| | |

