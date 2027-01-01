---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1591d9190b2dbefb2648586fd82a1d17afe2388ec2ad58fdb54fd016de27f709
title: Anonymize As Part of a Seeding Job in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_part_of_seeding_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_part_of_seeding_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06f9a9a84f9100be8abde024d98e7e04e37273ff93309aa25a6090c11f80218f
description: The Anonymize app can be used as part of a seeding job which enables you to anonymize the seeding source's data - personally identifiable information (PII), sensitive information, classified information - before that data is copied to (seeded in) the destination.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Anonymize As Part of a Seeding Job in Salesforce

The Anonymize app can be used as part of a seeding job which enables you to anonymize the seeding source's data - personally identifiable information (PII), sensitive information, classified information - before that data is copied to (seeded in) the destination.

## Prerequisites

To anonymize data as part of the execution of a seeding job, you need the following items created and configured:

- A seeding template - either a Nodes template or a Levels template.
- An anonymization template that anonymizes the data contained in the Template Source, which is defined in the seeding template.

Only objects that are included in both the seeding and anonymization templates are anonymized.

The name of the anonymization template that you want to use is defined in the Anonymization Template field of the seeding template that is being used for the seeding job.

## Processing Flow

When you anonymize data as part of the execution a seeding job, the processing flow is as follows:

1. The Seeding application retrieves the seeding source's data.
2. The Anonymize application uses the anonymization template that is referenced in the Anonymization Template field of the seeding template to anonymize the retrieved seeding source data.
3. Object record filters that are defined in an anonymization template are ignored, when anonymizing as part of a seeding job.
4. The Seeding application copies (seeds) the anonymized seeding source data in to the destination that is defined for the seeding job.

## Referencing an Anonymization Template

For information about referencing an anonymization template in a seeding template, see Configure a Seeding Template to Anonymize As Part of a Seeding Job in either [Build the Nodes Seeding Template for Salesforce](https://help.salesforce.com/s/articleView?id=platform.seeding_o_build_nodes_template.htm&release=264.0.0&type=5 "Select the objects you want to seed and apply filters to ensure you are seeding the exact data required by your use case.") or [Build the Levels Seeding Template for Salesforce](https://help.salesforce.com/s/articleView?id=platform.seeding_o_build_levels_template.htm&release=264.0.0&type=5 "Build the Levels Seeding Template for a Levels Seeding job. You can also set up the job to anonymize the data.").