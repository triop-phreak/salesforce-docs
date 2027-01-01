---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79025b8c3b6fc8e00b59d15f5f69ae9a86b9f8aad978be917cf4e57583556e32
title: Define Your Business Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_and_anonymize_define_business_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_and_anonymize_define_business_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac199a662fa636df4d4d9091293e3766c0905a7bd13f0f16cfc53a1169cac79d
description: Identify which Salesforce production orgs or sandboxes to use as data sources or destinations for seeding jobs. Determine the most suitable seeding templates, whether pre-defined templates (starter, CPQ, FSL, nCino) or custom Levels or Nodes templates. And determine which sandboxes need anonymization along with the object field types to be anonymized. Seed relevant data from production orgs or sandboxes into Developer, Developer Pro, Partial, and Full sandboxes, and even into production orgs.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Define Your Business Use Case

Identify which Salesforce production orgs or sandboxes to use as data sources or destinations for seeding jobs. Determine the most suitable seeding templates, whether pre-defined templates (starter, CPQ, FSL, nCino) or custom Levels or Nodes templates. And determine which sandboxes need anonymization along with the object field types to be anonymized. Seed relevant data from production orgs or sandboxes into Developer, Developer Pro, Partial, and Full sandboxes, and even into production orgs.

- Plan for Success: It’s important to consider and identify what data needs to be seeded and what data needs to be anonymized. Reuse seeding and anonymize templates, update existing templates, as needed, to suit current product development needs, anonymize sensitive data, continuously update data, and manage seeding job size.
- Define Seeding Needs: Identify the types of objects and their records that are needed for sandbox development. Determine how often and at what scale these objects/records will be used for testing. Check if the objects contain fields that hold sensitive/PII data, for example, credit card numbers, phone numbers, or email addresses. Make note of these object fields to later create and configure an anonymization template to apply on that data and ensure it is protected.
- Common Use Cases: Identify a comprehensive set of use cases for the data, both typical, custom and special cases.
    - [Seeding Attachment, Document, and ContentDocument Objects](https://help.salesforce.com/s/articleView?id=platform.seeding_o_seed_file_objects.htm&release=264.0.0&type=5 "Seed dummy content in Salesforce to prevent users from seeing actual data and comply with PII protection requirements. When using Nodes templates to seed the ContentDocument object, you can choose to seed dummy content or real content. The Attachment, Document, and ContentDocument objects represent uploaded files."): Replace original files with dummy files of the same type during seeding, safeguarding PII by preventing access to actual data. For ContentDocument objects, you have the option to seed original files.
    - Seed using pre-defined Nodes templates - starter templates for common objects, or templates that specifically seed either [CPQ objects](https://help.salesforce.com/s/articleView?id=platform.seeding_o_predefined_nodes_template_cpq.htm&release=264.0.0&type=5 "The template table provides you with a description and details about the predefined Nodes Template tailored for seeding use in a Salesforce-CPQ data environment."), [FSL objects](https://help.salesforce.com/s/articleView?id=platform.seeding_o_predefined_nodes_template_fsl.htm&release=264.0.0&type=5 "See a description and details about the predefined Nodes Template tailored for seeding use in a Salesforce-FSL data environment."), or [nCino objects](https://help.salesforce.com/s/articleView?id=platform.seeding_o_predefined_nodes_template_ncino.htm&release=264.0.0&type=5 "The table provides a description and details about each of the predefined Nodes Templates that are tailored for seeding use in a Salesforce-nCino data environment.").
    - Seed data to Full Copy sandboxes, on a recurring basis, for the most live and up to date production data by scheduling daily and/or weekly seeding jobs.
    - Seed the most relevant production data to developer environments for your team to test specific use cases with precision and efficiency.
    - Anonymize email addresses to avoid accidental emails being sent to contacts while testing using sandbox data.
    - Perform either standalone anonymization jobs or anonymize as part of a seeding job.