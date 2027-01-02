---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc87f2a7fae2e4ddc39eaaef0e9905f89b72dfd0402e6b2f629f17a457dc6478
title: SendEmailError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/sendemailerror/apex-classes-email-outbound-sendemailerror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-outbound-sendemailerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eca3aa730868cfaa6cc6bbcc70864bd1c7503c75311c46a9d1ab744ee52d7bc
products:
  - Salesforce Platform
---

# SendEmailError Class

Represents an error that the SendEmailResult object may contain.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

**important:** Sending an email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

## SendEmailError Methods

The following are methods for `SendEmailError`. All are instance methods.

-   **[getFields()](#getfields)**  


    A list of one or more field names. Identifies which fields in the object, if any, affected the error condition.

-   **[getMessage()](#getmessage)**  


    The text of the error message.

-   **[getStatusCode()](#getstatuscode)**  


    Returns a code that characterizes the error.

-   **[getTargetObjectId()](#gettargetobjectid)**  


    The ID of the target record for which the error occurred.


### getFields()

A list of one or more field names. Identifies which fields in the object, if any, affected the error condition.

#### Signature

`public String[] getFields()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[]

### getMessage()

The text of the error message.

#### Signature

`public String getMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStatusCode()

Returns a code that characterizes the error.

#### Signature

`public System.StatusCode getStatusCode()`



#### Return Value

Type: System.StatusCode

#### Usage

The full list of status codes is available in the WSDL file for your organization. For more information about accessing the WSDL file for your organization, see *Downloading Salesforce WSDLs and Client Authentication Certificates* in the Salesforce online help.

### getTargetObjectId()

The ID of the target record for which the error occurred.

#### Signature

`public String getTargetObjectId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

