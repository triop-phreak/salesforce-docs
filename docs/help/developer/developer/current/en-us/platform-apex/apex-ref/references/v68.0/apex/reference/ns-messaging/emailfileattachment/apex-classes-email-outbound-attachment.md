---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff28c7f0cba26a98836c4fd40a62a86dc08f6ebca54c5385a259459a47266ce
title: EmailFileAttachment Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/emailfileattachment/apex-classes-email-outbound-attachment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-outbound-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dd387e4facf556a71bdcc79e2c56a3bfc9eb2c1f8e977ed5343d34c244260bd
products:
  - Salesforce Platform
---

# EmailFileAttachment Class

EmailFileAttachment is used in SingleEmailMessage to specify attachments passed in as part of the request, as opposed to existing documents in Salesforce.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

**important:** Sending an email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

-   **[EmailFileAttachment Constructors](#emailfileattachment-constructors)**  

-   **[EmailFileAttachment Properties](#emailfileattachment-properties)**  


## EmailFileAttachment Constructors

The following are constructors for `EmailFileAttachment`.

-   **[EmailFileAttachment()](#emailfileattachment)**  


    Creates a new instance of the `Messaging.EmailFileAttachment` class.


### EmailFileAttachment()

Creates a new instance of the `Messaging.EmailFileAttachment` class.

#### Signature

`public EmailFileAttachment()`



## EmailFileAttachment Properties

The following are properties for `EmailFileAttachment`.

-   **[body](#body)**  


    Gets or sets the attachment itself.

-   **[contenttype](#contenttype)**  


    Gets or sets the attachment's Content-Type.

-   **[filename](#filename)**  


    Gets or sets the name of the file to attach.

-   **[id](#id)**  


    Read-Only. Gets the attachment ID.

-   **[inline](#inline)**  


    Specifies a Content-Disposition of inline (`true`) or attachment (`false`).


### body

Gets or sets the attachment itself.

#### Signature

`public Blob body {get; set;}`



#### Property Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

### contenttype

Gets or sets the attachment's Content-Type.

#### Signature

`public String contenttype {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### filename

Gets or sets the name of the file to attach.

#### Signature

`public String filename {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### id

Read-Only. Gets the attachment ID.

#### Signature

`public Id id {get;}`



#### Property Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### inline

Specifies a Content-Disposition of inline (`true`) or attachment (`false`).

#### Signature

`public Boolean inline {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

