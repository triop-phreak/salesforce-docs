---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a12c33d33828376c483ef7e7b537e151d632fb0037d7092a9d63a35ba75bc2f6
title: Seeding and Anonymizing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_seed_and_anonymize_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_seed_and_anonymize_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b33b6e1bc481c9be91c13a1ed613b2f8a57e41ccfb3f6b5121f7b66372ed25b4
description: The Seeding application copies selected Salesforce objects from a production org or sandbox to a sandbox, supporting software development, QA, and training. The Anonymize application replaces data in Salesforce sandbox object fields with alternate values to privatize original data and verify compliance with privacy laws and regulations.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Seeding and Anonymizing Data

The Seeding application copies selected Salesforce objects from a production org or sandbox to a sandbox, supporting software development, QA, and training. The Anonymize application replaces data in Salesforce sandbox object fields with alternate values to privatize original data and verify compliance with privacy laws and regulations.

The Seeding application provides you with the ability to copy objects of your choosing from a data source and populate them into a data destination from a Salesforce production org or sandbox to a Salesforce sandbox.

Being able to accurately and repeatedly seed necessary objects supports organizations' software product development, product QA, and product training. To learn more about Seeding application features and functionality, see [Get Started with Seeding for Salesforce](https://help.salesforce.com/s/articleView?id=platform.seeding_o_get_started.htm&release=264.0.0&type=5 "Seeding populates data sets from one Salesforce org into another, which lets users develop, test, and train using accurate data. Extract data from a source org and use it to seed any sandbox with an identical data structure. Seeding also helps maintain object relationships, select specific records, and troubleshoot permissions or data issues.").

Own’s Anonymize application provides you with the ability to replace data existing in the (object) fields of a Salesforce sandbox with alternate values. These new values make the original data private to avoid sharing personal information (PII), sensitive information, or classified information. By anonymizing the data that they work with, product development organizations preserve information privacy and, thereby, comply with national and international laws and regulations protecting PII exposure.

To learn more about Anonymize application features and functionality, see [Get Started with Anonymize for Salesforce](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_get_started.htm&release=264.0.0&type=5 "The Anonymize application enables you to create anonymization templates for sandboxes. These templates disguise sensitive information by allowing you to select objects and fields for anonymization. A range of replacement options are available, tailored to the field type, for anonymizing the field data.").