---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e34d8fcf96f76ff27e25d6648f64f71989a04605a80c4d38599a463f583dc7df
title: Self-Service Onboarding for Seeding and Anonymize
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_and_anonymize_self_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_self_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f910f89223098ec2a0e2ff50902c1af7bb8f410cc543ea2287b8ef52b619f99
description: The Seeding and Anonymize applications let you copy data between Salesforce orgs and mask sensitive information. These applications support software development, testing, and training efforts.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Self-Service Onboarding for Seeding and Anonymize

The Seeding and Anonymize applications let you copy data between Salesforce orgs and mask sensitive information. These applications support software development, testing, and training efforts.

The Seeding application provides businesses with the ability to effectively, consistently, reliably, and repeatedly seed (copy) specified data from a Salesforce sandbox or production org and populate that data into a different Salesforce sandbox or production org. The Anonymize application provides businesses with the ability to mask specified sandbox data, using a sophisticated suite of anonymization features. Performing data seeding and/or data anonymization are essential tasks supporting a businesses’ need to develop software, to test software, and also to train people to use the software. Together, these two powerful products significantly contribute to the business objectives of shortening development release cycles, delivering high-quality software solutions, reducing/avoiding costly re-work, and protecting (masking) sensitive, critical, and personally identifiable (PII) information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note If you have also purchased Backup & Recover, we recommend that you first complete Recover’s onboarding journey, before beginning the Seeding and Anonymize onboarding journey.

This guide outlines the essential tasks to define, configure, and use Seeding and Anonymize in your Salesforce environment.

- **[Define Your Business Use Case](https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_define_business_use_case.htm&release=264.0.0&type=5)**  
    Identify which Salesforce production orgs or sandboxes to use as data sources or destinations for seeding jobs. Determine the most suitable seeding templates, whether pre-defined templates (starter, CPQ, FSL, nCino) or custom Levels or Nodes templates. And determine which sandboxes need anonymization along with the object field types to be anonymized. Seed relevant data from production orgs or sandboxes into Developer, Developer Pro, Partial, and Full sandboxes, and even into production orgs.
- **[Activate Your Backup & Recover Platform](https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_activate_platform.htm&release=264.0.0&type=5)**  
    Prepare to manage and protect your Salesforce data when you activate the Backup & Recover platform during Seeding and Anonymize onboarding. Make sure to sign in or activate your Backup & Recover Platform before onboarding Seeding and Anonymize.
- **[Create a Levels Seeding Template](https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_create_levels_seeding_template.htm&release=264.0.0&type=5)**  
    Levels templates for Salesforce provide a more streamlined approach to managing complicated hierarchy structures compared to Nodes templates. By reducing complexity and automating relationship creation, Levels templates offer simpler seeding without requiring full knowledge of the data source structure. Create and configure a Levels template by adding root objects and selecting up to four hierarchy levels.
- **[Create a Nodes Seeding Template](https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_create_nodes_seeding_template.htm&release=264.0.0&type=5)**  
    Craft Nodes templates for Salesforce to precisely populate data objects, tailoring data seeding to your organization's needs. Manually add root, child, and optional parent objects for targeted seeding, offering greater control but requiring deeper knowledge of the data hierarchy.
- **[Create an Anonymization Template and Execute an Anonymize Job](https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_create_anonymization_template.htm&release=264.0.0&type=5)**  
    Create and configure an Anonymization template for Salesforce by specifying objects and sensitive fields with replacement values. Use the Anonymization template to mask sandbox data in a standalone anonymize job, or reference the Anonymization template in a seeding template to anonymize the source data prior to it being seeded.
- **[Additional Resources for Seeding and Anonymize](https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_additional_resources.htm&release=264.0.0&type=5)**  
    When using Salesforce Seeding and Anonymize, review these resources.