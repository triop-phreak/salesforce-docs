---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0020c8385c97fe8c2152516c1363fc902e3fe3921a5a3aea7aa90b406661e6b4
title: Apex Connector Framework Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a11c76514e3e85b46b32955f646ebfc655eb3f0bd4db9545744c7e3f3cdd82e
products:
  - Salesforce Platform
---

# Apex Connector Framework Examples

These examples illustrate how to use the Apex Connector Framework to create custom adapters for Salesforce Connect.

- **[GitHub Issues Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-example-github-issues.md)**


    This example creates a custom adapter that links GitHub Issues to products in Salesforce using an indirect lookup relationship. An external lookup relationship also links GitHub Issues to the comments on each issue.

- **[GitHub Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-example-github.md)**


    This example illustrates how to support indirect lookup relationships. An indirect lookup relationship links a child external object to a parent standard or custom object.

- **[Google Drive™ Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-example-google-drive.md)**


    This example illustrates how to use callouts and OAuth to connect to an external system, which in this case is the Google Drive™ online storage service. The example also shows how to avoid failing tests from web service callouts by returning mock responses for test methods.

- **[Google Books™ Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-example-google-books.md)**


    This example illustrates how to work around the requirements and limits of an external system’s APIs: in this case, the Google Books API Family.

- **[Loopback Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-example-loopback.md)**


    This example illustrates how to handle filtering in queries. For simplicity, this example connects the Salesforce org to itself as the external system.

- **[Stack Overflow Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-example-stackoverflow.md)**


    This example illustrates how to support external lookup relationships and multiple tables. An external lookup relationship links a child standard, custom, or external object to a parent external object. Each table can become an external object in the Salesforce org.
