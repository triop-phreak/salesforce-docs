---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f0f22a1eb9def5e3305a9ab13a1382868f52dc33e84a1fc0701578bd918636
title: Salesforce Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-top.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-top.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 299b1d1aca5bd54ba0b88864fce5f59b56bc26c0241717e9c58fff896431b86c
products:
  - Salesforce Platform
---

# Salesforce Connect

Apex code can access external object data via any Salesforce Connect adapter. Use the Apex Connector Framework to develop a custom adapter for Salesforce Connect. The custom adapter can retrieve data from external systems and synthesize data locally. Salesforce Connect represents that data in Salesforce external objects, enabling users and the Lightning Platform to seamlessly interact with data that’s stored outside the Salesforce org.

- **[Apex Considerations for Salesforce Connect External Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-external-objects-considerations.md)**


    Apex code can access external object data via any Salesforce Connect adapter, but some requirements and limitations apply.

- **[Writable External Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-external-objects-writeable.md)**


    By default, external objects are read only, but you can make them writable. Doing so lets Salesforce users and APIs create, update, and delete data that’s stored outside the org by interacting with external objects within the org. For example, users can see all the orders that reside in an SAP system that are associated with an account in Salesforce. Then, without leaving the Salesforce user interface, they can place a new order or route an existing order. The relevant data is automatically created or updated in the SAP system.

- **[External Change Data Capture Packaging and Testing](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-external-tracking-package-and-test.md)**


    You can distribute External Change Data Capture components in managed packages, including a framework for testing your Apex triggers. Special behaviors and limitations apply to packaging and package installation.

- **[Mock SOQL Tests for External Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-external-objects-mock-soql-tests.md)**


    You can mock SOQL query responses for external objects in Apex testing by using SOQL stub methods and a new test class. Use basic and joined SOQL queries against external objects and return mock records in a testing context.

- **[Get Started with the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-start.md)**


    To get started with your first custom adapter for Salesforce Connect, create two Apex classes: one that extends the `DataSource.Connection` class, and one that extends the `DataSource.Provider` class.

- **[Key Concepts About the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-concepts.md)**


    The `DataSource` namespace provides the classes for the Apex Connector Framework. Use the Apex Connector Framework to develop a custom adapter for Salesforce Connect. Then connect your Salesforce org to any data anywhere via the Salesforce Connect custom adapter.

- **[Considerations for the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-considerations.md)**


    Understand the limits and considerations for creating Salesforce Connect custom adapters with the Apex Connector Framework.

- **[Apex Connector Framework Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-examples.md)**


    These examples illustrate how to use the Apex Connector Framework to create custom adapters for Salesforce Connect.

**See Also**

- [_Salesforce Help_: Access External Data With Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.salesforce_connect.htm&type=5)
- [Salesforce Connect Learning Map](https://salesforceconnect-learningmap.herokuapp.com/)
