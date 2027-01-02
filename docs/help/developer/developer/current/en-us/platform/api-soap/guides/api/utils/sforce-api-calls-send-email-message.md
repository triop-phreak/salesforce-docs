---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39e14d0287aecd1c000297a85321ba6ab8a7e7c9160bb8fa88c1c557728ca81d
title: sendEmailMessage()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-send-email-message.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-send-email-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5de526d0e3a47335d5611100f4f80110ff494c0ae4f64bc88c0723ff04d5aff
products:
  - Salesforce Platform
---

# `sendEmailMessage()`

Immediately sends up to 10 draft email messages.

## Syntax

For Enterprise SOAP:

```nolang
SendEmailResult[] = connection.sendEmailMessage( String[] draftEmailIds);
```

For Partner SOAP:

```nolang
SendEmailResult[] = connection.sendEmailMessage( ID[] draftEmailIds);
```

## Usage

Use this call with Lightning Platform AppExchange applications, custom applications, or other applications outside of Salesforce to send up to 10 draft email messages. The messages can include all standard email attributes (such as subject line and blind carbon copy address), use Salesforce email templates, and be in plain text or HTML format. You can use Salesforce to track the status of HTML email, including the date the email was sent, first opened, last opened, and the total number of times it was opened. (See Tracking HTML Email in the Salesforce Help for more information.)

The email address of the logged-in user is inserted in the `From Address` field of the email header. All return email and out-of-office replies go to the logged-in user. If bounce management is enabled and `SingleEmailMessage.targetObjectId` or `MassEmailMessage.targetObjectIds` is set, bounces are processed by Salesforce automatically, and the appropriate records are updated; otherwise, they go to the logged-in user. Bounce management works for contacts and leads only.

**note:** - Email messages sent with this call count against the sending organization's daily single email limit. When this limit is reached, `sendEmailMessage()` calls using SingleEmailMessage are rejected, and the user receives a [`SINGLE_EMAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) error code. However, single emails sent through the application are allowed.
- Mass email messages sent with this call count against the sending organization's daily mass email limit. When this limit is reached, `sendEmail()` calls using MassEmailMessage are rejected, and the user receives a [`MASS_MAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) error code.
- The `AllOrNone` header is not honored by this call. `sendEmailMessage()` returns partial success even if the `AllOrNone` header is set to `true`.

## Sample Code—Java

This sample creates a case and a draft email message, and sets the message fields, including the `From`, `To`, `CC`, and `BCC` recipients, subject, and body text. It also creates an attachment and sends the email message with the attachment. Finally, it writes a status message or an error message, if any, to the console.



```codesegment
public void doSendEmail() {
   try {
      //Create a case
      Case theCase = new Case();
      theCase.setSubject("Sample Case");
      SaveResult[] saveResult = connection.create(new SObject[] { theCase });
      String caseId = saveResult[0].getId();

      //Create a draft EmailMessage
      EmailMessage message = new EmailMessage();
      message.setParentId(theCase.getId());
      message.setBccAddress("bcc@email.com");
      message.setCcAddress("cc1@salesforce.com; cc2@email.com");
      message.setSubject("This is how you use the sendEmailMessage method.");
      message.setFromAddress("from@email.com");
      message.setFromName("Sample Code");
      message.setTextBody("This is the text body of the message.");
      message.setStatus("5"); //"5" means Draft
      message.setToAddress("to@email.com");
      saveResult = connection.create(new SObject[] { message });
      String emailMessageId = saveResult[0].getId();

      //Create an attachment for the draft EmailMessage
      Attachment att = new Attachment();
      byte[] fileBody = new byte[1000000];
      att.setBody(fileBody);
      att.setName("attachment");
      att.setParentId(emailMessageId);
      connection.create(new SObject[] { att });

      //Send the draft EmailMessage
      SendEmailResult[] results = connection.sendEmailMessage(messages);
      if (results[0].isSuccess()) {
         System.out.println("The email was sent successfully.");
      } else {
         System.out.println("The email failed to send: " +
            results[0].getErrors()[0].getMessage());
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
```

## Arguments

None.

## Response

[SendEmailResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-sendemail-emailresult.md)[]

## Fault

[`BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`BCC_SELF_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`EMAIL_NOT_PROCESSED_DUE_TO_PRIOR_ERROR`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`ERROR_IN_MAILER`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INSUFFICIENT_ACCESS_ON_CROSS_REFERENCE_ENTITY`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_CONTENT_TYPE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_EMAIL_ADDRESS`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_ID_FIELD`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)

[`INVALID_MESSAGE_ID_REFERENCE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)

[`MALFORMED_ID`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)

[`REQUIRED_FIELD_MISSING`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`SINGLE_EMAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`TEMPLATE_NOT_ACTIVE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`UNVERIFIED_SENDER_ADDRESS`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)
