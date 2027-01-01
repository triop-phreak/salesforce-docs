---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329aa76b6e563cbc21b5c671eae347b2bfe11643493de60afd2bfd20917b61d8
title: Provider Bulk Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_bulk_data_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddf85d57a76b73bc5d2d0d99a99814b6b7874538ecb2d3aee7227d08c5e5ce56
description: Provider Bulk Sync helps organizations to effectively and efficiently manage their relationships with Healthcare Organizations (HCOs) and Healthcare Providers (HCPs). It allows organizations to integrate HCP and HCO data from IQVIA OneKey directly into the Life Sciences Cloud data model. This process helps organizations get verified HCP data, which helps users have the right information for their customer engagement plans and activities. The verified data can be used for territory planning and other processes.
products:
  - Life Sciences
release: "264"
---
# Provider Bulk Sync

Provider Bulk Sync helps organizations to effectively and efficiently manage their relationships with Healthcare Organizations (HCOs) and Healthcare Providers (HCPs). It allows organizations to integrate HCP and HCO data from IQVIA OneKey directly into the Life Sciences Cloud data model. This process helps organizations get verified HCP data, which helps users have the right information for their customer engagement plans and activities. The verified data can be used for territory planning and other processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Set Up Provider Bulk Sync by Using Built-In MuleSoft Integration](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_setup_using_mulesoft_integration.htm&release=264.0.0&type=5)**  
    Integrate Life Sciences Cloud with IQVIA’s OneKey to import healthcare provider and organization information from an external system into Salesforce Life Sciences Cloud for Customer Engagement. Life Sciences Cloud offers a prebuilt suite of integrations apps, such as the Provider Bulk Sync API and the Onekey System API. These apps are deployed by using MuleSoft Direct to seamlessly integrate with and import healthcare provider information from various external data sources.
- **[Create a Copy of Healthcare Provider Address Records by Using Flows and Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_import_hcp_address_using_batch_jobs.htm&release=264.0.0&type=5)**  
    Regulatory restrictions in certain countries prevent the retrieval of healthcare provider (HCP) addresses via IQVIA OneKey. To ensure data completeness, use Salesforce batch jobs and flows to trigger invocable actions that create copies of address records from the main affiliated healthcare organizations (HCOs) for all corresponding HCP records. The Process Affiliation Address Records invocable action is triggered when a healthcare professional's affiliation status changes, such as joining or leaving a healthcare organization. The Process Contact Point Address Records invocable action is triggered when a healthcare organization's address is added or updated.