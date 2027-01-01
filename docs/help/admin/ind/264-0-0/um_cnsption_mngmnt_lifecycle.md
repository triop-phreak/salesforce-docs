---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71d0a8e0c7bdf468c1ab9387db62c85baa1501b97cbf7d5375952c7116c9addb
title: Consumption Management Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_cnsption_mngmnt_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_cnsption_mngmnt_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a9e4f1b25e13d4b91c85b49cafab8b95085d7c1a93c043f391b0e2b2d462a7f
description: Consumption management lifecycle is the structured process that tracks, monitors, and processes consumption data for consumption-based products and services. The process also manages grants and entitlements that help your users understand how the drawdowns take place for each usage resource and identify the overages.
products:
  - Revenue Cloud
release: "264"
---
# Consumption Management Lifecycle

Consumption management lifecycle is the structured process that tracks, monitors, and processes consumption data for consumption-based products and services. The process also manages grants and entitlements that help your users understand how the drawdowns take place for each usage resource and identify the overages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

- **[Consumption Management Flows](https://help.salesforce.com/s/articleView?id=ind.um_consumption_management_standard_flow_templates.htm&release=264.0.0&type=5)**  
    To process consumption data and generate invoice-ready summaries, the consumption management process uses schedule-triggered flows.
- **[Orchestrate Usage Management Flow Stages](https://help.salesforce.com/s/articleView?id=ind.um_usage_orchestration_flow_stages.htm&release=264.0.0&type=5)**  
    The Orchestrate Usage Management flow with its subflows processes consumption data in various stages.
- **[Consumption Management Lifecycle Statuses](https://help.salesforce.com/s/articleView?id=ind.um_sum_statuses_through_cnsmptn_mngmnt_lifecycle.htm&release=264.0.0&type=5)**  
    The successful processing of consumption data involves status changes across the interlinked summaries—Usage Summary, Usage Ratable Summary, and Liable Summary. The entire flow, from raw usage data in the transaction journal to the calculation of net unit rates and the creation of invoice-ready data, is managed through these coordinated summaries.