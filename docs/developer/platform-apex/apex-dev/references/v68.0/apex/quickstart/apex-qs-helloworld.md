---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185fdb46a38524418dd922f876c531ca3d37bae0e383624dceaf5d040fc89698
title: Apex Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/quickstart/apex-qs-helloworld.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-helloworld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6ff2049631116f0aa6453aa1f2da4a7da178b76a79252de861a0fb31883804c
products:
  - Salesforce Platform
---

# Apex Quick Start

This step-by-step tutorial shows how to create a simple Apex class and trigger, and how to deploy these components to a production organization.

When you have a Developer Edition or sandbox organization, you can learn some of the core concepts of Apex. After reviewing the basics, you’re ready to write your first Apex program—a simple class, trigger, and unit test.

Because Apex is similar to Java, you can recognize much of the functionality.

This tutorial is based on a custom object called Book that is created in the first step. This custom object is updated through a trigger.

This Hello World sample requires custom objects. You can either create these objects on your own, or download the objects and Apex code as an unmanaged package from AppExchange. To obtain the sample assets in your org, install the [Apex Tutorials Package](https://appexchange.salesforce.com/listingDetail?listingId=a0N30000001saDCEAY). This package also contains sample code and objects for the Shipping Invoice example.

**note:** There’s a more complex [Shipping Invoice example](https://developer.salesforce.com/docs/platform/apex-dev/references/appendices/apex-shopping-cart-example.md) that you can also walk through. That example illustrates many more features of the language.

- [Create a Custom Object](https://developer.salesforce.com/docs/platform/apex-dev/references/quickstart/apex-qs-customobject.md)


    In this step, you create a custom object called Book with one custom field called Price.

- [Add an Apex Class](https://developer.salesforce.com/docs/platform/apex-dev/references/quickstart/apex-qs-class.md)


    In this step, you add an Apex class that contains a method for updating the book price. This method is called by the trigger that you’ll be adding in the next step.

- [Add an Apex Trigger](https://developer.salesforce.com/docs/platform/apex-dev/references/quickstart/apex-qs-trigger.md)


    In this step, you create a trigger for the `Book__c` custom object that calls the `applyDiscount` method of the `MyHelloWorld` class that you created in the previous step.

- [Add a Test Class](https://developer.salesforce.com/docs/platform/apex-dev/references/quickstart/apex-qs-test.md)


    In this step, you add a test class with one test method. You also run the test and verify code coverage. The test method exercises and validates the code in the trigger and class. Also, it enables you to reach 100% code coverage for the trigger and class.

- [Deploy Components to Production](https://developer.salesforce.com/docs/platform/apex-dev/references/quickstart/apex-qs-deploy.md)


    In this step, you deploy the Apex code and the custom object you created previously to your production organization using change sets.
