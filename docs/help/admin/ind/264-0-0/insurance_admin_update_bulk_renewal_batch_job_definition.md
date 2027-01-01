---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d607c7b424f245fd44a90e664ce5fc943d7d6927661410a0df291a285b3bde5
title: Add a Filter Condition in the Bulk Policy Renewal Batch Job for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_update_bulk_renewal_batch_job_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_bulk_renewal_batch_job_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47f3d8089b37af7fd89c88b16db0ba4c2d759300ddb2d6ae1c8e436ed29c3dd2
description: In the batch job for bulk renewal of policies, add a filter to process only the insurance policies issued for Digital Insurance products.
products:
  - Insurance
release: "264"
---
# Add a Filter Condition in the Bulk Policy Renewal Batch Job for Insurance Coexistence

In the batch job for bulk renewal of policies, add a filter to process only the insurance policies issued for Digital Insurance products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

With Insurance Coexistence, your org has insurance policies issued for older products through Insurance managed package workflows as well as the insurance policies issued for the products launched with Digital Insurance. The batch job for bulk policy renewal should process only the insurance policies for Digital Insurance products. When you create the batch job, add a filter condition to select only the insurance policies that have a Record Source field with the value Digital Insurance. See [Create a Batch Job Definition](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_batch_job_definition.htm&type=5&language=en_US).