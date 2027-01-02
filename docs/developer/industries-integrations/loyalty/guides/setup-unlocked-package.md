---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d7728b3d1a2270450bb6e9c9a2544900bb9b6f2e065ebd0c48f839a7ee606a9
title: Set Up Loyalty Management POS API Unlocked Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/setup-unlocked-package.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/setup-unlocked-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6518083609004318889604a854238c8e006a53399a7088e803badd14ef5be61e
products:
  - Loyalty Management
---
# Set Up Loyalty Management POS API Unlocked Package

Install the unlocked package, which provides access to Apex classes that are exposed as REST web services. It also provides access to custom objects and fields.
The integration between Salesforce Retail Cloud and Loyalty Management strengthens the Point-of-Sale (POS) capabilities across the Salesforce ecosystem. The core of this integration involves exposing RESTful APIs within a Salesforce managed package that allows Salesforce Retail Cloud to consume these services via a Service Provider Interface (SPI).

Salesforce Retail Cloud operates as a POS system that integrates with various external loyalty platforms, including a connection to Salesforce Service Cloud. However, it lacks a few functionalities such as redeeming points or vouchers and retrieving membership details that require integration to Salesforce Loyalty Management.
The primary objective of this integration is to enable seamless interaction between Salesforce Retail Cloud and Salesforce Loyalty Management. This involves implementing workflows for searching customer details, enrolling customers to Loyalty programs, getting loyalty points, and creating orders. These workflows leverage Salesforce Retail Cloud’s existing APIs to facilitate these processes.

**note:** The Person Accounts feature must be enabled in the Salesforce environment to allow the integration.
