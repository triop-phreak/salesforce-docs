---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fd14de6b2c03c5835adc268d15e106b181cc5c1ac2e5bd2b11bc06c7107ac8d
title: Generating and Seeding Synthetic Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_synthetic_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_synthetic_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd78bd859d6279848a2682e99792d2e62705a67232f5a8a4d7ab7324285867c5
description: The Seeding application offers a combined generate-seed functionality, eliminating the need for a seeding source. By utilizing both a Generate template and an anonymization template, a seeding job can automatically create specified synthetic data and then populate a sandbox with it. This process significantly streamlines development by providing relevant, meaningful test data for necessary objects directly in your sandbox. Consequently, you avoid the time-consuming tasks of manual data creation or copying data from production or other sandboxes.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Generating and Seeding Synthetic Data

The Seeding application offers a combined generate-seed functionality, eliminating the need for a seeding source. By utilizing both a Generate template and an anonymization template, a seeding job can automatically create specified synthetic data and then populate a sandbox with it. This process significantly streamlines development by providing relevant, meaningful test data for necessary objects directly in your sandbox. Consequently, you avoid the time-consuming tasks of manual data creation or copying data from production or other sandboxes.

Build your Generate template’s object node hierarchy as you do for a Nodes template, by adding each necessary object (root object nodes, child object nodes, and optional parent object nodes). Also, you must define a reference to an applicable anonymization template, which is used to generate the required, synthetic data.

Build your anonymization template with the necessary objects. You must configure the anonymization template with the same objects as in your Generate template. Make sure that the following fields are defined for each object with the necessary replacement value, as this value determines the synthetic data that is generated for the field:

- All mandatory fields
- All non-mandatory fields that you need synthetic data generated for them

- **[Generate Synthetic Data and Seed to a Sandbox Environment](https://help.salesforce.com/s/articleView?id=platform.seeding_o_synthetic_data_generate.htm&release=264.0.0&type=5)**  
    Create and configure an anonymization template, or edit an existing anonymization template. This is the template that will be used to generate the required, synthetic data.