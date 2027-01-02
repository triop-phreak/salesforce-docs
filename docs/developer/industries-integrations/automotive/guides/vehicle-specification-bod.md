---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61d4e04eb022cbf11e44dd7314f5b23d89ace1d325a6e3f45342c41f1b79f40f
title: Vehicle Specifications BOD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/guides/vehicle-specification-bod.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/guide/vehicle-specification-bod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05ca63ee25ee2a8d14dfa32ca1544c3321d497620048fafce08682cb6b23059
products:
  - Automotive
---
# Vehicle Specifications BOD

Customers can bring vehicle specifications from external systems and sync them in Automotive Cloud using STAR-enabled integrations. It eases the Lead to Cash workflow, where it’s required to identify and configure vehicles before order intake.

Here are the Data Area details for Vehicle Specification BOD:

- Noun: VehicleSpecification
- Verbs:
  - GET - SHOW (As response verb)
  - UPDATE - RESPOND (As response verb)
  - PROCESS - ACKNOWLEDGE (As response verb)

Vehicle Specification supports these operations:

- Get vehicle specification
- Process vehicle specification
- Update vehicle specification

A Vehicle Specification BOD has this message hierarchy:

![Vehicle Specification BOD Message Hierarchy](https://developer.salesforce.com/docs/media/automotive/automotive_vehiclespecifications.png)

## Use Vehicle Specifications Integration APIs

Download the Vehicle Specifications BOD zip file, unzip it, and import the WSDL file to the SoapUI editor to make edits and then run the application.

For details, see [Get Started with STAR Integrations](https://developer.salesforce.com/docs/industries/automotive/guide/get-started.html).
