---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13e18e402a73c0c8689d6b62df77097cf2801cf9c9d8e4e7c82f547e082fbf9d
title: InboundEmail.BinaryAttachment Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/inboundemail.binaryattachment/apex-classes-email-inbound-binary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-inbound-binary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8e92b6f996b1ebff63986fe62d1b72011e36a5ce1fb8e62d0cee5426cc06de1
products:
  - Salesforce Platform
---

# InboundEmail.BinaryAttachment Class

An InboundEmail object stores binary attachments in an InboundEmail.BinaryAttachment object.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

Examples of binary attachments include image, audio, application, and video files.

-   **[InboundEmail.BinaryAttachment Constructors](#inboundemailbinaryattachment-constructors)**  

-   **[InboundEmail.BinaryAttachment Properties](#inboundemailbinaryattachment-properties)**  


## InboundEmail.BinaryAttachment Constructors

The following are constructors for `InboundEmail.BinaryAttachment`.

-   **[InboundEmail.BinaryAttachment()](#inboundemailbinaryattachment)**  


    Creates a new instance of the `Messaging.InboundEmail.BinaryAttachment` class.


### InboundEmail.BinaryAttachment()

Creates a new instance of the `Messaging.InboundEmail.BinaryAttachment` class.

#### Signature

`public InboundEmail.BinaryAttachment()`



## InboundEmail.BinaryAttachment Properties

The following are properties for `InboundEmail.BinaryAttachment`.

-   **[body](#body)**  


    The body of the attachment.

-   **[fileName](#filename)**  


    The name of the attached file.

-   **[headers](#headers)**  


    Any header values associated with the attachment. Examples of header names include `Content-Type`, `Content-Transfer-Encoding`, and `Content-ID`.

-   **[mimeTypeSubType](#mimetypesubtype)**  


    The primary and sub MIME-type.


### body

The body of the attachment.

#### Signature

`public Blob body {get; set;}`



#### Property Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

### fileName

The name of the attached file.

#### Signature

`public String fileName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### headers

Any header values associated with the attachment. Examples of header names include `Content-Type`, `Content-Transfer-Encoding`, and `Content-ID`.

#### Signature

`public List<Messaging.InboundEmail.Header> headers {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Messaging.InboundEmail.Header](https://developer.salesforce.com/docs/platform/apex-ref/references/messaging.inboundemail.header/apex-classes-email-inbound-header.md#inboundemailheader-class)>

### mimeTypeSubType

The primary and sub MIME-type.

#### Signature

`public String mimeTypeSubType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

