---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2acaeb018873884ad680fbca2a45e958bfaa92def6fe552faf09f76e145f4e47
title: getFormattedThreadingToken(recordId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/emailmessages/apex-system-emailmessages-getformattedthreadingtoken.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-emailmessages-getformattedthreadingtoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a7264c1985af0262b44c1237fd035bf35b5abf7cc53892cdf7c23970388ca40
products:
  - Salesforce Platform
---

# `getFormattedThreadingToken(recordId)`

Returns an email threading token that’s formatted with the correct prefix and suffix. This token can be embedded in an outbound email body, email subject, or both the body and subject. When users reply to the email, threading tokens can be used to attach responses to a record, such as a Case record in Email-to-Case.

## Signature

`public static Id getFormattedThreadingToken(Id recordId)`



## Parameters

-   **_recordId_**:

    Type:[Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md)

    The record ID associated with the threading token.


## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md)

The returned value is a formatted string that includes a prefix and suffix, for example:


```nolang
thread::pp5XPGfmNf2hRZdRCWnrohc::
```

## Usage

When sending emails in Apex, use the returned string to match emails to a record, such as a Case record, that’s associated with the email thread. Embed the formatted token in the body or subject of outgoing emails. To find the corresponding record ID in incoming emails, use [EmailMessages.getRecordIdFromEmail(subject, textBody, htmlBody)](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-emailmessages-getrecordidfromemail.md).

If there is no existing token, `getFormattedThreadingToken` may perform a Data Manipulation Language (DML) operation to generate one.

If something goes wrong while generating the token, such as a user lacking permission to access the parent record, then null is returned.

## Example

In this sample, we send an email with a threading token so that the email and any responses are associated with the related case.


```apex
// Get your Record ID. Here, we're using a dummy Case ID.
ID caseId = Id.valueOf('500xx000000bpkTAAQ');

// Get the formatted threading token.
String formattedToken = EmailMessages.getFormattedThreadingToken(caseId);

// Create a SingleEmailMessage object.
Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();

// Set recipients and other fields.
email.setToAddresses(new String[] {'test@example.com'});

// Append the threading token to the email body (text or html), subject,
// or both body and subject.
email.setPlainTextBody('Test Email Notification text body' + '\n\n' + formattedToken);
email.setHtmlBody('Test Email Notification html body' + '<br><br>' + formattedToken);
email.setSubject('Test Notification ' + '[ ' + formattedToken + ' ]');
// ........... more fields ...........

// Send out the email.
Messaging.sendEmail(new Messaging.SingleEmailMessage[]{email});
```

