---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c173ef61668f04816a917c3992dd35ca87a193b6927a23161c0d6a40f7d22c
title: Create a Copy of Healthcare Provider Address Records by Using Flows and Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_bulk_data_sync_import_hcp_address_using_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_import_hcp_address_using_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d1830126f8196f86cb264910c92e4b78561e18bdc07644e670ba723e1573c5c
description: Regulatory restrictions in certain countries prevent the retrieval of healthcare provider (HCP) addresses via IQVIA OneKey. To ensure data completeness, use Salesforce batch jobs and flows to trigger invocable actions that create copies of address records from the main affiliated healthcare organizations (HCOs) for all corresponding HCP records. The Process Affiliation Address Records invocable action is triggered when a healthcare professional's affiliation status changes, such as joining or leaving a healthcare organization. The Process Contact Point Address Records invocable action is triggered when a healthcare organization's address is added or updated.
products:
  - Life Sciences
release: "264"
---
# Create a Copy of Healthcare Provider Address Records by Using Flows and Batch Jobs

Regulatory restrictions in certain countries prevent the retrieval of healthcare provider (HCP) addresses via IQVIA OneKey. To ensure data completeness, use Salesforce batch jobs and flows to trigger invocable actions that create copies of address records from the main affiliated healthcare organizations (HCOs) for all corresponding HCP records. The Process Affiliation Address Records invocable action is triggered when a healthcare professional's affiliation status changes, such as joining or leaving a healthcare organization. The Process Contact Point Address Records invocable action is triggered when a healthcare organization's address is added or updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Process Contact Point Address: This invocable action synchronizes HCP address information with the affiliated HCOs. When an HCO address is created, the action creates a copy of the address for all affiliated HCPs. When an HCO address becomes inactive, the action deactivates the corresponding copied addresses for all affiliated HCPs.
- Process Affiliation Address: This invocable action ensures HCPs always have accurate address information based on their active affiliations with healthcare organizations (HCOs). When an HCP is affiliated with an HCO, the action copies the HCO addresses and links them to the HCP record. When the affiliation ends, the action deactivates the copied addresses to maintain up-to-date data.

To copy HCP address records from affiliated HCOs, create the required batch jobs and Salesforce Flows. The batch job triggers the flow, which in turn invokes the invocable action to create the address records.

- **[Create Flows to Trigger Invocable Actions to Copy Addresses](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_create_flows_to_process_hcp_addresses.htm&release=264.0.0&type=5)**  
    Create Salesforce Flows that are used by batch jobs to trigger invocable actions that create a copy of healthcare provider (HCP) address records from the affiliated healthcare organization (HCOs).
- **[Create Batch Jobs to Copy Healthcare Provider Addresses](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_create_batch_jobs_to_create_update_hcp_addresses.htm&release=264.0.0&type=5)**  
    Create Batch Management jobs that trigger the necessary flows, which in turn call the invocable actions to create a copy of the Contact Point Addresses and Process Provider Affiliation Addresses.
- **[Sequence Address Batch Jobs by Using a Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_create_flow_to_trigger_provider_affiliation_addresses_batch_job.htm&release=264.0.0&type=5)**  
    To make sure that address synchronization batch jobs run in the correct order, create a flow that automatically initiates the Process Provider Affiliation Addresses batch job only after the Process HCP Contact Point Addresses batch job completes.