---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f4829180e2e361700d0908f5c4bb5ff3724cb1a52cfbb0a39f097975ba3b4b
title: Configure Data 360 for Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_configure_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_configure_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12e2c8bfdfcaebca91af7786efb0d8fe5fd8e9c5d56bf68255b32b23e54f3acc
description: To set up Prospecting Center, enable and configure Data 360 so you can leverage the data effectively. Data 360 can be enabled in any Salesforce org.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Data 360 for Prospecting Center

To set up Prospecting Center, enable and configure Data 360 so you can leverage the data effectively. Data 360 can be enabled in any Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

## Set Up a Data 360 Admin User

Before turning on Data 360 for Prospecting Center, you need to set up an admin user. See [Set Up a Data Cloud Admin User](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US).

## Turn On Data 360

In the Setup, enable Data 360 to access your account data in the Prospecting Center App. See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).

## Turn On Segments

To create segments, turn on Segmentation. See [Create Segments and Activate](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US).

## Manage Data Spaces

In Data 360, use the default or create new data spaces, to organize and work on data that is relevant to you. See [Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Prospecting Center is compatible with Data Cloud One. See [Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&language=en_US).

- **[Define Data Segments for Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_define_data_segments.htm&release=264.0.0&type=5)**  
    You’re ready to create segments now that the data has been ingested and mapped to a unified profile. Marketers define segments depending on the potential customers they want to target, such as people potentially interested in a product or service. Your data segments are specific to your business. For example, a segment can be people who have downloaded your white paper or visited your website more than once.
- **[Create Identity Resolution Rules for Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_create_identity_resolutions.htm&release=264.0.0&type=5)**  
    Identity Resolution uses matching and reconciliation rules to link data from multiple sources about people or accounts into unified profiles for segmentation, insights, and reporting. In Prospecting Center, Identity Resolutions unify data that’s coming in from Data 360 into the Prospecting Center, so your Sales reps don’t waste their time evaluating duplicate records.
- **[Copy Field Enrichments for Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_copy_field_enrichments.htm&release=264.0.0&type=5)**  
    Copy data from Data 360 into your org using the Copy Field Enrichment settings. Copy Fields show field data copied from objects with a 1-to-1 relationship to a Data 360 Individual, Unified Individual, Data 360 Account, or Unified Account DMO.