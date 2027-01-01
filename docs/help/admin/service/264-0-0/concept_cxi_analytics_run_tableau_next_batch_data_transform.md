---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b036ae7bf30487c5f9b6900d0d27df1c139ed6c61f51442c9e76571df18fb87
title: Batch Data Transform for Tableau Next Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/concept_cxi_analytics_run_tableau_next_batch_data_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.concept_cxi_analytics_run_tableau_next_batch_data_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc260a0a4127e9a4823b8a17e8899626c68f8875398f0f1d1507f7a9b4ae1ba1
description: Schedule the batch data transforms at the required frequency to ensure the dashboards display the latest information for Contact Reasons, Key phrases, Product, and Entities.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Batch Data Transform for Tableau Next Analytics Dashboards

Schedule the batch data transforms at the required frequency to ensure the dashboards display the latest information for Contact Reasons, Key phrases, Product, and Entities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions where Customer Signals Intelligence is enabled</td></tr></tbody></table>

To ensure accurate data processing, these Batch Data Transforms (BDTs) are installed as part of the CSI app installation:

- CSI\_Explode\_BDT
- CSI Product Explode BDT

To ensure that the most up-to-date data is available by a particular time or to run a job during non-business hours, [schedule a batch data transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&type=5&language=en_US).