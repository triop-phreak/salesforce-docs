---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a25f9135e1488ce0ec3d21ef0ea0e5218c9ab67ef7cfd8dbab3f726656d609cc
title: Initialize Sample Limits and Create Sample Limit Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_create_update_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_create_update_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa95cec3a56819ea652558bd77684e613345178643acb8aaac83767314b6bd5c
description: Sample limits rely on dedicated batch jobs and trigger handlers to handle large-scale data processing. These sample limit batch jobs automate the creation of provider sample limit records for each combination of account, product, and assigned sample limit template.
products:
  - Life Sciences
release: "264"
---
# Initialize Sample Limits and Create Sample Limit Records

Sample limits rely on dedicated batch jobs and trigger handlers to handle large-scale data processing. These sample limit batch jobs automate the creation of provider sample limit records for each combination of account, product, and assigned sample limit template.

- **[Initialize Sample Limits for Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_job.htm&release=264.0.0&type=5)**  
    To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.
- **[Assign Sample Limit Templates to Products](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_update_job.htm&release=264.0.0&type=5)**  
    To apply sample limits when new products are assigned to an existing sample limit template or when a product’s sample limit rules are updated, run the Assign Sample Limit Template to Products job. When you run this job, additional provider sample limit records are created for new products and existing provider sample limit records are updated based on updates to the template.
- **[Automate Sample Limits for New Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_automatically.htm&release=264.0.0&type=5)**  
    Define how sample limit templates are applied automatically to newly created healthcare professional (HCP) and healthcare organization (HCO) accounts.