---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6d1143c748c67941536088b917683ec923e60c9e0c0f1629a71b1523cac0aa0
title: Digital Wallet Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_wallet.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2fd62d0d88a84ea3de6446bec427c0b0c1aa90b46eb1b15685d4df8d3a5bba4
description: Take action to monitor and alert on usage for products and features that are tracked in Digital Wallet.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Digital Wallet Actions

Take action to monitor and alert on usage for products and features that are tracked in Digital Wallet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For required user permissions, see Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&language=en_US&type=5).

- **[Compute Consumption](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_compute_consumption.htm&release=264.0.0&type=5)**  
    Computes usage for all consumption cards.
- **[Create Consumption Alert](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_consumption_alert.htm&release=264.0.0&type=5)**  
    Sends a notification to specified users when consumption for a card meets or exceeds a specified threshold.
- **[Create License Utilization Alert](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_license_utilization_alert.htm&release=264.0.0&type=5)**  
    Sends a notification to specified users when license utilization reaches or exceeds a specified threshold.
- **[Create Product Limit Alert](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_product_limit_alert.htm&release=264.0.0&type=5)**  
    Creates alerts when product limit utilization reaches or exceeds configured threshold percentages. This action evaluates current utilization against the specified thresholds and creates Utilization Alert records when thresholds are breached.