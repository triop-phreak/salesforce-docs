---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88aa15dc76f7a7837c5e9879270b509d0a1aeb370c589345c0dc7633883e7cdf
title: Developer Community Triggered Send Scenario
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/developer_community_triggered_send_scenario.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/developer_community_triggered_send_scenario.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d7904030c767d16202b92824074d8ca8a8a5e22b6e213a20c41343fc43ca587
products:
  - Marketing Cloud Engagement
---
# Developer Community Triggered Send Scenario

Jen develops software for Northern Trail Outfitters, and her latest project involves working with her team to develop a new ecommerce site. Her tasks include integrating the ecommerce site with the Northern Trail Outfitters account to send several types of messages. These include welcome emails that are sent when the customer first creates an account, and purchase confirmations and receipts after a sale. These types of messages are transactional emails.

Northern Trail Outfitters marketers continue to handle all marketing emails, and they also develop all of the necessary content for transactional emails. Jen handles the API code that calls the correct email message and creates and executes the sending of these transactional emails. She works with C# code and receives credentials from her supervisor.

![Connecting the Development Environment](https://developer.salesforce.com/media/images/jen1new.jpg)

Before doing anything else, Jen must successfully connect her development environment to SOAP API. Because she’s writing .NET/C# code, Jen connects using Visual Studio and successfully executes a call to retrieve the availability status of the API.

## Understanding the Data Model

Now that Jen has successfully connected her development environment, she must understand how Marketing Cloud Engagement stores the data necessary to execute the email sends. Because the ecommerce site is new, Jen has the opportunity to work with others involved in implementing Marketing Cloud Engagement and decide how they identify individual users and store the applicable information.

At this point, Jen relies on documentation to understand more about the application. She also learns about triggered sends and realizes that these email messages perform the function she’s responsible for implementing. The ecommerce site sends these messages when certain actions occur. She also learns about both subscriber lists and data extensions. Jen isn't the only person that uses this information, but she does have a stake in making the final decision.

Jen also takes the time to familiarize herself with the API documentation to understand how to best write her code. Because the new ecommerce site relies on email to communicate with customers, Jen decides to make the email address the primary identifier for all customers. She also decides to store this information in data extensions, per the best practice recommendations. Finally, she decides to write her code to take advantage of both synchronous and asynchronous API calls.

![Creating Content](https://developer.salesforce.com/media/images/TriggeredSendProcess.jpg)

The marketers for Northern Trail Outfitters handle the actual creation of the email content and messages. However, they must provide Jen with the external keys for these email messages so she can retrieve these items into the email send definitions.

## Creating and Starting the Triggered Send Definition

Jen discovers that triggered send definitions must be created and then started in order to make them functional. Initially, Jen has to create triggered send definitions for two different interactions:

1.  A welcome email thanking customers for creating an account with Northern Trail Outfitters
2.  A confirmation email thanking customers for a purchase

After she creates those triggered send definitions, she starts them to ensure they can accept incoming calls.

## Handling Errors and Exceptions

Jen must also learn how to handle error codes associated with triggered send definitions and the triggered send itself.

For synchronous processing, Jen casts the CreateResult to a TriggeredSendCreateResult to gain access to the SubscriberFailures array.

For asynchronous processing, the ResultMessage object represents the focal point for exception handling. Jen retrieves the ResultMessage for each request using the retrieve method, read from an email attachment or available as HTTP post variables. The ResultDetailXML property contains a serialized TriggeredSendCreateResult that provides more information about the error.

## Retrieving Triggered Send Definition Information and Tracking

Both Jen and NTO's Marketing team want to know how customers are interacting with these transactional emails. Jen retrieves a tracking send summary to get the information needed and act accordingly.

## Scaling the Implementation

After initial testing and implementation, Jen and the team want to expand their efforts to handle increased load and more features.

### Creating Email Messages

Jen also recommends creating more email messages and personalizing them to the specific customer. Until this point, the email messages used fixed content to welcome the customer and let them know that the transaction had cleared. Jen recommends that NTO's Marketing team includes dynamic content in their email messages to include the attributes such as first name, last name, and a list of recent purchases.

Jen also creates more triggered send definitions to accommodate customers who want to change their usernames and passwords. These definitions include HTML email messages created by the Marketing team and sent to Jen for inclusion in the triggered send definition. These HTML emails contain references to information in the data extension for use in the email message.

### Using the Asynchronous API

To ensure that all API calls are properly handled, Jen uses the asynchronous API for further development on the ecommerce site. This step involves rewriting existing functionality, but Jen feels that the solution scales better and allows for better management of her API calls.

### Integrating AMPscript

Jen also considers building a landing page for the marketers to view the triggered send tracking information she retrieves via the API. She stores this information in a data extension and builds a landing page using AMPscript that returns the tracking information for easy viewing.

## See Also

- [Retrieve the Availability Status of an Account](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_availability_status_of_an_exacttarget_account.md)
- [Retrieve an Email](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_an_email_via_the_soap_api.md)
- [Create Triggered Send Definition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_triggered_send_definition.md)
- [Start Triggered Send Definition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/starting_a_triggered_send_definition_via_the_web_service_api.md)
- [Error Codes](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/error_codes.md)
- [CreateResult Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createresult.md)
- [TriggeredSendCreateResult Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendcreateresult.md)
- [ResultMessage Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/resultmessage.md)
- [Retrieve a Triggered Send Summary](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_a_triggered_send_summary.md)
- [Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.md)
