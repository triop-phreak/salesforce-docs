---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd73cb9da4789d33234efe2d1b91fa75d9997d5653df6d89a9da8e2a082e1a81
title: Public Cloud Infrastructure and Data Residency for Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_data_residency.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_data_residency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 585edaafb39611d122983859b40f38d088f03c901f0207d3e0a4f6d0ec7c56be
description: Momentum distributes data processing across different environments. Operations functioning within each environment are located and available in different geographic regions.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Public Cloud Infrastructure and Data Residency for Momentum

Momentum distributes data processing across different environments. Operations functioning within each environment are located and available in different geographic regions.

Activity Platform Hyperforce is a specific AWS-based public cloud architecture dedicated to processing activity platform workloads separate from the main Salesforce instance. Provisioned automatically when Momentum is enabled, Activity Platform Hyperforce manages data capture for Momentum, including email and calendar account connections and initial historical data ingestion. Salesforce hosts Activity Platform Hyperforce infrastructure in the United States, Germany, and Australia. For customers with Sales or Service instances in Europe, the Middle East, and Africa (EMEA) region, their Activity Platform Hyperforce infrastructure is hosted in Germany. For customers in Australia or New Zealand, the infrastructure is hosted in Australia and for all other customers, it’s hosted in the United States.

Although Activity Platform Hyperforce is the primary infrastructure and location for Momentum, some video and related data is processed in Hyperforce or Data 360, each with unique regional restrictions. Hyperforce is the next-generation Salesforce infrastructure, built for public cloud. Learn more [About Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hyperforce_overview.htm&type=5&language=en_US) and where Salesforce hosts Hyperforce infrastructure. Data 360 is a Salesforce-owned service or repository that’s integrated with the Salesforce Platform but isn’t directly part of it. [Learn more About Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&type=5&language=en_US) and where Salesforce hosts Data 360 infrastructure.

In addition to Activity Platform Hyperforce, Hyperforce, and Data 360, Momentum may also process some data using the Salesforce LLM gateway managed via the [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US&type=5). Video segments or clips can be processed and stored in multiple locations, including AWS and Slack. Learn more about [data residency for Slack](https://slack.com/help/articles/360035633934-Data-residency-for-Slack). Momentum Notetaker data is processed via a subprocessor. The sub-processor hosting location is based on the region closest to the customer Salesforce instance. Learn more about [Salesforce Infrastructure and Sub-processors](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf).

For information on where data is stored, see [Data Storage, Retention, and Deletion in Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_storage_parent.htm&release=264.0.0&type=5 "Salesforce retains data that is captured, synced, or recorded with Momentum. All data captured and stored using Momentum counts against your org’s total data storage allocation. Different data types, however, are stored and managed in different locations.").