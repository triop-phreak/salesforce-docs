---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07144b49312909788de9d9cbace653645fb1ece55f1e4f2391bb2613351d7cdb
title: Own Regions and Allowlisting for FedRAMP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_fedramp_regions_for_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_regions_for_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23bebb1987c91b1b697fd7d518c805a37784724e46a20cb639c49e4f9569969f
description: Allowlisting IP addresses and URLs is a critical configuration step. It helps ensure that the Own Government Cloud platform can securely communicate with the Salesforce org to perform automated backups, data seeding, and archiving.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Own Regions and Allowlisting for FedRAMP

Allowlisting IP addresses and URLs is a critical configuration step. It helps ensure that the Own Government Cloud platform can securely communicate with the Salesforce org to perform automated backups, data seeding, and archiving.

Allowlisting blocks unauthorized traffic and ensures that data protection services have the consistent, uninterrupted access they need to keep metadata and records safe. Explicitly trusting these specific ranges helps you maintain a "least-privileged" security model.

We recommend allowlisting these URLs:

- app.owndata.com
- auth.owndata.com
- us2.ogc-ownbackup

## AWS Regions for Backup & Recover and Seeding

   
| Own Region Name | AWS Region Name | Location | IP Addresses |
| --- | --- | --- | --- |
| us2.ogc-ownbackup | us-gov-west-1 | Northwest, US | 3.32.93.141, 15.200.72.90, 3.31.180.4, 15.200.61.33 |

## AWS Regions for Archive

   
| Own Region Name | AWS Region Name | Location | IP Addresses |
| --- | --- | --- | --- |
| us2.ogc-ownbackup | us-gov-west-1 | Northwest, US | 3.32.93.141/32, 3.30.8.217/32, 52.61.11.209/32, 15.200.15.219/32 |

#### See Also

- [Platform Settings](https://help.salesforce.com/s/articleView?id=platform.platform_o_settings.htm&release=264.0.0&type=5 "The platform settings for the Own Data Platform and related services can be managed through various features and tabs.")
- [Own Regions and IP Addresses for Allowlisting](https://help.salesforce.com/s/articleView?id=platform.platform_o_aws_regions_for_allowlist.htm&release=264.0.0&type=5 "When you limit network traffic to Salesforce, add these IP addresses to the list of Login IP Ranges. This will let Own connect to your environment.")