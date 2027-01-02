---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46e350bfb44cfea2d23a9e43e2c49b408250adb84cad88327fd63332ed5f6a07
title: Repair Order BOD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/guides/repair-order-bod.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/guide/repair-order-bod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aae1ef583069637d5d52f571e6ab47537365f121557ef49d28da251d3837b65c
products:
  - Automotive
---
# Repair Order BOD

The Repair Orders Integration within the Standards for Technology in Automotive Retail (STAR) framework retrieves repair order data from external systems and syncs them with Automotive Cloud. This integration enables Salesforce to establish robust connections with external platforms, facilitating the ingestion of repair order information in the standardized STAR format. Subsequently, the integration efficiently processes this data, ensuring its integration into relevant Salesforce modules for streamlined repair order management.

For more information, see Repair Order.

Here are the Data Area details for Repair Order BOD:

- Noun: RepairOrder
- Verbs:
  - CHANGE - RESPOND (As response verb)
  - GET - SHOW (As response verb)
  - PROCESS - ACKNOWLEDGE (As response verb)

Repair Order BOD supports these operations:

- Change repair order
- Get repair order
- Process repair order

A Repair Order BOD has this message hierarchy:

![Repair Order BOD Message Hierarchy](https://developer.salesforce.com/docs/media/automotive/automotive_repairorder.png)

## Use Repair Order Integration APIs

Download the Repair Order BOD zip file, unzip it, and import the WSDL file to the SoapUI editor to make edits and then run the application.

For details, see [Get Started with STAR Integrations](https://developer.salesforce.com/docs/industries/automotive/guide/get-started.html).
