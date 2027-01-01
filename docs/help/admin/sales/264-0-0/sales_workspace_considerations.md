---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d732d97fd50c13fb1a50a6e0b60404eddaf80c0c2d4e0a853aaf80dfb723b359
title: Considerations for Setting Up Sales Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3d9e67066ccbf6500f6a5f370fcfeb38dea36065bd5c4cd5f55f644b0c0e8d1
description: Keep these considerations in mind before setting up Sales Workspace.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Up Sales Workspace

Keep these considerations in mind before setting up Sales Workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

## General Considerations

- Sales Workspace isn’t turned on by default and requires a Salesforce admin to complete a setup process.
- When you turn on Sales Workspace, it becomes the new default home page for assigned users in the Sales, Sales Console, and Sales Engagement apps. Sales Workspace replaces the traditional Seller Home experience.
- Recommended features, such as the Agentforce Lead Nurturing and Agentforce Pipeline Management, are optional. You must configure them separately.
- If you use Agentforce Pipeline Management, deactivating your Sales Management overnight isn’t recommended. Sales Workspace feed suggestions refresh overnight, and if the agent isn’t active during the refresh, event insights, such as suggestions to prepare for meetings, are lost.
- Each custom signal supports a one-to-one relationship between a single recommendation and a single feed item. Grouped signals for multiple records processed simultaneously aren’t supported.

## Usage Considerations

Sales Workspace is powered by Data 360. Frequent updates to records can increase your org’s costs for Data 360 credit consumption when you use this feature. See [Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US).

To better understand cost impacts, work with your account executive before turning on Sales Workspace.

## Limitations

Sales Workspace isn’t supported if Advanced Currency Management (ACM) is turned on.