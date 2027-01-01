---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27ad77146c9bbc6f665acc15ff6d0f6daadf65cd75b8ec0c31fe11ab86982762
title: Integration Procedure Features Not in Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_features_not_in_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_features_not_in_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68c64e7fcdf964c4a0bd37052ce1d85e73abbe33ce22797e251ab5314f96b4d7
description: For the managed package runtime, Integration Procedures and Omniscripts have differences and common features. Some important Integration Procedure features aren't present in Omniscripts.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Features Not in Omniscripts (Managed Package)

For the managed package runtime, Integration Procedures and Omniscripts have differences and common features. Some important Integration Procedure features aren't present in Omniscripts.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Unlike Omniscripts, Integration Procedures have no end-user UI, run on the server, and can run either synchronously or asynchronously.

Like Omniscripts, Integration Procedures can call Omnistudio Data Mappers, Integration Procedures, REST endpoints, and Apex methods. Also, like Omniscripts, Integration Procedures can send emails and DocuSign envelopes and manipulate data using functions and variables.

However, Integration Procedures have some useful features that Omniscripts lack:

- Caching of part or all of the Integration Procedure for performance
- Unit testing of entities the Integration Procedure calls
- Chainable and queueable chainable settings for avoiding governor limits
- Complex list processing and merging
- Invocation of Integration Procedures from Apex, REST, Flow, and Scheduled Jobs

Blocks specific to Integration Procedures are:

- Cache Block — Actions within are cached for performance.
- If-Else Conditional Block — Actions within have mutually exclusive conditions.
- Loop Block — Actions within run one time for each item in a list.
- Try-Catch Block — If any action within causes an error, the error is handled, and the Integration Procedure keeps running.

Actions specific to Integration Procedures are:

- Assert Action — Declares an expected result for unit testing.
- Batch Action — Runs a Scheduled Job.
- Chatter Action — Creates a Chatter post.
- List Action — Merges two lists based on matching key values.
- Response Action — Returns data to the entity that called the Integration Procedure.