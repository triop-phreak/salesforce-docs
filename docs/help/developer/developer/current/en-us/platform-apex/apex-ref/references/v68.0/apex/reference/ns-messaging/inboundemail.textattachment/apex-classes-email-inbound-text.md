---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29a6bd0f58e3fd2f2b07e1ba28509632b88d1440faf914d7f47f020d5b13df79
title: InboundEmail.TextAttachment Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/inboundemail.textattachment/apex-classes-email-inbound-text.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-inbound-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b0dc5fe015ff573912a4b08c88c5def41e4b038aa9528ff0f76074fd87c95a7
products:
  - Salesforce Platform
---

# InboundEmail.TextAttachment Class

An InboundEmail object stores text attachments in an InboundEmail.TextAttachment object.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

The text attachments can be any of the following:

-   Attachments with a Multipurpose Internet Mail Extension (MIME) type of `text`
-   Attachments with a MIME type of `application/octet-stream` and a file name that ends with either a `.vcf` or `.vcs` extension. These are saved as `text/x-vcard` and `text/calendar` MIME types, respectively.

-   **[InboundEmail.TextAttachment Constructors](#inboundemailtextattachment-constructors)**  

-   **[InboundEmail.TextAttachment Properties](#inboundemailtextattachment-properties)**  


## InboundEmail.TextAttachment Constructors

The following are constructors for `InboundEmail.TextAttachment`.

-   **[InboundEmail.TextAttachment()](#inboundemailtextattachment)**  


    Creates a new instance of the `Messaging.InboundEmail.TextAttachment` class.


### InboundEmail.TextAttachment()

Creates a new instance of the `Messaging.InboundEmail.TextAttachment` class.

#### Signature

`public InboundEmail.TextAttachment()`



## InboundEmail.TextAttachment Properties

The following are properties for `InboundEmail.TextAttachment`.

-   **[body](#body)**  


    The body of the attachment.

-   **[bodyIsTruncated](#bodyistruncated)**  


    Indicates whether the attachment body text is truncated (`true`) or not (`false`.)

-   **[charset](#charset)**  


    The original character set of the body field. The body is re-encoded as UTF-8 as input to the Apex method.

-   **[fileName](#filename)**  


    The name of the attached file.

-   **[headers](#headers)**  


    Any header values associated with the attachment. Examples of header names include `Content-Type`, `Content-Transfer-Encoding`, and `Content-ID`.

-   **[mimeTypeSubType](#mimetypesubtype)**  


    The primary and sub MIME-type.


### body

The body of the attachment.

#### Signature

`public String body {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### bodyIsTruncated

Indicates whether the attachment body text is truncated (`true`) or not (`false`.)

#### Signature

`public Boolean bodyIsTruncated {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### charset

The original character set of the body field. The body is re-encoded as UTF-8 as input to the Apex method.

#### Signature

`public String charset {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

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

