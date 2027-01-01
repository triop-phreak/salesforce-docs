---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc03b116218bdd2f663bec053eca0421b0a66c8bdcb8a1bdbe7aa3104f28c2a
title: Set Up Loyalty Predictive Analytics for Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_predictive_analytics_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_predictive_analytics_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a42888005188662acf59550696a86fc5961dcc52b4fb6d55afdb5fe1f3548e0d
description: Enable Scoring Framework and configure the required permissions and data settings before generating predictive scores.
products:
  - Loyalty Management
release: "264"
---
# Set Up Loyalty Predictive Analytics for Tableau Next

Enable Scoring Framework and configure the required permissions and data settings before generating predictive scores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

Before you use the Scoring Framework to generate predictions, complete these tasks.

1. [Enable Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.enable_scoring_framework.htm&type=5&language=en_US).
2. [Assign the AI Accelerator with Scoring Framework permission set license](https://help.salesforce.com/s/articleView?id=ind.assign_admin_and_user_permission_sets.htm&type=5&language=en_US).
3. Assign these permission sets to admins.
    - Data Cloud Architect
    - CRM Analytics Plus Admin
    - Loyalty Management
4. [Install the Loyalty Management Data kit based on your license](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_data_cloud_bundle.htm&type=5&language=en_US).