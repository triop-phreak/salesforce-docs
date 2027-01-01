---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a629725efbd7e70e94edde4c3377aa389405e1991f46e5390effb5085d733a68
title: Protect Sensitive Data with Data Mask & Seed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52674c7db97efbd3598d0a2b860f71177e1adcf95597c73a24bc2a0c1ebdf04f
description: Protect sensitive information in your sandboxes by replacing personally identifiable information (PII) with realistic synthetic data.
products:
  - Salesforce Platform
release: "264"
---
# Protect Sensitive Data with Data Mask & Seed

Protect sensitive information in your sandboxes by replacing personally identifiable information (PII) with realistic synthetic data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

Data Mask & Seed helps you maintain data privacy and meet regulatory compliance requirements when your team works with sandboxes. Create reusable masking policies that define which objects and fields to mask, choose from built-in or custom replacement value libraries, and run masking jobs manually, on a schedule, or automatically when sandboxes are created or refreshed. You can filter which records to mask within each object and monitor job progress with detailed reports.

Use Data Mask & Seed in sandboxes to run masking jobs and delete sensitive data like case comments, email messages, and chatter comments. In production orgs, create and manage policies that run automatically in target sandboxes after a refresh.

- **[Data Mask & Seed Requirements and Limitations](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_requirements.htm&release=264.0.0&type=5)**  
    This topic provides the requirements and limitations that govern working with Data Mask & Seed. Before working with Data Mask & Seed, review these requirements and limitations.
- **[Masking Options Supported for Object Field Types](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_masking_options_to_field_type_mapping.htm&release=264.0.0&type=5)**  
    Check which masking options (Mask With) Data Mask & Seed supports for each object field type. For some object field types, the Random masking option doesn't support a user-defined value range. Pre-Defined Library is a category of masking options that includes masking options like Account Name, City, Country, Last Name, Postal Code, State and Street.
- **[Data Mask & Seed Home Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_home_tab.htm&release=264.0.0&type=5)**  
    The Data Mask & Seed Home page provides descriptions of the application’s features and the UI utilities for beginning your work with the Data Mask & Seed application.
- **[Data Mask & Seed Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5)**  
    Use the Policies tab to create, view, edit, and delete masking policies for your org.
- **[Custom Libraries Overview](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_custom_libraries_overview.htm&release=264.0.0&type=5)**  
    Custom libraries are user-defined collections of values that you can use to mask text or email fields in a masking policy.
- **[Monitor Masking Jobs from the Jobs Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_jobs_tab.htm&release=264.0.0&type=5)**  
    Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.