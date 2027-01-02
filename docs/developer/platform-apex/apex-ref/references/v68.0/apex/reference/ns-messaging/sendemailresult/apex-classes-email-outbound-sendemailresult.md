---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 906c7b93a4f4cafb6097426c14584368a37483f723447b3ff45acbd9dacb0fa4
title: SendEmailResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/sendemailresult/apex-classes-email-outbound-sendemailresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-outbound-sendemailresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a111cc60b66e037329466672762a3e98fe96eebf92ab5e4621309f20dd8baf3
products:
  - Salesforce Platform
---

# SendEmailResult Class

Contains the result of sending an email message.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

**important:** Sending an email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

## SendEmailResult Methods

The following are methods for `SendEmailResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurred during the `sendEmail` method, a `SendEmailError` object is returned.

-   **[isSuccess()](#issuccess)**  


    Indicates whether the email was successfully submitted for delivery (`true`) or not (`false`). Even if `isSuccess` is true, it does not mean the intended recipients received the email, as there could have been a problem with the email address or it could have bounced or been blocked by a spam blocker.


### getErrors()

If an error occurred during the `sendEmail` method, a `SendEmailError` object is returned.

#### Signature

`public SendEmailError[] getErrors()`



#### Return Value

Type: [Messaging.SendEmailError](https://developer.salesforce.com/docs/platform/apex-ref/references/sendemailerror/apex-classes-email-outbound-sendemailerror.md#sendemailerror-class)[]

### isSuccess()

Indicates whether the email was successfully submitted for delivery (`true`) or not (`false`). Even if `isSuccess` is true, it does not mean the intended recipients received the email, as there could have been a problem with the email address or it could have bounced or been blocked by a spam blocker.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

