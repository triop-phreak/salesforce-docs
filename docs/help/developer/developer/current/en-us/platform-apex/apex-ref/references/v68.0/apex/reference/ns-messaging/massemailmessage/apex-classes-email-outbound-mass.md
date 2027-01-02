---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 628b2b1b77001f377d1d98977dcb23c15f1680aaa7449553b4aa002d4a60f260
title: MassEmailMessage Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/massemailmessage/apex-classes-email-outbound-mass.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-email-outbound-mass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec414a5583bb67c651c2a43ab5ff322f853ee3ee3058aa412b4bacdee033d3d7
products:
  - Salesforce Platform
---

# MassEmailMessage Class

Contains methods for sending mass email.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

**important:** Sending an email by using Apex requires domain-level and user-level email verification. System-generated emails also require verification of the From email address. Email delivery fails if any of these verifications is incomplete. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US&type=5).

MassEmailMessage extends Email and inherits all of its methods. All base email (`Email` class) methods are also available to the `MassEmailMessage` objects.

-   **[MassEmailMessage Constructors](#massemailmessage-constructors)**  

-   **[MassEmailMessage Methods](#massemailmessage-methods)**  


**See Also**  


-   [Email Class (Base Email Methods)](https://developer.salesforce.com/docs/platform/apex-ref/ns-messaging/email/apex-classes-email-outbound-base.md)

## MassEmailMessage Constructors

The following are constructors for `MassEmailMessage`.

-   **[MassEmailMessage()](#massemailmessage)**  


    Creates a new instance of the `Messaging.MassEmailMessage` class.


### MassEmailMessage()

Creates a new instance of the `Messaging.MassEmailMessage` class.

#### Signature

`public MassEmailMessage()`



## MassEmailMessage Methods

The following are methods for `MassEmailMessage`. All are instance methods. All base email (`Email` class) methods are also available to the `MassEmailMessage` objects. These methods are described in [Email Class (Base Email Methods)](https://developer.salesforce.com/docs/platform/apex-ref/references/email/apex-classes-email-outbound-base.md#email-class-base-email-methods).

-   **[setDescription(description)](#setdescriptiondescription)**  


    The description of the email.

-   **[setTargetObjectIds(targetObjectIds)](#settargetobjectidstargetobjectids)**  


    A list of IDs of the contacts, leads, or users to which the email will be sent. The IDs you specify set the context and ensure that merge fields in the template contain the correct data. The objects must be of the same type (all contacts, all leads, or all users).

-   **[setWhatIds(whatIds)](#setwhatidswhatids)**  


    Optional. If you specify a list of contacts for the `targetObjectIds` field, you can specify a list of `whatIds` as well. This helps to further ensure that merge fields in the template contain the correct data.


### setDescription(description)

The description of the email.

#### Signature

`public Void setDescription(String description)`



#### Parameters

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setTargetObjectIds(targetObjectIds)

A list of IDs of the contacts, leads, or users to which the email will be sent. The IDs you specify set the context and ensure that merge fields in the template contain the correct data. The objects must be of the same type (all contacts, all leads, or all users).

#### Signature

`public Void setTargetObjectIds(ID[] targetObjectIds)`



#### Parameters

-   **_targetObjectIds_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)[]


#### Return Value

Type: Void

#### Usage

You can list multiple IDs per email. If you specify a value for the `targetObjectIds` field, optionally specify a `whatId` as well to set the email context to a user, contact, or lead. This ensures that merge fields in the template contain the correct data. Each ID counts against the sending organization’s daily mass email limit, except for user IDs. Each ID counts against the sending organization’s daily mass email limit, except for IDs of users in the organization.

Do not specify the IDs of records that have the `Email Opt Out` option selected.

All emails must have a recipient value in at least one of the following fields:

-   `toAddresses`
-   `ccAddresses`
-   `bccAddresses`
-   `targetObjectId`

### setWhatIds(whatIds)

Optional. If you specify a list of contacts for the `targetObjectIds` field, you can specify a list of `whatIds` as well. This helps to further ensure that merge fields in the template contain the correct data.

#### Signature

`public Void setWhatIds(ID[] whatIds)`



#### Parameters

-   **_whatIds_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)[]


#### Return Value

Type: Void

#### Usage

The values must be one of the following types:

-   Contract
-   Case
-   Opportunity
-   Product

**note:** If you specify `whatIds`, specify one for each `targetObjectId`; otherwise, you will receive an `INVALID_ID_FIELD` error.

