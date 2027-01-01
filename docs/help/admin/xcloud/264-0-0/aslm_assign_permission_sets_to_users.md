---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: defedf7c5f616d0e452b78d3b8506fc1f43115fc29be94635a8ebf60569f3e00
title: Assign Permission Sets to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_assign_permission_sets_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_assign_permission_sets_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa2221154e75ab86e8fc02a935a9eb9be78b481ab1ac87644a00d08a40bcdb2f
description: Assign the required Agentforce permissions to the Field Technician and Service Representative users to grant agent access on both the desktop console and the Salesforce Field Service mobile app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assign Permission Sets to Users

Assign the required Agentforce permissions to the Field Technician and Service Representative users to grant agent access on both the desktop console and the Salesforce Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, and Manufacturing Cloud, with Agentforce enabled. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Before you begin, set up Einstein Generative AI and enable Agentforce.

1. From Setup, in the Quick Find box, enter Users and select it.
2. Open the Admin user from the list.
3. Go to Permissions Set Assignments, and click **Edit Assignments**.
4. Enable these permission sets.
    
    - Prompt Template Manager
    - Prompt Template User
    - Applicable Industries Einstein license. For example, Einstein for Communications.
    - Work Order Estimation
    - Product Catalog Management Designer
    - Product Catalog Management Viewer
    - Salesforce Pricing Run Time User
5. Save your changes.