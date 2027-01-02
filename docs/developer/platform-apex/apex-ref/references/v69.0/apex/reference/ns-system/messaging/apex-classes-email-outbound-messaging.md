---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 380b209a45e3f482d9dc8c8f9379902d2fd4d14c4356d7eea9f4d22844339c9e
title: Messaging Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/messaging/apex-classes-email-outbound-messaging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-outbound-messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40b446cc3cc33fb7add3fed64c1f11093f27eab32968db4e5557527148ad55a4
products:
  - Salesforce Platform
---

# Messaging Class

Contains messaging methods used when sending a single or mass email.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

**important:** Sending email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

## Messaging Methods

The following are methods for `Messaging`. All are instance methods.

-   **[extractInboundEmail(source, includeForwardedAttachments)](#extractinboundemailsource-includeforwardedattachments)**  


    Use this method in your email service code to control how to parse and process forwarded or attached emails. Returns an instance of `Messaging.InboundEmail` from a stream of data that is in RFC822 format. The data stream can be a forwarded email in an attachment to an existing InboundEmail, or a stream from another source.

-   **[reserveMassEmailCapacity(amountReserved)](#reservemassemailcapacityamountreserved)**  


    Reserves email capacity to send mass email to the specified number of email addresses, after the current transaction commits.

-   **[reserveSingleEmailCapacity(amountReserved)](#reservesingleemailcapacityamountreserved)**  


    Reserves email capacity to send single email to the specified number of email addresses, after the current transaction commits.

-   **[sendEmail(emails, allOrNothing)](#sendemailemails-allornothing)**  


    Sends the list of emails instantiated with either `SingleEmailMessage` or `MassEmailMessage` and returns a list of SendEmailResult objects. When org preferences are set to save EmailMessage objects and a trigger is defined for EmailMessage objects, the trigger is fired for each `SingleEmailMessage` individually. The `sendEmail` method can be called 10 times per Apex transaction and each method invocation can include up to 100 "To", 25 "Cc", and 25 "Bcc" recipients.

-   **[sendEmailMessage(emailMessageIds, allOrNothing)](#sendemailmessageemailmessageids-allornothing)**  


    Sends draft email messages as defined by the specified email message IDs and returns a list of SendEmailResult objects.

-   **[renderEmailTemplate(whoId, whatId, bodies)](#renderemailtemplatewhoid-whatid-bodies)**  


    Replaces merge fields in text bodies of email templates with values from Salesforce records. Returns an array of `RenderEmailTemplateBodyResult` objects, each of which corresponds to an element in the supplied array of text bodies. Each `RenderEmailTemplateBodyResult` provides a success or failure indication, along with either an error code or the rendered text.

-   **[renderStoredEmailTemplate(templateId, whoId, whatId)](#renderstoredemailtemplatetemplateid-whoid-whatid)**  


    Renders a text, custom, HTML, or Visualforce email template that exists in the database into an instance of `Messaging.SingleEmailMessage`. Includes all attachment content in the returned email message.

-   **[renderStoredEmailTemplate(templateId, whoId, whatId, attachmentRetrievalOption)](#renderstoredemailtemplatetemplateid-whoid-whatid-attachmentretrievaloption)**  


    Renders a text, custom, HTML, or Visualforce email template that exists in the database into an instance of `Messaging.SingleEmailMessage`. Provides options for including attachment metadata only, attachment metadata and content, or excluding attachments.

-   **[renderStoredEmailTemplate(templateId, whoId, whatId, attachmentRetrievalOption, updateEmailTemplateUsage)](#renderstoredemailtemplatetemplateid-whoid-whatid-attachmentretrievaloption-updateemailtemplateusage)**  


    Renders a text, custom, HTML, or Visualforce email template that exists in the database into an instance of `Messaging.SingleEmailMessage`. Provides options for including attachment metadata only, attachment metadata and content, or excluding attachments.


### extractInboundEmail(source, includeForwardedAttachments)

Use this method in your email service code to control how to parse and process forwarded or attached emails. Returns an instance of `Messaging.InboundEmail` from a stream of data that is in RFC822 format. The data stream can be a forwarded email in an attachment to an existing InboundEmail, or a stream from another source.

#### Signature

`public static Messaging.InboundEmail extractInboundEmail(Object source, Boolean includeForwardedAttachments)`



#### Parameters

-   **_source_**:

    Type:

    Object An instance of `Messaging.InboundEmail.BinaryAttachment` whose MimeTypeSubtype is `message/rfc822` or a Blob. If _source_ is a Blob, then supply a byte array in RFC822 format.

-   **_includeForwardedAttachments_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    This parameter controls how attachments to embedded or forwarded emails are handled. Set to `true` to provide all attachments, even attachments in embedded emails in the `binaryAttachments` and `textAttachments` properties of the returned value. Set to `false` to provide only the attachments that are at the top level of the source email.


#### Return Value

Type: [Messaging.InboundEmail](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/inboundemail/apex-classes-email-inbound-inbound.md#inboundemail-class)

### reserveMassEmailCapacity(amountReserved)

Reserves email capacity to send mass email to the specified number of email addresses, after the current transaction commits.

#### Signature

`public Void reserveMassEmailCapacity(Integer amountReserved)`



#### Parameters

-   **_amountReserved_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: Void

#### Usage

This method can be called when you know in advance how many addresses emails will be sent to as a result of the transaction. If the transaction would cause the organization to exceed its daily email limit, using this method results in the following error: `System.HandledException: The daily limit for the org would be exceeded by this request.`If the organization doesn’t have permission to send API or mass email, using this method results in the following error: `System.NoAccessException: The organization is not permitted to send email.`

### reserveSingleEmailCapacity(amountReserved)

Reserves email capacity to send single email to the specified number of email addresses, after the current transaction commits.

#### Signature

`public Void reserveSingleEmailCapacity(Integer amountReserved)`



#### Parameters

-   **_amountReserved_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: Void

#### Usage

This method can be called when you know in advance how many addresses emails will be sent to as a result of the transaction. If the transaction would cause the organization to exceed its daily email limit, using this method results in the following error: `System.HandledException: The daily limit for the org would be exceeded by this request.`If the organization doesn’t have permission to send API or mass email, using this method results in the following error: `System.NoAccessException: The organization is not permitted to send email.`

### sendEmail(emails, allOrNothing)

Sends the list of emails instantiated with either `SingleEmailMessage` or `MassEmailMessage` and returns a list of SendEmailResult objects. When org preferences are set to save EmailMessage objects and a trigger is defined for EmailMessage objects, the trigger is fired for each `SingleEmailMessage` individually. The `sendEmail` method can be called 10 times per Apex transaction and each method invocation can include up to 100 "To", 25 "Cc", and 25 "Bcc" recipients.

#### Signature

`public Messaging.SendEmailResult[] sendEmail(Messaging.Email[] emails, Boolean allOrNothing)`





#### Parameters

-   **_emails_**:

    Type: [Messaging.Email](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/email/apex-classes-email-outbound-base.md#email-class-base-email-methods)[]

-   **_allOrNothing_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    The optional _opt_allOrNone_ parameter specifies whether `sendEmail` prevents delivery of all other messages when any of the messages fail due to an error (`true`), or whether it allows delivery of the messages that don't have errors (`false`). The default is `true`.


#### Return Value

Type: [Messaging.SendEmailResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/sendemailresult/apex-classes-email-outbound-sendemailresult.md#sendemailresult-class)[]

### `sendEmailMessage(emailMessageIds, allOrNothing)`

Sends draft email messages as defined by the specified email message IDs and returns a list of SendEmailResult objects.

#### Signature

`public Messaging.SendEmailResult[] sendEmailMessage(List<ID> emailMessageIds, Boolean allOrNothing)`





#### Parameters

-   **_emailMessageIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)\>

-   **_allOrNothing_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Messaging.SendEmailResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/sendemailresult/apex-classes-email-outbound-sendemailresult.md#sendemailresult-class)[]

If the _emailMessageIds_ parameter is null, the method throws a `System.IllegalArgumentException` exception.

#### Usage

The `sendEmailMessage` method assumes that the optional _allOrNothing_ parameter is always `false` and ignores the value you set. Delivery of all messages is attempted even if some messages fail due to an error.

The email address of the user calling the `sendEmailMessage` method is inserted in the From Address field of the email header and the Email Message record.

#### Example

This example shows how to send a draft email message. It creates a case and a new email message associated with the case. Next, the example sends a draft email message and checks the results. Before running this example, make sure to replace the email address with a valid address.


```apex
Case c = new Case();
insert as user c;

EmailMessage e = new EmailMessage();
e.parentid = c.id;
// Set to draft status.
// This status is required 
// for sendEmailMessage().
e.Status = '5'; 
e.TextBody = 
  'Sample email message.';
e.Subject = 'Apex sample';
e.ToAddress = 'customer@email.com';
insert as user e;

List<Messaging.SendEmailResult> 
  results = 
  Messaging.sendEmailMessage(new ID[] 
    { e.id });

Assert.areEqual(1, results.size());
Assert.isTrue(results[0].success);

```

#### Versioned Behavior Changes

In API version 54.0 and later, a null _emailMessageIds_ parameter results in a `System.IllegalArgumentException` exception. In API version 53.0 and earlier, a null _emailMessageIds_ parameter results in an error.

### renderEmailTemplate(whoId, whatId, bodies)

Replaces merge fields in text bodies of email templates with values from Salesforce records. Returns an array of `RenderEmailTemplateBodyResult` objects, each of which corresponds to an element in the supplied array of text bodies. Each `RenderEmailTemplateBodyResult` provides a success or failure indication, along with either an error code or the rendered text.

#### Signature

`public static List<Messaging.RenderEmailTemplateBodyResult> renderEmailTemplate(String whoId, String whatId, List<String> bodies)`



#### Parameters

-   **_whoId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The identifier of an object in the database, typically a contact, lead, or user. The database record for that object is read and used in merge field processing.

-   **_whatId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    Identifies

    an object in the database like an account or opportunity. The record for that object is read and used in merge field processing.

-   **_bodies_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)\>

    An array of strings that are examined for merge field references. The corresponding data from the object referenced by the `whoId` or `whatId` replaces the merge field reference.


#### Return Value

Type: List\<Messaging.RenderEmailTemplateBodyResult>

#### Usage

Use this method in situations in which you want to dynamically compose blocks of text that are enriched with data from the database. You can then use the the rendered blocks of text to compose and send an email or update a text value in another database record.

Executing the `renderEmailTemplate` method counts toward the SOQL governor limit. The number of SOQL queries that this method consumes is the number of elements in the list of strings passed in the _bodies_ parameter.

**See Also**  


-   [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html)

### renderStoredEmailTemplate(templateId, whoId, whatId)

Renders a text, custom, HTML, or Visualforce email template that exists in the database into an instance of `Messaging.SingleEmailMessage`. Includes all attachment content in the returned email message.

#### Signature

`public static Messaging.SingleEmailMessage renderStoredEmailTemplate(String templateId, String whoId, String whatId)`



#### Parameters

-   **_templateId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    An email template that exists in the database, such as text, HTML, custom, and Visualforce templates.

-   **_whoId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The identifier of an object in the database, typically a contact, lead, or user. The database record for that object is read and used in merge field processing.

-   **_whatId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    Identifies

    an object in the database, like an account or opportunity. The record for that object is read and used in merge field processing.


#### Return Value

Type: [Messaging.SingleEmailMessage](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/singleemailmessage/apex-classes-email-outbound-single.md#singleemailmessage-class)

#### Usage

Executing the `renderStoredEmailTemplate` method counts toward the SOQL governor limit as one query.

**See Also**  


-   [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html)

### renderStoredEmailTemplate(templateId, whoId, whatId, attachmentRetrievalOption)

Renders a text, custom, HTML, or Visualforce email template that exists in the database into an instance of `Messaging.SingleEmailMessage`. Provides options for including attachment metadata only, attachment metadata and content, or excluding attachments.

#### Signature

`public static Messaging.SingleEmailMessage renderStoredEmailTemplate(String templateId, String whoId, String whatId, Messaging.AttachmentRetrievalOption attachmentRetrievalOption)`



#### Parameters

-   **_templateId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    An email template that exists in the database, such as text, HTML, custom, and Visualforce templates.

-   **_whoId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The identifier of an object in the database, typically a contact, lead, or user. The database record for that object is read and used in merge field processing.

-   **_whatId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    Identifies

    an object in the database, like an account or opportunity. The record for that object is read and used in merge field processing.

-   **_attachmentRetrievalOption_**:

    Type: [Messaging.AttachmentRetrievalOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/attachmentretrievaloptionenum/apex-enum-messaging-attachmentretrievaloptionenum.md)

    Specifies options for including attachments in the `fileAttachments` property of the returned `Messaging.SingleEmailMessage`. Set to one of the [Messaging.AttachmentRetrievalOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/attachmentretrievaloptionenum/apex-enum-messaging-attachmentretrievaloptionenum.md) values to include attachment metadata only, attachment metadata and content, or to exclude attachments.

    **note:** When the _attachmentRetrievalOption_ parameter is *not* set to `NONE`, the `entityAttachments` property of `Messaging.SingleEmailMessage` contains the ID of the Salesforce content objects to attach (ContentVersion or Document). The `fileAttachments` property contains the IDs of attachments, in addition to all the IDs in the `entityAttachments` property. As a result, the ID values in `entityAttachments` are duplicates of the IDs in the `fileAttachments` property. If you call `renderStoredEmailTemplate()` by passing the `METADATA_WITH_BODY` option, and send the rendered email message, the email will contain duplicate attachments. Before using the returned email message with [sendEmail(emails, allOrNothing)](#sendemailemails-allornothing), you can remove attachments from `fileAttachments` that are duplicated in `entityAttachments`.


#### Return Value

Type: [Messaging.SingleEmailMessage](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/singleemailmessage/apex-classes-email-outbound-single.md#singleemailmessage-class)

#### Usage

Executing the `renderStoredEmailTemplate` method counts toward the SOQL governor limit as one query.

### renderStoredEmailTemplate(templateId, whoId, whatId, attachmentRetrievalOption, updateEmailTemplateUsage)

Renders a text, custom, HTML, or Visualforce email template that exists in the database into an instance of `Messaging.SingleEmailMessage`. Provides options for including attachment metadata only, attachment metadata and content, or excluding attachments.

#### Signature

`public static Messaging.SingleEmailMessage renderStoredEmailTemplate(String templateId, String whoId, String whatId, Messaging.AttachmentRetrievalOption attachmentRetrievalOption, Boolean updateEmailTemplateUsage)`



#### Parameters

-   **_templateId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    An email template that exists in the database, such as text, HTML, custom, and Visualforce templates.

-   **_whoId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The identifier of an object in the database, typically a contact, lead, or user. The database record for that object is read and used in merge field processing.

-   **_whatId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    Identifies

    an object in the database, like an account or opportunity. The record for that object is read and used in merge field processing.

-   **_attachmentRetrievalOption_**:

    Type: [Messaging.AttachmentRetrievalOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/attachmentretrievaloptionenum/apex-enum-messaging-attachmentretrievaloptionenum.md)

    Specifies options for including attachments in the `fileAttachments` property of the returned `Messaging.SingleEmailMessage`. Set to one of the [Messaging.AttachmentRetrievalOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/attachmentretrievaloptionenum/apex-enum-messaging-attachmentretrievaloptionenum.md) values to include attachment metadata only, attachment metadata and content, or to exclude attachments.

    **note:** When the _attachmentRetrievalOption_ parameter is *not* set to `NONE`, the `entityAttachments` property of `Messaging.SingleEmailMessage` contains the ID of the Salesforce content objects to attach (ContentVersion or Document). The `fileAttachments` property contains the IDs of attachments, in addition to all the IDs in the `entityAttachments` property. As a result, the ID values in `entityAttachments` are duplicates of the IDs in the `fileAttachments` property. If you call `renderStoredEmailTemplate()` by passing the `METADATA_WITH_BODY` option, and send the rendered email message, the email will contain duplicate attachments. Before using the returned email message with [sendEmail(emails, allOrNothing)](#sendemailemails-allornothing), you can remove attachments from `fileAttachments` that are duplicated in `entityAttachments`.

-   **_updateEmailTemplateUsage_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Specifies whether the usage field in the EmailTemplate record is updated upon successful rendering.


#### Return Value

Type: [Messaging.SingleEmailMessage](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/singleemailmessage/apex-classes-email-outbound-single.md#singleemailmessage-class)

#### Usage

Executing the `renderStoredEmailTemplate` method counts toward the SOQL governor limit as one query.

