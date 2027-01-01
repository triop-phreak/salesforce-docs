---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59df70cf0bfe76ba879e7de3c2422e2fc8a7afe58d4cc5cb4eddfd81ddfc8b16
title: Adding Accounts as Campaign Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_account_campaign_member_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_account_campaign_member_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11d43d93b01ee71c8926b76eea884e738a230b2597914d66f933887a781adc86
description: You can view and manage accounts, including person accounts, as campaign members in a few locations.
products:
  - Sales Cloud
release: "264"
---
# Adding Accounts as Campaign Members

You can view and manage accounts, including person accounts, as campaign members in a few locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Work with accounts as campaign members in the locations outlined in the table.

- To add an account as a campaign member from an account record, find the Campaign History related list, and then select **Add to Campaign**.
- To start from a campaign record, find the Campaign Members related list, select **Add Account**, and then select members from a list of all available accounts.
- To bulk import accounts as campaign members, open the Data Import Wizard, select the **Campaign Members**, and follow the prompts.

  
| Record | Location | What’s Shown |
| --- | --- | --- |
| Account | Campaigns related list | Campaigns associated with any of the account’s contacts. |
| Account | Campaign History related list | Campaigns that include the account as a campaign member. |
| Campaign | Campaign Members related list | Accounts that are campaign members. |
| Standard Report | Campaigns and Campaign Members report | Account records with a member type of Account. The column formerly called Lead/Contact ID is labeled Related Record ID. |
| Standard Report | Campaigns with Accounts report | Relationships between campaigns and accounts. This report becomes available after you enable Accounts as Campaign Members. |
| Custom Reports | Object Types | Account as a secondary object (when you select Campaign as the primary object) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note In Salesforce Classic, the bulk add action isn’t available on the Campaign Member related list.