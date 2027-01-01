---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9146067af06dbcd62fe3a6b7b6a4c7c20ecf5043373d112ddf0de8abc2bb1849
title: Set Up Account-Account Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_account_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_account_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccce009d3a36db9c6c5dc124b83bbf2af97bc6c239713dc81a8c962e50f26045
description: To model relationships between distributors, suppliers, and internal business units, configure account-account relationships. These relationships define how accounts interact within the purchase order lifecycle, enable controlled access to Purchase Orders and Goods Received Notes based on related accounts, and improve reporting by grouping connected business entities.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Set Up Account-Account Relationships

To model relationships between distributors, suppliers, and internal business units, configure account-account relationships. These relationships define how accounts interact within the purchase order lifecycle, enable controlled access to Purchase Orders and Goods Received Notes based on related accounts, and improve reporting by grouping connected business entities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

For the permissions that you need, see [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&release=264.0.0&type=5 "Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.").

1. From the App Launcher, find and select **Account Account Relationships**.
2. Click **New**.
3. Select the account and the related account.
4. Select the hierarchy type as Parent, Child, or Peer.
5. Select the start and end dates for the relationship.
6. Save your changes.