---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edf1eb571df88638182bb024f2d13f7271c98054213a2be4a644d3ae47057af6
title: AttachmentRetrievalOption Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/attachmentretrievaloptionenum/apex-enum-messaging-attachmentretrievaloptionenum.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-messaging-attachmentretrievaloptionenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3aac0a1f14ca43070a8a67344d0b1f8b7129bfee96cf4512ff253de36e9552d
products:
  - Salesforce Platform
---

# AttachmentRetrievalOption Enum

Provides options for including attachment metadata only, attachment metadata and content, or excluding attachments.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

**important:** Sending an email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

Use these enum values with the [renderStoredEmailTemplate(templateId, whoId, whatId, attachmentRetrievalOption)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/messaging/apex-classes-email-outbound-messaging.md#renderstoredemailtemplatetemplateid-whoid-whatid-attachmentretrievaloption) method.

## Enum Values

The following are the values of the `Messaging.AttachmentRetrievalOption` enum.

|Value|Description|
|-----|-----------|
|`METADATA_ONLY`|Includes only the file name, content type, and the object ID in the `fileAttachments` property of `Messaging.SingleEmailMessage`. When the template is rendered from a Visualforce template (and not from a static file attached to the template), the object ID is not available.|
|`METADATA_WITH_BODY`|Includes the attachment content, in addition to the file name, content type, and the object ID in the `fileAttachments` property of `Messaging.SingleEmailMessage`.|
|`NONE`|Doesn’t include any attachments in `Messaging.SingleEmailMessage`.|

