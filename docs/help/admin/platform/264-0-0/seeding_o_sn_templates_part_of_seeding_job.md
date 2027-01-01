---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1edccf46a47c254ccebcb65cb42bdc28772acbbaef8aa90e57ef05cc6e6dbd94
title: Anonymize As Part of a Seeding Job in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_templates_part_of_seeding_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_templates_part_of_seeding_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 516b659d0327024dbd6a19ce62f42014b4070bf7aea41c0fdc37dbbab3b8ad3b
description: Anonymize as part of a seeding job in ServiceNow enables you to anonymize the seeding source's data. Source data such as personally identifiable information (PII), sensitive information, and classified information is anonymized before being copied to (seeded in) the destination.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Anonymize As Part of a Seeding Job in ServiceNow

Anonymize as part of a seeding job in ServiceNow enables you to anonymize the seeding source's data. Source data such as personally identifiable information (PII), sensitive information, and classified information is anonymized before being copied to (seeded in) the destination.

To anonymize data as part of the execution of a seeding job, you need the following items created and configured:

- A seeding template - a Nodes template. For information about creating and configuring seeding templates, refer to the Accelerate topics in the User Guide for ServiceNow.
- An anonymization template that anonymizes the data (tables/columns) that is contained in the Template Source, which is defined in the seeding template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Only objects that are included in both the seeding and anonymization templates are anonymized.
- The name of the anonymization template that you want to use is defined in the Anonymization Template field of the seeding template that is being used for the seeding job.

1. The Seeding application retrieves the seeding source's data.
2. The Anonymize application uses the anonymization template that is referenced in the Anonymization Template field of the seeding template to anonymize the retrieved seeding source data.
3. The Seeding application copies (seeds) the anonymized seeding source data in to the destination that is defined for the seeding job.

For information about referencing an anonymization template in a seeding template, refer to the topic Configuring a Seeding Template to Anonymize As Part of a Seeding Job in ServiceNow.