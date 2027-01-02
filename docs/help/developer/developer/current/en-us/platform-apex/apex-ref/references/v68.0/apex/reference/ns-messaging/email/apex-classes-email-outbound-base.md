---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 043d96f31f29ce1827d173c60e89b0ec36e95f01bff18915a38068045f9b9be6
title: Email Class (Base Email Methods)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/email/apex-classes-email-outbound-base.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-outbound-base.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6faaca20a245d951b4286d6e2b07757a47c57bb3764081724984a0a48952cd4c
products:
  - Salesforce Platform
---

# Email Class (Base Email Methods)

Contains base email methods common to both single and mass email.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

**important:** Sending an email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

If templates are not being used, all email content must be in plain text, HTML, or both.Visualforce email templates cannot be used for mass email.

## Email Methods

The following are methods for `Email`. All are instance methods.

-   **[setBccSender(bcc)](#setbccsenderbcc)**  


    Indicates whether the email sender receives a copy of the email that is sent. For a mass mail, the sender is only copied on the first email sent.

-   **[setReplyTo(replyAddress)](#setreplytoreplyaddress)**  


    Optional. The email address that receives the message when a recipient replies.

-   **[setTemplateID(templateId)](#settemplateidtemplateid)**  


    The ID of the template to be merged to create this email. Specify a value for `setTemplateId`, `setHtmlBody`, or `setPlainTextBody`. Or, you can define both `setHtmlBody` and `setPlainTextBody`.

-   **[setSaveAsActivity(saveAsActivity)](#setsaveasactivitysaveasactivity)**  


    Optional. The default value is `true`, meaning the email is saved as an activity. This argument only applies if the recipient list is based on `targetObjectId` or `targetObjectIds`. If HTML email tracking is enabled for the organization, you will be able to track open rates.

-   **[setSenderDisplayName(displayName)](#setsenderdisplaynamedisplayname)**  


    Optional. The name that appears on the From line of the email. This cannot be set if the object associated with a `setOrgWideEmailAddressId` for a SingleEmailMessage has defined its `DisplayName` field.

-   **[setUseSignature(useSignature)](#setusesignatureusesignature)**  


    Indicates whether the email includes an email signature if the user has one configured. The default is `true`, meaning if the user has a signature it is included in the email unless you specify `false`.


### setBccSender(bcc)

Indicates whether the email sender receives a copy of the email that is sent. For a mass mail, the sender is only copied on the first email sent.

#### Signature

`public Void setBccSender(Boolean bcc)`





#### Parameters

-   **_bcc_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

#### Usage

**note:** If the BCC compliance option is set at the organization ​level, the user cannot add BCC addresses on standard messages. The following error code is returned: `BCC_NOT_ALLOWED_IF_BCC_ COMPLIANCE_​ENABLED`. ​Contact your Salesforce representative for information on BCC compliance.

### setReplyTo(replyAddress)

Optional. The email address that receives the message when a recipient replies.

#### Signature

`public Void setReplyTo(String replyAddress)`





#### Parameters

-   **_replyAddress_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setTemplateID(templateId)

The ID of the template to be merged to create this email. Specify a value for `setTemplateId`, `setHtmlBody`, or `setPlainTextBody`. Or, you can define both `setHtmlBody` and `setPlainTextBody`.

#### Signature

`public Void setTemplateID(ID templateId)`



#### Parameters

-   **_templateId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: Void

#### Usage

**note:** `setHtmlBody` and `setPlainTextBody` apply only to single email methods, not to mass email methods.

### setSaveAsActivity(saveAsActivity)

Optional. The default value is `true`, meaning the email is saved as an activity. This argument only applies if the recipient list is based on `targetObjectId` or `targetObjectIds`. If HTML email tracking is enabled for the organization, you will be able to track open rates.

#### Signature

`public Void setSaveAsActivity(Boolean saveAsActivity)`





#### Parameters

-   **_saveAsActivity_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

### setSenderDisplayName(displayName)

Optional. The name that appears on the From line of the email. This cannot be set if the object associated with a `setOrgWideEmailAddressId` for a SingleEmailMessage has defined its `DisplayName` field.

#### Signature

`public Void setSenderDisplayName(String displayName)`





#### Parameters

-   **_displayName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setUseSignature(useSignature)

Indicates whether the email includes an email signature if the user has one configured. The default is `true`, meaning if the user has a signature it is included in the email unless you specify `false`.

#### Signature

`public Void setUseSignature(Boolean useSignature)`





#### Parameters

-   **_useSignature_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

