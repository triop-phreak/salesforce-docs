---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd36746d9b359d9f951cba4167787212f25aac694c06d63f9dddab00377ff013
title: Overview of STAR Integrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/guides/star-integrations.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/guide/star-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a33e36341b052b2f1dcc8f373025c94cb62d537b54f49b0202abf58f25efac6
products:
  - Automotive
---
# Overview of STAR Integrations

Use the Automotive Cloud Integrations API, built on the open STAR Standard, to enable the secure exchange of automotive retail data. Standards for Technology in Automotive Retail (STAR) is a nonprofit, dues-paying organization whose members include dealers, manufacturers, retail system providers, and automotive-related industry organizations.

The extensible mark-up language (XML) standards that STAR creates are referred to as Business Object Documents (BODs) and are based on the Open Applications Group (OAG) development methodology.

Each BOD is a combination of the Application Area and Data Area. Application Area contains Sender, CreationDateTime, BODID, Signature, and Destination. It's standard across the BODs. The Data Area contains the Noun and Verb for a BOD. The verbs describe the various actions that can occur.

Automotive Cloud integration exposes the STAR standard APIs that customers can use to bring data into Automotive Cloud from any external system. Automotive Cloud APIs include these BOD resources:

- [Customer Information](https://developer.salesforce.com/docs/industries/automotive/guide/customer-information-bod.md)
- [Repair Order](https://developer.salesforce.com/docs/industries/automotive/guide/repair-order-bod.md)
- [Sales Lead](https://developer.salesforce.com/docs/industries/automotive/guide/sales-lead-bod.md)
- [Vehicle Inventory](https://developer.salesforce.com/docs/industries/automotive/guide/vehicle-inventory-bod.md)
- [Vehicle Specifications](https://developer.salesforce.com/docs/industries/automotive/guide/vehicle-specification-bod.md)
