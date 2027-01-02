---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d24f1b016bf0702f77c4ab8980a6b4d3bd87b0d3310326b5c0e6efa87b1ccb5e
title: generateThreadingMessageId(caseId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/cases/apex-system-cases-generatethreadingmessageid.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-cases-generatethreadingmessageid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12850ed9b97c6de0b12e17f0c593fab35fe9955f4bf682b65ee390762f3dd222
products:
  - Salesforce Platform
---

# generateThreadingMessageId(caseId)

Returns an RFC 2822-compliant message identifier that contains information used to match the email and its replies to a case.

## Signature

`public static String generateThreadingMessageId(Id caseId)`

## Parameters

-   **_caseId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md) The case SObject ID to which replies to this email should be attached.

## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md)

## Usage

Use the returned message identifier when sending case-related emails in Apex. The returned message identifier can be used in Message-ID or References headers. However, because Salesforce doesn’t let users specify the Message-ID, we set this identifier in the References header. When users reply to the sent email, replies should be attached to the specified case.

## Example

In this sample, we create an email with a message identifier so that the email and any responses can be associated with the related case.


```apex
//Get your Case ID. Here we use a dummy ID
ID caseId = Id.valueOf('500xx000000bpkTAAQ');
//Create a SingleEmailMessage object
Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();
//Set recipients and other fields
email.setToAddresses(new String[] {'test@salesforce.com'});
email.setPlainTextBody('Test Email Notification');
//........... more fields ...........
//Get the threading message identifier
String messageId = Cases.generateThreadingMessageId(caseId);
//Insert the message identifier into the References header
email.setReferences(messageId);
//Send out the email
Messaging.sendEmail(new Messaging.SingleEmailMessage[]{email});
```

