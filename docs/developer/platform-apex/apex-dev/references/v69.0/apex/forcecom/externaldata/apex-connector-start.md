---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79a9e5ab3ead4e3d25b6fb614a5359df23ee294051b8efa25289be2974d801a7
title: Get Started with the Apex Connector Framework
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-start.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b073b1eb21b0fdc828d980497c52860f7054814b7656272866d193714626757
products:
  - Salesforce Platform
---

# Get Started with the Apex Connector Framework

To get started with your first custom adapter for Salesforce Connect, create two Apex classes: one that extends the `DataSource.Connection` class, and one that extends the `DataSource.Provider` class.

**note:** The `DataSource.Connection` class requires a Salesforce Connect add-on license. For more information, see [Salesforce Connect Adapters Included per Add-On License](https://help.salesforce.com/s/articleView?id=sf.platform_connect_license.htm).

Let’s step through the code of a sample custom adapter.

- [Create a Sample DataSource.Connection Class](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-start-connection-class.md)


    First, create a `DataSource.Connection` class to enable Salesforce to obtain the external system’s schema and to handle queries and searches of the external data.

- [Create a Sample DataSource.Provider Class](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-start-provider-class.md)


    Now you need a class that extends and overrides a few methods in `DataSource.Provider`.

- [Set Up Salesforce Connect to Use Your Custom Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-start-setup.md)


    After you create your `DataSource.Connection` and `DataSource.Provider` classes, the Salesforce Connect custom adapter becomes available in Setup.
