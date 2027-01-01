---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b7d3ad9fa2065ceee75b12418cb0732bf788267651ba5842cfd1b6dcd9fa834
title: Scale Fundraising Rollups with Data Cloud DPE Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fundraising_dpe_data_cloud_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_dpe_data_cloud_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7ef4b199ad38776aef818ab49a5fbb861a30f4eb2dd3c7a32ff5513012b82ce
description: Admins at large fundraising organizations can now run DonorGiftSummary, OutreachSummary, and Gift Designation rollups on Data Cloud instead of CRM Analytics. This avoids the processing limits that block or fail jobs at high data volumes. Use the new Manage Fundraising DPE Data Cloud Definitions invocable action to clone, activate, and run multiple Data Cloud definitions in a single action.
products:
  - Cross Cloud
release: "264"
---
# Scale Fundraising Rollups with Data Cloud DPE Definitions

Admins at large fundraising organizations can now run DonorGiftSummary, OutreachSummary, and Gift Designation rollups on Data Cloud instead of CRM Analytics. This avoids the processing limits that block or fail jobs at high data volumes. Use the new Manage Fundraising DPE Data Cloud Definitions invocable action to clone, activate, and run multiple Data Cloud definitions in a single action.

**Where:** This feature is available in Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce for Nonprofit with Fundraising and Data Cloud enabled. This feature requires a Data Cloud Starter license.

**When:** This feature is available the week of January 18, 2027.

**Who:** Admins with these permissions can clone, activate, and run the DonorGiftSummaryDataCloud, OutreachSummaryDataCloud, and GiftDesignationDataCloud DPE definitions:

- Fundraising\_Admin permission set group
- Data 360 Architect permission set
- Customize Application and Modify All Data system permissions

**Data Cloud Salesforce Connector permission set:** Data Cloud uses this permission set to read your Salesforce data. It's assigned automatically to the Platform Integration User, so you don't assign it to admins. In the permission set, enable these system permissions:

- Fundraising User
- Group Membership

If these permissions aren't enabled, Data Cloud can't read the Fundraising data the definitions need, and the definitions fail.

**Running a definition from a flow:** To add the Data Processing Engine action to a flow, admins also need the Manage Flows system permission. Scheduled flows run as the Default Workflow User, so give that user the Manage Flows system permission too.

**Fundraising with Agentforce Education:** To use Fundraising with Education Cloud, turn on Fundraising in Education Cloud, and then create and assign an admin permission set to your admin.

**Why:** Large fundraising organizations running nightly rollups on CRM Analytics can hit the platform's processing limits. These limits include 10 million rows per month, 30 processing hours per month, and a 1 GB rolling write-back cap every 24 hours. When a rollup job stalls or fails, giving history and donor summary data goes stale. Running these DPE definitions on Data Cloud removes those limits so rollups complete reliably at scale.

**How:** In Data Processing Engine, clone and activate the DonorGiftSummaryDataCloud, OutreachSummaryDataCloud, or GiftDesignationDataCloud template. Add the templates to schedule-triggered flows to run them. Or use the new Manage Fundraising DPE Data Cloud Definitions invocable action in a flow. This action clones, activates, and runs multiple Data Cloud definitions in a single step.

#### See Also

- [_Salesforce Help_: Clone Templates for Fundraising Data Rollups and Lists (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_start_configure_new_data_processing_engine.htm&language=en_US)
- [_Salesforce Help_: Clone Templates for Fundraising Data Rollups and Lists in Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_start_configure_new_data_processing_engine.htm&language=en_US)
- [_Salesforce Help_: Set Up Automatic Updates For Fundraising Rollups (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_set_up_automatic_updates_for_fundraising_rollups.htm&language=en_US)
- [_Salesforce Help_: Set Up Automatic Updates for Fundraising Rollups in Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_automatic_updates_for_fundraising_rollups.htm&language=en_US)