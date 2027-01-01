---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ca5f85cad924f7f2f6dd9f9bb3ec2a7264987171948013df986af3b998dac52
title: Enable Features for Distributor Purchase Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 810dcfc6b8bf4ed7a79f1ba44c8404cbe1a724dfd397474709c485abe07e72de
description: Turn on the features that Distributor Purchase Order Management depends on, and assign permission sets to your users.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Enable Features for Distributor Purchase Order Management

Turn on the features that Distributor Purchase Order Management depends on, and assign permission sets to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

Enable these features to get started with Distributor Purchase Order Management. Before you enable the features, make sure that you have the permissions that are described in [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&release=264.0.0&type=5 "Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.").

 
| Feature | Description |
| --- | --- |
| Setup > Purchase Order Management > Purchase Order Management Settings | Turn on Purchase Order Management to access the standard objects for Purchase Orders, Purchase Order Items, and Goods Received Notes (GRN). |
| Setup > Inventory Settings | Turn on Inventory Search and Transfer. This is required to enable tracking for production batches and serialized products. |
| Setup > Criteria-Based Search and Filter | Turn on Criteria-Based Search and Filter to support advanced inventory tracking logic. |

Assign permission sets to users based on their roles. For the permission sets and the access that each provides, see [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&release=264.0.0&type=5 "Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.").