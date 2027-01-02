---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88aafa413df8b7a396e399935c8dcbb9681bba2576128bba2e19df27588f443b
title: Invoking Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-invoking.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-invoking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a6a8dead5b458991d6d90db6a2d9f68ba7a04f5da7036d15512a12a7ef2a8cb
products:
  - Salesforce Platform
---

# Invoking Apex

You can run Apex code with triggers, or asynchronously, or as SOAP or REST web services.

- [Anonymous Blocks](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-anonymous-block.md)


    An anonymous block is Apex code that doesn’t get stored in the metadata, but that you can compile and execute.

- [Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers.md)


    Apex can be invoked by using _triggers_. Apex triggers enable you to perform custom actions before or after changes to Salesforce records, such as insertions, updates, or deletions.

- [Asynchronous Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-async-overview.md)


    Apex offers multiple ways for running your Apex code asynchronously. Choose the asynchronous Apex feature that best suits your needs.

- [Exposing Apex Methods as SOAP Web Services](https://developer.salesforce.com/docs/platform/apex-dev/references/webservices/apex-web-services.md)


    You can expose your Apex methods as SOAP web services so that external applications can access your code and your application.

- [Exposing Apex Classes as REST Web Services](https://developer.salesforce.com/docs/platform/apex-dev/references/rest/apex-rest.md)


    You can expose your Apex classes and methods so that external applications can access your code and your application through the REST architecture.

- [Apex Email Service](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-classes-email-inbound-what-is.md)


    You can use email services to process the contents, headers, and attachments of inbound email. For example, you can create an email service that automatically creates contact records based on contact information in messages.

- [Using the InboundEmail Object](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-classes-email-inbound-using.md)


    For every email the Apex email service domain receives, Salesforce creates a separate InboundEmail object that contains the contents and attachments of that email. You can use Apex classes that implement the `Messaging.InboundEmailHandler` interface to handle an inbound email message. Using the `handleInboundEmail` method in that class, you can access an InboundEmail object to retrieve the contents, headers, and attachments of inbound email messages, as well as perform many functions.

- [Visualforce Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-pages.md)


    In addition to giving developers the ability to add business logic to Salesforce system events such as button clicks and related record updates, Apex can also be used to provide custom logic for Visualforce pages through custom Visualforce controllers and controller extensions.

- [JavaScript Remoting](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-invoking-javascript-remoting.md)


    Use JavaScript remoting in Visualforce to call methods in Apex controllers from JavaScript. Create pages with complex, dynamic behavior that isn’t possible with the standard Visualforce AJAX components.

- [Apex in AJAX](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-and-ajax.md)


    The AJAX toolkit includes built-in support for invoking Apex through anonymous blocks or public `webservice` methods.
