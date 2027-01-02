---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 686325d1b7310a3b4635f5fea8d0a6816efc1a9a981b1d0282fbcd7dd11c0385
title: Messaging Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/apex-namespace-messaging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dca483e26d586e0cb965c1f78ef2c4ca1ac139e781bdec088bcb7e3ec7e6cb7
products:
  - Salesforce Platform
---

# Messaging Namespace

The `Messaging` namespace provides classes and methods for Salesforce notifications and email functionality.

The `Messaging` namespace includes these classes, enums, and interfaces.

-   **[AttachmentRetrievalOption Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/attachmentretrievaloptionenum/apex-enum-messaging-attachmentretrievaloptionenum.md)**  


    Provides options for including attachment metadata only, attachment metadata and content, or excluding attachments.

-   **[ActionableNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/actionablenotification/apex-class-messaging-actionablenotification.md#actionablenotification-class)**  


    Contains information about an actionable custom notification.

-   **[ActionableNotification.Builder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/actionablenotification-builder/apex-class-messaging-actionablenotification-builder.md#actionablenotificationbuilder-class)**  


    Contains methods to build an instance of the `Messaging.ActionableNotification` class, which is used to configure actionable notifications for mobile devices.

-   **[ActionError Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/actionerror/apex-enum-messaging-actionerror.md)**  


    Specifies the error that occurred during the execution of an actionable notification.

-   **[ActionResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/actionresult/apex-class-messaging-actionresult.md#actionresult-class)**  


    Contains information about the execution of an actionable notification.

-   **[ActionResult.Builder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/actionresult-builder/apex-class-messaging-actionresult-builder.md#actionresultbuilder-class)**  


    Contains methods to build and validate an instance of the `Messaging.ActionResult` class.

-   **[CustomNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/customnotification/apex-class-messaging-customnotification.md#customnotification-class)**  


    `CustomNotification` is used to create, configure, and send custom notifications from Apex code.

-   **[Email Class (Base Email Methods)](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/email/apex-classes-email-outbound-base.md#email-class-base-email-methods)**  


    Contains base email methods common to both single and mass email.

-   **[EmailFileAttachment Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/emailfileattachment/apex-classes-email-outbound-attachment.md#emailfileattachment-class)**  


    EmailFileAttachment is used in SingleEmailMessage to specify attachments passed in as part of the request, as opposed to existing documents in Salesforce.

-   **[InboundEmail Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundemail/apex-classes-email-inbound-inbound.md#inboundemail-class)**  


    Represents an inbound email object.

-   **[InboundEmail.AuthenticationResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundemail-authenticationresult/apex-class-messaging-inboundemail-authenticationresult.md#inboundemailauthenticationresult-class)**  


    Contains the authentication type and response for inbound emails.

-   **[InboundEmail.AuthenticationResultField Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundemail-authenticationresultfield/apex-class-messaging-inboundemail-authenticationresultfield.md#inboundemailauthenticationresultfield-class)**  


    Contains field data from the authentication result response for inbound emails.

-   **[InboundEmail.BinaryAttachment Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundemail.binaryattachment/apex-classes-email-inbound-binary.md#inboundemailbinaryattachment-class)**  


    An InboundEmail object stores binary attachments in an InboundEmail.BinaryAttachment object.

-   **[InboundEmail.TextAttachment Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundemail.textattachment/apex-classes-email-inbound-text.md#inboundemailtextattachment-class)**  


    An InboundEmail object stores text attachments in an InboundEmail.TextAttachment object.

-   **[InboundEmailResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundemailresult/apex-classes-email-inbound-result.md#inboundemailresult-class)**  


    The InboundEmailResult object is used to return the result of the email service. If this object is null, the result is assumed to be successful.

-   **[InboundEnvelope Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/inboundenvelope/apex-classes-email-inbound-envelope.md#inboundenvelope-class)**  


    The InboundEnvelope object stores the envelope information associated with the inbound email, and has the following fields.

-   **[MassEmailMessage Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/massemailmessage/apex-classes-email-outbound-mass.md#massemailmessage-class)**  


    Contains methods for sending mass email.

-   **[InboundEmail.Header Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/messaging.inboundemail.header/apex-classes-email-inbound-header.md#inboundemailheader-class)**  


    An InboundEmail object stores RFC 2822 email header information in an InboundEmail.Header object with the following properties.

-   **[PushNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/pushnotification/apex-classes-push-notification.md)**  


    `PushNotification` is used to configure push notifications and send them from an Apex trigger.

-   **[PushNotificationPayload Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/pushnotificationpayload/apex-classes-push-notification-payload.md)**  


    Contains methods to create the notification message payload for an Apple device.

-   **[NotificationActionHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/notificationactionhandler/apex-interface-messaging-notificationactionhandler.md#notificationactionhandler-interface)**  


    Implement this interface to execute an action on a custom notification.

-   **[RenderEmailTemplateBodyResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/renderemailtemplatebodyresult/apex-class-messaging-renderemailtemplatebodyresult.md#renderemailtemplatebodyresult-class)**  


    Contains the results for rendering email templates.

-   **[RenderEmailTemplateError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/renderemailtemplateerror/apex-class-messaging-renderemailtemplateerror.md#renderemailtemplateerror-class)**  


    Represents an error that the `RenderEmailTemplateBodyResult` object can contain.

-   **[SendEmailError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/sendemailerror/apex-classes-email-outbound-sendemailerror.md#sendemailerror-class)**  


    Represents an error that the SendEmailResult object may contain.

-   **[SendEmailResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/sendemailresult/apex-classes-email-outbound-sendemailresult.md#sendemailresult-class)**  


    Contains the result of sending an email message.

-   **[SingleEmailMessage Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-messaging/singleemailmessage/apex-classes-email-outbound-single.md#singleemailmessage-class)**  


    Contains methods for sending single email messages.


