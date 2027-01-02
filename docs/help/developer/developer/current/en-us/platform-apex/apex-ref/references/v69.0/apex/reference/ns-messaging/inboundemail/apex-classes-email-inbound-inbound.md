---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a06a83eb06424fe080cc4a5f630a161d832e06af9e53b8ecaafe8b023db056d
title: InboundEmail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/inboundemail/apex-classes-email-inbound-inbound.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-inbound-inbound.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74c6f95ed44b7127fb245d58586d5cd2ec63b7559cdedb194db0f04983cc12d4
products:
  - Salesforce Platform
---

# InboundEmail Class

Represents an inbound email object.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

-   **[InboundEmail Constructors](#inboundemail-constructors)**  

-   **[InboundEmail Properties](#inboundemail-properties)**  


## InboundEmail Constructors

The following are constructors for `InboundEmail`.

-   **[InboundEmail()](#inboundemail)**  


    Creates a new instance of the `Messaging.InboundEmail` class.


### InboundEmail()

Creates a new instance of the `Messaging.InboundEmail` class.

#### Signature

`public InboundEmail()`



## InboundEmail Properties

The following are properties for `InboundEmail`.

-   **[authenticationResults](#authenticationresults)**  


    A list of authentication results received with the email, if any.

-   **[binaryAttachments](#binaryattachments)**  


    A list of binary attachments received with the email, if any.

-   **[ccAddresses](#ccaddresses)**  


    A list of carbon copy (CC) addresses, if any.

-   **[fromAddress](#fromaddress)**  


    The email address that appears in the From field.

-   **[fromName](#fromname)**  


    The name that appears in the From field, if any.

-   **[headers](#headers)**  


    A list of the RFC 2822 headers in the email.

-   **[htmlBody](#htmlbody)**  


    The HTML version of the email, if specified by the sender.

-   **[htmlBodyIsTruncated](#htmlbodyistruncated)**  


    Indicates whether the HTML body text is truncated (`true`) or not (`false`.)

-   **[inReplyTo](#inreplyto)**  


    The In-Reply-To field of the incoming email. Identifies the email or emails to which this one is a reply (parent emails). Contains the parent email or emails' message-IDs.

-   **[messageId](#messageid)**  


    The Message-ID—the incoming email's unique identifier.

-   **[plainTextBody](#plaintextbody)**  


    The plain text version of the email, if specified by the sender.

-   **[plainTextBodyIsTruncated](#plaintextbodyistruncated)**  


    Indicates whether the plain body text is truncated (`true`) or not (`false`.)

-   **[references](#references)**  


    The References field of the incoming email. Identifies an email thread. Contains a list of the parent emails' References and message IDs, and possibly the In-Reply-To fields.

-   **[replyTo](#replyto)**  


    The email address that appears in the reply-to header.

-   **[subject](#subject)**  


    The subject line of the email, if any.

-   **[textAttachments](#textattachments)**  


    A list of text attachments received with the email, if any.

-   **[toAddresses](#toaddresses)**  


    The email address that appears in the `To` field.


### `authenticationResults`

A list of authentication results received with the email, if any.

#### Signature

`public InboundEmail.AuthenticationResult[] authenticationResults {get; set;}`



#### Property Value

Type: [InboundEmail.AuthenticationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/inboundemail-authenticationresult/apex-class-messaging-inboundemail-authenticationresult.md#inboundemailauthenticationresult-class)[]

#### Usage

Examples of authentication results include `dkim`, `dmarc`, and `spf`.

### binaryAttachments

A list of binary attachments received with the email, if any.

#### Signature

`public InboundEmail.BinaryAttachment[] binaryAttachments {get; set;}`



#### Property Value

Type: [InboundEmail.BinaryAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/inboundemail.binaryattachment/apex-classes-email-inbound-binary.md#inboundemailbinaryattachment-class)[]

#### Usage

Examples of binary attachments include image, audio, application, and video files.

### ccAddresses

A list of carbon copy (CC) addresses, if any.

#### Signature

`public String[] ccAddresses {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[]

### fromAddress

The email address that appears in the From field.

#### Signature

`public String fromAddress {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### fromName

The name that appears in the From field, if any.

#### Signature

`public String fromName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### headers

A list of the RFC 2822 headers in the email.

#### Signature

`public InboundEmail.Header[] headers {get; set;}`



#### Property Value

Type: [InboundEmail.Header](https://developer.salesforce.com/docs/platform/apex-ref/references/messaging.inboundemail.header/apex-classes-email-inbound-header.md#inboundemailheader-class)[]

#### Usage

The list of the RFC 2822 headers includes:

-   Recieved from
-   Custom headers
-   Message-ID
-   Date

### htmlBody

The HTML version of the email, if specified by the sender.

#### Signature

`public String htmlBody {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### htmlBodyIsTruncated

Indicates whether the HTML body text is truncated (`true`) or not (`false`.)

#### Signature

`public Boolean htmlBodyIsTruncated {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### inReplyTo

The In-Reply-To field of the incoming email. Identifies the email or emails to which this one is a reply (parent emails). Contains the parent email or emails' message-IDs.

#### Signature

`public String inReplyTo {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### messageId

The Message-ID—the incoming email's unique identifier.

#### Signature

`public String messageId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### plainTextBody

The plain text version of the email, if specified by the sender.

#### Signature

`public String plainTextBody {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### plainTextBodyIsTruncated

Indicates whether the plain body text is truncated (`true`) or not (`false`.)

#### Signature

`public Boolean plainTextBodyIsTruncated {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### references

The References field of the incoming email. Identifies an email thread. Contains a list of the parent emails' References and message IDs, and possibly the In-Reply-To fields.

#### Signature

`public String[] references {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[]

### replyTo

The email address that appears in the reply-to header.

#### Signature

`public String replyTo {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

If there is no reply-to header, this field is identical to the `fromAddress` field.

### subject

The subject line of the email, if any.

#### Signature

`public String subject {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### textAttachments

A list of text attachments received with the email, if any.

#### Signature

`public InboundEmail.TextAttachment[] textAttachments {get; set;}`



#### Property Value

Type: [InboundEmail.TextAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/inboundemail.textattachment/apex-classes-email-inbound-text.md#inboundemailtextattachment-class)[]

#### Usage

The text attachments can be any of the following:

-   Attachments with a Multipurpose Internet Mail Extension (MIME) type of `text`
-   Attachments with a MIME type of `application/octet-stream` and a file name that ends with either a `.vcf` or `.vcs` extension. These are saved as `text/x-vcard` and `text/calendar` MIME types, respectively.

### toAddresses

The email address that appears in the `To` field.

#### Signature

`public String[] toAddresses {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[]

